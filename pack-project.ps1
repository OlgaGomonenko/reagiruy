# Упаковка проекта «Реагируй!» для переезда на другой компьютер.
# Создаёт zip рядом со скриптом: без node_modules и dist (восстанавливаются через npm ci / npm run build)
# и без файлов .env (секреты передаются отдельно). Шаблон .env.example сохраняется.
#
# Запуск: правой кнопкой -> «Выполнить с помощью PowerShell»
#   или:  powershell -ExecutionPolicy Bypass -File .\pack-project.ps1

$ErrorActionPreference = 'Stop'

$root = $PSScriptRoot
$stamp = Get-Date -Format 'yyyy-MM-dd_HH-mm'
$staging = Join-Path $env:TEMP "reagiruy-pack-$stamp"
$zip = Join-Path $root "reagiruy-backup-$stamp.zip"

if (Test-Path $staging) { Remove-Item -Recurse -Force $staging }
New-Item -ItemType Directory -Path $staging | Out-Null

# Копируем всё, кроме тяжёлых/восстанавливаемых папок и прошлых архивов
robocopy $root $staging /E /XD node_modules dist .git /XF *.zip *.lock /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy завершился с ошибкой, код $LASTEXITCODE" }

# Секреты не упаковываем: удаляем все .env*, кроме шаблона .env.example
Get-ChildItem -Path $staging -Recurse -Force -File -Filter '.env*' |
  Where-Object { $_.Name -ne '.env.example' } |
  Remove-Item -Force

Compress-Archive -Path (Join-Path $staging '*') -DestinationPath $zip -Force
Remove-Item -Recurse -Force $staging

$sizeMb = [math]::Round((Get-Item $zip).Length / 1MB, 2)
Write-Host "Готово: $zip ($sizeMb МБ)"
