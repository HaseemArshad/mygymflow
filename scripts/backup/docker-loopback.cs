using System;
using System.Diagnostics;
using System.IO;
using System.Text;
using System.Text.RegularExpressions;

// Process-local adapter for the two disposable Supabase rehearsal stacks only.
public static class MyGymFlowLoopbackDocker
{
    public static int Main(string[] args)
    {
        var command = new StringBuilder();
        for (int i = 0; i < args.Length; i++)
        {
            string value = args[i];
            if (value.StartsWith("-P") || value.StartsWith("--publish-all") ||
                value.StartsWith("--publish=") || (value.StartsWith("-p") && value != "-p"))
                return 92;
            if (value == "-p" || value == "--publish")
            {
                if (++i >= args.Length || !Regex.IsMatch(args[i], @"^5[56]32[12]:(5432|8000)(/tcp)?$"))
                    return 93;
                command.Append(Quote(value)).Append(' ');
                value = "127.0.0.1:" + args[i];
            }
            command.Append(Quote(value)).Append(' ');
        }
        string docker = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            @"Programs\DockerDesktop\resources\bin\docker.exe");
        if (!File.Exists(docker)) return 95;
        using (Process child = Process.Start(new ProcessStartInfo(docker, command.ToString()) { UseShellExecute = false }))
        {
            child.WaitForExit();
            return child.ExitCode;
        }
    }

    private static string Quote(string value)
    {
        return "\"" + Regex.Replace(Regex.Replace(value, @"(\\*)""", "$1$1\\\""), @"(\\+)$", "$1$1") + "\"";
    }
}
