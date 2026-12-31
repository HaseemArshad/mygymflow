$ErrorActionPreference = 'Continue'
$scriptPath = Join-Path (Split-Path -Parent (Split-Path -Parent $PSScriptRoot)) 'scripts\backup\backup.ps1'
$temp = Join-Path ([IO.Path]::GetTempPath()) ('mgf-selection-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $temp | Out-Null
try {
  $config = Join-Path $temp 'production-config.json'
  $key = Join-Path $temp 'production-key.dpapi'
  $password = Join-Path $temp 'production-password.dpapi'
  $partial = & powershell.exe -NoProfile -File $scriptPath -Action save-secrets -ConfigPath $config 2>&1
  if ($LASTEXITCODE -eq 0 -or ($partial -join "`n") -notmatch 'Select config, key and password paths together') {
    throw 'Partial target selection was not rejected.'
  }
  $mismatch = & powershell.exe -NoProfile -File $scriptPath -Action save-secrets -ConfigPath $config -KeyPath $key -PasswordPath (Join-Path $temp 'development-password.dpapi') 2>&1
  if ($LASTEXITCODE -eq 0 -or ($mismatch -join "`n") -notmatch 'do not form one matching profile') {
    throw 'Mismatched target filenames were not rejected.'
  }
  Set-Content -LiteralPath $config -Value '{"synthetic":false}' -Encoding utf8
  $missing = & powershell.exe -NoProfile -File $scriptPath -Action check-connection -ConfigPath $config -KeyPath $key -PasswordPath $password 2>&1
  if ($LASTEXITCODE -eq 0 -or ($missing -join "`n") -notmatch 'credential|path|failed') {
    throw 'Missing selected credentials were not rejected.'
  }
  'Backup profile selection checks passed.'
} finally {
  Remove-Item -LiteralPath $temp -Recurse -Force
}
