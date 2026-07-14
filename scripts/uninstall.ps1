# Restore original Caelo package (remove Chinese UI plugin)
# Usage:
#   .\scripts\uninstall.ps1
$ErrorActionPreference = 'Stop'

$installRoot = 'C:\Users\Administrator\AppData\Local\Programs\Caelo'
$asar = Join-Path $installRoot 'resources\app.asar'
$backup = Join-Path $installRoot 'resources\app.asar.bak-before-zh'
$exe = Join-Path $installRoot 'Caelo.exe'

if (-not (Test-Path $backup)) { throw "Backup not found: $backup" }

Write-Host 'Stopping Caelo...'
Get-Process Caelo,caelo-core -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2

Copy-Item -Force $backup $asar
Write-Host "Restored original package: $asar"

if (Test-Path $exe) {
  Start-Process $exe
  Write-Host 'Caelo relaunched.'
}
