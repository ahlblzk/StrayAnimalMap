param(
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]] $GradleArgs
)

$ErrorActionPreference = "Stop"
$Root = Resolve-Path (Join-Path $PSScriptRoot "..")
$PropertiesPath = Join-Path $Root "gradle\wrapper\gradle-wrapper.properties"
$DistributionUrl = (Get-Content $PropertiesPath | Where-Object { $_ -like "distributionUrl=*" }) -replace "^distributionUrl=", ""
$DistributionUrl = $DistributionUrl -replace "\\:", ":"

if ($DistributionUrl -notmatch "gradle-([0-9.]+)-bin\.zip") {
  throw "Unable to parse Gradle version from $DistributionUrl"
}

$Version = $Matches[1]
$GradleUserHome = if ($env:GRADLE_USER_HOME) { $env:GRADLE_USER_HOME } else { Join-Path $env:USERPROFILE ".gradle" }
$CacheDir = Join-Path $GradleUserHome "wrapper\dists\gradle-$Version-bin"
$ZipFile = Join-Path $CacheDir "gradle-$Version-bin.zip"
$GradleBat = Join-Path $CacheDir "gradle-$Version\bin\gradle.bat"

New-Item -ItemType Directory -Force -Path $CacheDir | Out-Null

if (!(Test-Path $GradleBat)) {
  if (!(Test-Path $ZipFile)) {
    Invoke-WebRequest -Uri $DistributionUrl -OutFile $ZipFile
  }
  Expand-Archive -LiteralPath $ZipFile -DestinationPath $CacheDir -Force
}

& $GradleBat @GradleArgs
exit $LASTEXITCODE
