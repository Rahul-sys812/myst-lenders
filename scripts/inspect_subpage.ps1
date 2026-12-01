Add-Type -AssemblyName System.Drawing

$file = "public/images/subpage.jpg"
if (Test-Path $file) {
    $img = [System.Drawing.Image]::FromFile((Resolve-Path $file).Path)
    $len = (Get-Item $file).Length
    Write-Host "subpage.jpg: Width=$($img.Width) Height=$($img.Height) SizeKB=$([math]::Round($len/1024,1))"
    $img.Dispose()
} else {
    Write-Host "subpage.jpg NOT FOUND"
}
