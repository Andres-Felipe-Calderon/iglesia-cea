# Actualizacion del PC de OBS con la ultima version de GitHub. Correrlo
# FUERA del culto: detiene el servidor de los graficos mientras recompila.
#
# Uso: clic derecho -> "Ejecutar con PowerShell" (o .\actualizar.ps1).
# Despues: .\iniciar-culto.ps1, y en OBS "Actualizar" en las fuentes.

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$puerto = 3000

Write-Host "1/4 Bajando la ultima version..." -ForegroundColor Yellow
git pull --ff-only
if ($LASTEXITCODE -ne 0) { Write-Host "No se pudo actualizar (cambios locales o sin internet)." -ForegroundColor Red; exit 1 }

$conexion = Get-NetTCPConnection -LocalPort $puerto -State Listen -ErrorAction SilentlyContinue
if ($conexion) {
  $r = Read-Host "2/4 El servidor esta corriendo y hay que detenerlo. Continuar? (s/n)"
  if ($r -ne "s") { Write-Host "Cancelado." -ForegroundColor DarkYellow; exit 0 }
  $conexion | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force }
} else {
  Write-Host "2/4 El servidor no estaba corriendo." -ForegroundColor DarkYellow
}

Write-Host "3/4 Instalando dependencias..." -ForegroundColor Yellow
npm install --no-audit --no-fund
if ($LASTEXITCODE -ne 0) { Write-Host "npm install fallo: revisa los errores de arriba." -ForegroundColor Red; exit 1 }

Write-Host "4/4 Generando la version optimizada (1-3 minutos)..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) { Write-Host "El build fallo: revisa los errores de arriba." -ForegroundColor Red; exit 1 }

Write-Host "Listo. Ahora corre .\iniciar-culto.ps1" -ForegroundColor Green
