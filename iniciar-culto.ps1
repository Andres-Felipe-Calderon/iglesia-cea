# Arranque del culto en el PC de OBS: servidor de los graficos (version
# optimizada) en el puerto 3000 y despues OBS, para que ninguna escena
# cargue con el servidor apagado (salen en negro).
#
# Uso: clic derecho -> "Ejecutar con PowerShell" (o .\iniciar-culto.ps1).
# Durante el culto NO cierres la ventana "Servidor Iglesia CEA".

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$puerto = 3000   # el que esta autorizado en Sanity (CORS) y usa la coleccion de OBS
$base = "http://localhost:$puerto"
$obs = "C:\Program Files\obs-studio\bin\64bit\obs64.exe"

function Responde {
  try { Invoke-WebRequest -Uri "$base/api/canal?c=cea-letra" -UseBasicParsing -TimeoutSec 5 | Out-Null; return $true }
  catch { return $false }
}

# Compilar si no hay version optimizada o si es mas vieja que el ultimo
# cambio del codigo (p. ej. una compilacion antigua de presentar.ps1).
$ultimoCambio = [DateTimeOffset]::FromUnixTimeSeconds([int64](git log -1 --format=%ct)).LocalDateTime
$compilacion = if (Test-Path ".next/BUILD_ID") { (Get-Item ".next/BUILD_ID").LastWriteTime } else { $null }
if (-not $compilacion -or $compilacion -lt $ultimoCambio) {
  if (Responde) { Write-Host "Hay que recompilar, pero el servidor esta corriendo: cierra la ventana 'Servidor Iglesia CEA' y vuelve a ejecutar." -ForegroundColor Red; exit 1 }
  Write-Host "1/3 Generando la version optimizada (1-3 minutos)..." -ForegroundColor Yellow
  npm run build
  if ($LASTEXITCODE -ne 0) { Write-Host "El build fallo: revisa los errores de arriba." -ForegroundColor Red; exit 1 }
}

if (Responde) {
  Write-Host "1/3 El servidor ya estaba corriendo." -ForegroundColor DarkYellow
} else {
  Write-Host "1/3 Iniciando el servidor de los graficos..." -ForegroundColor Yellow
  $comando = "`$Host.UI.RawUI.WindowTitle = 'Servidor Iglesia CEA - NO CERRAR'; Set-Location '$PSScriptRoot'; npx next start -p $puerto"
  Start-Process powershell -WindowStyle Minimized -ArgumentList "-NoExit", "-Command", $comando
}

Write-Host "2/3 Esperando a que responda..." -ForegroundColor Yellow
$listo = $false
for ($i = 0; $i -lt 60; $i++) {
  if (Responde) { $listo = $true; break }
  Start-Sleep -Seconds 2
}
if (-not $listo) { Write-Host "El servidor no arranco en 2 minutos: revisa la ventana 'Servidor Iglesia CEA'." -ForegroundColor Red; exit 1 }

# Cargar una vez cada escena para que en OBS aparezcan al instante.
$rutas = "espera", "comenzamos", "diapositivas", "letras-templo", "letras", "canciones", "control",
  "versiculo", "predicador", "oracion", "logo", "anuncio", "cierre", "respaldo"
foreach ($ruta in $rutas) {
  try { Invoke-WebRequest -Uri "$base/overlay/$ruta" -UseBasicParsing -TimeoutSec 30 | Out-Null } catch { }
}

if (Get-Process obs64 -ErrorAction SilentlyContinue) {
  Write-Host "3/3 OBS ya estaba abierto: pulsa 'Actualizar' en las fuentes que salgan en negro." -ForegroundColor DarkYellow
} elseif (Test-Path $obs) {
  Write-Host "3/3 Abriendo OBS..." -ForegroundColor Yellow
  Start-Process -FilePath $obs -WorkingDirectory (Split-Path $obs)
} else {
  Write-Host "3/3 No encontre OBS en $obs : abrelo a mano." -ForegroundColor DarkYellow
}
Write-Host "Listo. Graficos en $base/overlay" -ForegroundColor Green
