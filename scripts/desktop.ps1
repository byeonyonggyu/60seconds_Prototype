param([ValidateSet('install','run','build','test')][string]$Action = 'run')
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path $PSScriptRoot -Parent
Set-Location -LiteralPath $projectRoot
try {
    if ($Action -eq 'run' -and (Test-Path 'node_modules\electron\dist\electron.exe')) {
        & '.\node_modules\electron\dist\electron.exe' .
        exit $LASTEXITCODE
    }
    $bundledRoot = Join-Path $env:USERPROFILE '.cache\codex-runtimes\codex-primary-runtime\dependencies'
    $npmCommand = Get-Command npm.cmd -ErrorAction SilentlyContinue
    $nodeCommand = Get-Command node.exe -ErrorAction SilentlyContinue
    if (-not $nodeCommand -and (Test-Path "$env:ProgramFiles\nodejs\node.exe")) {
        $env:PATH = "$env:ProgramFiles\nodejs;$env:PATH"
        $nodeCommand = Get-Command node.exe
        $npmCommand = Get-Command npm.cmd -ErrorAction SilentlyContinue
    }
    $pnpmPath = Join-Path $bundledRoot 'bin\fallback\pnpm.cmd'
    if ($npmCommand -and $nodeCommand) {
        $packageManager = $npmCommand.Source
    } elseif (Test-Path -LiteralPath $pnpmPath) {
        $env:PATH = "$(Join-Path $bundledRoot 'node\bin');$env:PATH"
        $env:PNPM_HOME = Join-Path $projectRoot '.pnpm-home'
        $packageManager = $pnpmPath
    } else {
        throw 'Node.js/npm not found. Install Node.js LTS from https://nodejs.org/ and reopen this launcher.'
    }
    if ($Action -eq 'install' -or -not (Test-Path 'node_modules\electron\dist\electron.exe') -or -not (Test-Path 'node_modules\electron-builder\package.json')) {
        if ($packageManager -eq $pnpmPath) { & $packageManager install --node-linker=hoisted }
        else { & $packageManager install }
        if ($LASTEXITCODE -ne 0) { throw 'Package installation failed. Check the network and retry package-install.cmd.' }
    }
    if ($Action -ne 'install') {
        $scriptName = if ($Action -eq 'run') { 'start' } else { $Action }
        & $packageManager run $scriptName
        if ($LASTEXITCODE -ne 0) { throw "$Action failed. See the output above." }
    }
    exit 0
} catch {
    Write-Host $_ -ForegroundColor Red
    exit 1
}
