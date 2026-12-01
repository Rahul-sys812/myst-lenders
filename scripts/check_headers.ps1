$files = Get-ChildItem public/images/banner*
foreach ($f in $files) {
    $bytes = [System.IO.File]::ReadAllBytes($f.FullName)
    $hex = ($bytes[0..3] | ForEach-Object { $_.ToString("X2") }) -join " "
    Write-Host "$($f.Name): Length=$($bytes.Length) Header=$hex"
}
