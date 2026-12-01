Add-Type -AssemblyName System.Drawing

$banners = @("public/images/banner-1.jpg", "public/images/banner-2.jpg", "public/images/banner-3.jpg", "public/images/banner3.jpg")
foreach ($b in $banners) {
    if (Test-Path $b) {
        try {
            $full = (Resolve-Path $b).Path
            $img = [System.Drawing.Image]::FromFile($full)
            Write-Host "$b : OK (${img.Width}x${img.Height})"
            $img.Dispose()
        } catch {
            Write-Host "$b : ERROR $_"
        }
    } else {
        Write-Host "$b : NOT FOUND"
    }
}
