# Run this after Git is installed: https://git-scm.com/download/win
# Usage: Right-click -> Run with PowerShell, or: powershell -ExecutionPolicy Bypass -File deploy-to-github.ps1

$ErrorActionPreference = "Stop"
$repoName = "victor-chun-finance-portfolio"

Set-Location $PSScriptRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Host "Git is not installed. Download from https://git-scm.com/download/win and run this script again." -ForegroundColor Red
  exit 1
}

if (-not (Test-Path ".git")) {
  git init
  git branch -M main
}

git add .
git status

$hasChanges = git diff --cached --quiet; $staged = $LASTEXITCODE -ne 0
if ($staged) {
  git commit -m "Publish Victor Chun finance portfolio"
} else {
  Write-Host "No new changes to commit."
}

$remoteUrl = git remote get-url origin 2>$null
if (-not $remoteUrl) {
  Write-Host ""
  Write-Host "Create a repo first at: https://github.com/new?name=$repoName" -ForegroundColor Yellow
  Write-Host "Name it: $repoName (Public, no README/license)" -ForegroundColor Yellow
  $username = Read-Host "Enter your GitHub username"
  git remote add origin "https://github.com/$username/$repoName.git"
}

git push -u origin main

Write-Host ""
Write-Host "Next: enable GitHub Pages" -ForegroundColor Green
Write-Host "  https://github.com/YOUR_USERNAME/$repoName/settings/pages" -ForegroundColor Cyan
Write-Host "  Source: Deploy from branch -> main -> / (root) -> Save" -ForegroundColor Cyan
Write-Host ""
Write-Host "Your site will be at:" -ForegroundColor Green
Write-Host "  https://YOUR_USERNAME.github.io/$repoName/" -ForegroundColor Cyan
