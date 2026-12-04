$ErrorActionPreference = "Stop"

$Repository = "https://github.com/incari-client/incari-client.git"
$Commit = "12ed309339ffc2a8535e079e1d2271861c17d2f2"
$ProjectRoot = Split-Path -Parent $PSScriptRoot
$RuntimePath = Join-Path $ProjectRoot "runtime\incari-upstream"

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw "Git is required. Install Git, reopen PowerShell, and run this script again."
}

if (-not (Test-Path (Join-Path $RuntimePath ".git"))) {
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $RuntimePath) | Out-Null
    git clone --filter=blob:none --no-checkout $Repository $RuntimePath
    if ($LASTEXITCODE -ne 0) { throw "Could not clone the runtime source." }
}

git -C $RuntimePath fetch --depth 1 origin $Commit
if ($LASTEXITCODE -ne 0) { throw "Could not fetch the pinned runtime revision." }

git -C $RuntimePath checkout --detach $Commit
if ($LASTEXITCODE -ne 0) { throw "Could not check out the pinned runtime revision." }

Write-Host "Runtime source is ready at: $RuntimePath"
Write-Host "Pinned revision: $Commit"
Write-Host "This downloads source only. It does not download Minecraft assets or create a playable build."
