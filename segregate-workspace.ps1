<#
.SYNOPSIS
  Segregates the Hostinger account backup (legacy-raw\u503219270.20261201195201.tar.gz)
  into clean sibling tool folders under C:\Projects\.

.DESCRIPTION
  Run this script from C:\Projects\Nexabroad Landing Page:
    powershell -ExecutionPolicy Bypass -File .\segregate-workspace.ps1
#>

$ErrorActionPreference = 'Stop'

$root       = $PSScriptRoot
$projects   = Split-Path -Parent $root
$tarPath    = Join-Path $root 'legacy-raw\u503219270.20261201195201.tar.gz'
$sqlGzPath  = Join-Path $root 'legacy-raw\u503219270_Nexabroadact.20261201195201.sql.gz'

if (-not (Test-Path $tarPath)) {
  throw "Backup archive not found: $tarPath"
}

$stage = Join-Path $env:TEMP ('nx_segregate_' + [guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Force -Path $stage | Out-Null

Write-Host "Extracting archive to temporary staging folder: $stage ..." -ForegroundColor Cyan
tar -xzf $tarPath -C $stage

$pub = Join-Path $stage 'domains\nexabroad.com\public_html'

$destCountry = Join-Path $projects 'country-match'
$destUniv    = Join-Path $projects 'university-finder'
$destVisa    = Join-Path $projects 'visa-readiness'
$destSop     = Join-Path $projects 'sop-studio'
$destArchive = Join-Path $projects 'incomplete-archive'

foreach ($d in @($destCountry, $destUniv, $destVisa, $destSop, $destArchive)) {
  New-Item -ItemType Directory -Force -Path $d | Out-Null
}

# 1. Country Match
if (Test-Path (Join-Path $pub 'countrymatch')) {
  Copy-Item (Join-Path $pub 'countrymatch\*') $destCountry -Recurse -Force
  Write-Host "-> Populated $destCountry" -ForegroundColor Green
}

# 2. SOP Studio (clean production app without backups)
if (Test-Path (Join-Path $pub 'sop')) {
  Get-ChildItem (Join-Path $pub 'sop') | Where-Object { $_.Name -ne 'backups' } | ForEach-Object {
    Copy-Item $_.FullName $destSop -Recurse -Force
  }
  Write-Host "-> Populated $destSop" -ForegroundColor Green
}

# 3. University Finder (ApplyBoard embed + placeholder notice)
if (Test-Path (Join-Path $pub 'study-programmes')) {
  Copy-Item (Join-Path $pub 'study-programmes\*') $destUniv -Recurse -Force
}
if (Test-Path (Join-Path $pub 'universitymatch')) {
  $umDest = Join-Path $destUniv 'universitymatch-placeholder'
  New-Item -ItemType Directory -Force -Path $umDest | Out-Null
  Copy-Item (Join-Path $pub 'universitymatch\*') $umDest -Recurse -Force
}
Write-Host "-> Populated $destUniv" -ForegroundColor Green

# 4. Extract SQL table schemas/data references for Visa Readiness & University Finder
if (Test-Path $sqlGzPath) {
  $fs = [System.IO.File]::OpenRead($sqlGzPath)
  $gz = New-Object System.IO.Compression.GzipStream($fs, [System.IO.Compression.CompressionMode]::Decompress)
  $sr = New-Object System.IO.StreamReader($gz)
  $sqlText = $sr.ReadToEnd()
  $sr.Close(); $gz.Close(); $fs.Close()

  $visaTables = @('visa_rules_matrix', 'multi_country_visa_scores', 'readiness_scores', 'risk_guidance', 'citizenship_weights', 'study_level_weights', 'country_stage_mapping')
  $univTables = @('universities_public', 'university_matches', 'applyboard_partners_confidential', 'mapping_rules', 'country_cities')

  function Export-TableBlocks($text, $tableNames, $outFile) {
    $blocks = New-Object System.Collections.Generic.List[string]
    foreach ($tbl in $tableNames) {
      if ($text -match "(?ms)(CREATE TABLE ``$tbl``.*?;\s*(?:INSERT INTO ``$tbl``.*?;\s*)?)") {
        $blocks.Add($matches[1])
      }
    }
    Set-Content -Path $outFile -Value ($blocks -join "`n`n") -Encoding UTF8
  }

  Export-TableBlocks $sqlText $visaTables (Join-Path $destVisa 'visa-readiness-schema-and-data.sql')
  Export-TableBlocks $sqlText $univTables (Join-Path $destUniv 'university-finder-schema-and-data.sql')
  Write-Host "-> Exported Visa Readiness SQL tables to $destVisa" -ForegroundColor Green
  Write-Host "-> Exported University Finder SQL tables to $destUniv" -ForegroundColor Green
}

# 5. Archive incomplete / legacy / admin / staging / unrelated files
$archiveSub = @{
  'admin'                  = Join-Path $pub 'admin'
  'account'                = Join-Path $pub 'account'
  'sop-staging'            = Join-Path $pub 'sop-staging'
  'sprint1-test'           = Join-Path $pub 'sprint1-test'
  'legacy-b2c-pages'       = $null
  'private_backups'        = Join-Path $stage 'private_backups'
  'devenglish-snapshots'   = Join-Path $stage 'nexabroad-private\devenglish'
}

foreach ($k in $archiveSub.Keys) {
  $srcPath = $archiveSub[$k]
  if ($srcPath -and (Test-Path $srcPath)) {
    $target = Join-Path $destArchive $k
    New-Item -ItemType Directory -Force -Path $target | Out-Null
    Copy-Item "$srcPath\*" $target -Recurse -Force
  }
}

$legacyFiles = @(
  'about', 'enquiry.php', 'pathway.php', 'pathways', 'knowledge-base',
  'tools-resources', 'partners', 'partner-with-nexabroad', 'higher-ed-solutions.php',
  'k12-solutions.php', 'training-consulting.php', 'partner-ai-tools.php', 'custom-integrations.php',
  'editorial-policy.php', 'institutions.php'
)
$legacyDest = Join-Path $destArchive 'legacy-public-html'
New-Item -ItemType Directory -Force -Path $legacyDest | Out-Null
foreach ($item in $legacyFiles) {
  $p = Join-Path $pub $item
  if (Test-Path $p) {
    Copy-Item $p $legacyDest -Recurse -Force
  }
}

Write-Host "-> Populated $destArchive" -ForegroundColor Green
Remove-Item $stage -Recurse -Force
Write-Host "`nDone! Keep sensitive .env, secrets, and .sql files out of public Git repos." -ForegroundColor Yellow
