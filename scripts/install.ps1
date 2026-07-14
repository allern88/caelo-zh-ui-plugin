# Install / Reinstall Caelo Chinese UI Plugin into the installed app
# Usage (PowerShell as current user):
#   .\scripts\install.ps1
$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$pluginSrc = Join-Path $repoRoot 'caelo-zh-plugin.js'
$installRoot = 'C:\Users\Administrator\AppData\Local\Programs\Caelo'
$asar = Join-Path $installRoot 'resources\app.asar'
$backup = Join-Path $installRoot 'resources\app.asar.bak-before-zh'
$exe = Join-Path $installRoot 'Caelo.exe'
$work = Join-Path $env:TEMP ("caelo-zh-work-" + [guid]::NewGuid().ToString('N'))
$extract = Join-Path $work 'extract'
$tmpAsar = Join-Path $work 'app-zh.asar'

if (-not (Test-Path $pluginSrc)) { throw "Missing plugin: $pluginSrc" }
if (-not (Test-Path $asar)) { throw "Caelo not installed. Expected: $asar" }

Write-Host 'Stopping Caelo...'
Get-Process Caelo,caelo-core -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2

New-Item -ItemType Directory -Force -Path $extract | Out-Null
Write-Host 'Extracting app.asar...'
npx --yes asar extract $asar $extract

$pluginDst = Join-Path $extract 'out\renderer\assets\caelo-zh-plugin.js'
$assetsDir = Split-Path $pluginDst -Parent
if (-not (Test-Path $assetsDir)) { throw "Unexpected Caelo package layout: missing $assetsDir" }
Copy-Item -Force $pluginSrc $pluginDst

$htmlPath = Join-Path $extract 'out\renderer\index.html'
if (-not (Test-Path $htmlPath)) { throw "Missing renderer index.html in package" }
$html = Get-Content $htmlPath -Raw -Encoding UTF8
if ($html -notmatch 'caelo-zh-plugin\.js') {
  $html = $html -replace '</body>', "    <script src=`"./assets/caelo-zh-plugin.js`"></script>`r`n  </body>"
  Set-Content -Path $htmlPath -Value $html -Encoding UTF8 -NoNewline
  Write-Host 'index.html patched'
} else {
  Write-Host 'index.html already contains plugin reference'
}

if (-not (Test-Path $backup)) {
  Copy-Item -Force $asar $backup
  Write-Host "Backup created: $backup"
} else {
  Write-Host "Backup exists: $backup"
}

Write-Host 'Repacking app.asar...'
npx --yes asar pack $extract $tmpAsar
Copy-Item -Force $tmpAsar $asar
Write-Host "Installed Chinese UI plugin into: $asar"

if (Test-Path $exe) {
  Start-Process $exe
  Write-Host 'Caelo relaunched.'
}

Remove-Item -Recurse -Force $work -ErrorAction SilentlyContinue
Write-Host 'Done. Use the floating 中文 button (bottom-right) to toggle Chinese UI.'
