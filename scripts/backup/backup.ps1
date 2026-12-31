param(
  [ValidateSet('save-secrets','check-key','check-connection','create','pre-migration','verify','restore-synthetic','status','due','retention','retention-apply','scheduled','register','unregister')]
  [Parameter(Mandatory=$true)][string]$Action,
  [string]$FileName,
  [string]$ConfigPath,
  [string]$KeyPath,
  [string]$PasswordPath
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$private = Join-Path $env:LOCALAPPDATA 'MyGymFlow\Backup'
$defaultConfigPath = Join-Path $private 'config.json'
$defaultKeyPath = Join-Path $private 'key.dpapi'
$defaultPasswordPath = Join-Path $private 'password.dpapi'
$selected = @(@($ConfigPath, $KeyPath, $PasswordPath) | Where-Object { -not [string]::IsNullOrWhiteSpace($_) })
if ($selected.Count -notin @(0, 3)) { throw 'Select config, key and password paths together, or omit all three.' }
if ($selected.Count -eq 0) {
  $ConfigPath = $defaultConfigPath
  $KeyPath = $defaultKeyPath
  $PasswordPath = $defaultPasswordPath
} else {
  $ConfigPath = [IO.Path]::GetFullPath($ConfigPath)
  $KeyPath = [IO.Path]::GetFullPath($KeyPath)
  $PasswordPath = [IO.Path]::GetFullPath($PasswordPath)
  $directory = [IO.Path]::GetDirectoryName($ConfigPath)
  $profile = [IO.Path]::GetFileName($ConfigPath) -replace '-config\.json$', ''
  if ($profile -eq [IO.Path]::GetFileName($ConfigPath) -or
      [IO.Path]::GetDirectoryName($KeyPath) -ne $directory -or
      [IO.Path]::GetDirectoryName($PasswordPath) -ne $directory -or
      [IO.Path]::GetFileName($KeyPath) -ne "$profile-key.dpapi" -or
      [IO.Path]::GetFileName($PasswordPath) -ne "$profile-password.dpapi") {
    throw 'Selected config and DPAPI paths do not form one matching profile.'
  }
}
$taskName = 'MyGymFlow Local Backup'
$mutex = [System.Threading.Mutex]::new($false, 'Local\MyGymFlowBackup')
$held = $false
$stage = 'initialization'
function Read-Protected([string]$path) {
  $secure = (Get-Content -Raw -LiteralPath $path).Trim() | ConvertTo-SecureString
  $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr) }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr); $secure.Dispose() }
}
function Save-Protected([string]$prompt, [string]$path) {
  if (Test-Path -LiteralPath $path) { throw 'Secret file already exists; move it aside explicitly before replacing.' }
  $secret = Read-Host $prompt -AsSecureString
  try { $encoded = ConvertFrom-SecureString $secret; [IO.File]::WriteAllText($path, $encoded) }
  finally { $secret.Dispose() }
}
try {
  try { $held = $mutex.WaitOne(0) } catch [System.Threading.AbandonedMutexException] { $held = $true }
  if (-not $held) { throw 'Another local backup operation is running.' }
  if ($Action -eq 'save-secrets') {
    New-Item -ItemType Directory -Force -Path $private | Out-Null
    if ($selected.Count -eq 3 -and -not (Test-Path -LiteralPath $ConfigPath -PathType Leaf)) { throw 'Selected configuration is missing.' }
    Save-Protected 'Paste the recovery key from your password manager (base64, 32 bytes)' $keyPath
    Save-Protected 'Enter the database backup password' $passwordPath
    Write-Output 'Secrets protected for the current Windows user. Keep the recovery key in your password manager.'
    return
  }
  if ($Action -eq 'register') {
    $script = $MyInvocation.MyCommand.Path
    $taskAction = New-ScheduledTaskAction -Execute (Join-Path $PSHOME 'powershell.exe') -Argument "-NoProfile -NonInteractive -File `"$script`" -Action scheduled"
    $triggers = @((New-ScheduledTaskTrigger -Daily -At '10:00AM'), (New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME))
    $settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 15)
    Register-ScheduledTask -TaskName $taskName -Action $taskAction -Trigger $triggers -Settings $settings -User "$env:USERDOMAIN\$env:USERNAME" -RunLevel Limited | Out-Null
    Write-Output 'Scheduled task registered for the current signed-in user.'
    return
  }
  if ($Action -eq 'unregister') { Unregister-ScheduledTask -TaskName $taskName -Confirm:$false; return }
  $stage = 'configuration'
  $config = Get-Content -Raw -LiteralPath $configPath | ConvertFrom-Json
  $env:MGF_PG_BIN = [string]$config.pgBin
  $env:MGF_BACKUP_DIR = [string]$config.backupDirectory
  $env:MGF_BACKUP_TARGET = [string]$config.target
  $env:MGF_PG_HOST = [string]$config.host
  $env:MGF_PG_PORT = [string]$config.port
  $env:MGF_PG_USER = [string]$config.user
  $env:MGF_PG_DATABASE = [string]$config.database
  $env:MGF_PG_CA = [string]$config.caFile
  $env:MGF_SYNTHETIC = if ($config.synthetic -eq $true) { '1' } else { '0' }
  $stage = 'credentials'
  $env:MGF_BACKUP_KEY = Read-Protected $keyPath
  $env:MGF_PG_PASSWORD = Read-Protected $passwordPath
  if ($Action -eq 'check-key') {
    $entered = Read-Host 'Paste the recovery key retrieved from your password manager' -AsSecureString
    $pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($entered)
    try {
      $candidate = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer)
      if (-not [StringComparer]::Ordinal.Equals($candidate, $env:MGF_BACKUP_KEY)) { throw 'Recovery key mismatch.' }
      Write-Output 'The independently retrieved recovery key matches the Windows-protected copy.'
    } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer); $entered.Dispose(); $candidate = $null }
    return
  }
  $script = Join-Path $PSScriptRoot 'local.ts'
  $stage = 'backup command'
  if ($Action -eq 'scheduled') {
    $state = & node $script status
    if ($LASTEXITCODE -ne 0) { throw 'Backup status check failed.' }
    if (($state | ConvertFrom-Json).due) { & node $script create; if ($LASTEXITCODE -ne 0) { throw 'Scheduled backup failed.' } }
    else { Write-Output 'A locally verified backup is current.' }
  } else {
    $nodeAction = if ($Action -eq 'retention-apply') { 'retention' } else { $Action }
    $extra = if ($Action -eq 'retention-apply') { '--apply' } elseif ($Action -in @('verify','restore-synthetic')) { $FileName } else { $null }
    if ($extra) { & node $script $nodeAction $extra } else { & node $script $nodeAction }
    if ($LASTEXITCODE -ne 0) { throw 'Backup operation failed.' }
  }
  if ($Action -eq 'scheduled') { Add-Content -LiteralPath (Join-Path $private 'schedule.log') -Value "$(Get-Date -Format o) scheduled check succeeded" }
} catch {
  if ($Action -eq 'scheduled') { try { Add-Content -LiteralPath (Join-Path $private 'schedule.log') -Value "$(Get-Date -Format o) scheduled check FAILED" } catch {} }
  Write-Error "MyGymFlow backup operation failed during $stage. No backup success is assumed."
  exit 1
} finally {
  Remove-Item Env:MGF_BACKUP_KEY, Env:MGF_PG_PASSWORD -ErrorAction SilentlyContinue
  if ($held) { $mutex.ReleaseMutex() }
  $mutex.Dispose()
}
