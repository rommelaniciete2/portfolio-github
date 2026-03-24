[CmdletBinding()]
param(
  [switch]$PagesBase
)

$repoPath = $PSScriptRoot
$basePath = if ($PagesBase) { "/portfolio-github" } else { "/" }
$url = if ($PagesBase) {
  "http://127.0.0.1:4321/portfolio-github/"
} else {
  "http://127.0.0.1:4321/"
}

Write-Host "Starting Astro dev server..."
Write-Host "Base path: $basePath"
Write-Host "Open: $url"

$escapedRepoPath = $repoPath.Replace('"', '\"')
$command = "pushd `"$escapedRepoPath`" && set DEPLOY_BASE=$basePath && npm run dev -- --host 127.0.0.1"

cmd /c $command
