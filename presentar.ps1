# Presentación de la página (p. ej. al pastor): versión optimizada + enlace
# público con ngrok en la dirección fija que tiene el QR impreso.
#
# Uso (PowerShell, en la carpeta del proyecto):   .\presentar.ps1
# Para terminar: cierra las dos ventanas que se abren.

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$dominio = "catapult-process-worshiper.ngrok-free.dev"
$puerto = 3001   # distinto del 3000 de desarrollo, para no chocar

Write-Host "1/3 Generando la version optimizada (1-2 minutos)..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
  if (Test-Path ".next/BUILD_ID") {
    Write-Host "El build fallo (revisa internet). Se usa la ultima version generada." -ForegroundColor DarkYellow
  } else {
    Write-Host "El build fallo y no hay una version anterior: revisa los errores de arriba." -ForegroundColor Red
    exit 1
  }
}

Write-Host "2/3 Iniciando la pagina en el puerto $puerto..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$PSScriptRoot'; npx next start -p $puerto"

# Esperar a que la pagina responda de verdad (la primera vez tras el build
# puede tardar mas); si no, ngrok muestra ERR_NGROK_8012.
$lista = $false
for ($i = 0; $i -lt 60; $i++) {
  try {
    Invoke-WebRequest -Uri "http://localhost:$puerto/" -UseBasicParsing -TimeoutSec 5 | Out-Null
    $lista = $true
    break
  } catch { Start-Sleep -Seconds 2 }
}
if (-not $lista) { Write-Host "La pagina no arranco en 2 minutos: revisa la otra ventana." -ForegroundColor Red; exit 1 }

Write-Host "3/3 Abriendo el enlace publico https://$dominio ..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "ngrok http $puerto --url=https://$dominio"
Start-Sleep -Seconds 4

Start-Process "https://$dominio"
Write-Host "Listo. Enlace: https://$dominio  (el QR esta en docs\QR_Pagina_Iglesia_CEA.pdf)" -ForegroundColor Green
