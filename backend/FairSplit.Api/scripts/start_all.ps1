<# Start both backend (dotnet) and frontend (npm) in parallel for quick viewing #>
Param()

$backendProj = Join-Path -Path $PSScriptRoot -ChildPath "..\..\FairSplit.Api\FairSplit.Api.csproj"
if (-not (Test-Path $backendProj)) {
  # fallback if path differs slightly
  $backendProj = Resolve-Path (Join-Path -Path $PSScriptRoot -ChildPath "..\..\FairSplit.Api\FairSplit.Api.csproj")
}
$backendDir = Split-Path $backendProj -Parent

$rootDir = Split-Path (Split-Path $backendDir -Parent) -Parent
$frontendDir = Join-Path $rootDir 'frontend\FairSplit'

Write-Host "Starting backend from $backendDir (project: $backendProj)"
Start-Process -WorkingDirectory $backendDir -FilePath "dotnet" -ArgumentList "run --project `"$backendProj`""

Write-Host "Starting frontend from $frontendDir (npm start)"
Start-Process -WorkingDirectory $frontendDir -FilePath "cmd.exe" -ArgumentList "/c npm start" -WindowStyle Hidden
