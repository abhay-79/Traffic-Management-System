# Run after: gh auth login
# Creates public repo and pushes main branch.

$ErrorActionPreference = "Stop"
$repoName = "smart-city-traffic-dashboard"

Set-Location $PSScriptRoot\..

gh auth status | Out-Null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Not logged in. Run: gh auth login" -ForegroundColor Yellow
    exit 1
}

gh repo create $repoName `
    --public `
    --source=. `
    --remote=origin `
    --description "Smart City Traffic Management & Analytics Dashboard — Alpha Crossroad intersection control" `
    --push

Write-Host "`nDone! View at: https://github.com/$(gh api user -q .login)/$repoName" -ForegroundColor Green
