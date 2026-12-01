Add-Type -AssemblyName System.Drawing

foreach ($b in @("public/images/banner-1.jpg", "public/images/banner-2.jpg", "public/images/banner-3.jpg")) {
    $img = [System.Drawing.Bitmap]::FromFile((Resolve-Path $b).Path)
    # Sample 5 pixels
    $p1 = $img.GetPixel([int]($img.Width * 0.2), [int]($img.Height * 0.2))
    $p2 = $img.GetPixel([int]($img.Width * 0.5), [int]($img.Height * 0.5))
    $p3 = $img.GetPixel([int]($img.Width * 0.8), [int]($img.Height * 0.8))
    Write-Host "$b (${img.Width}x${img.Height}): P1=($($p1.R),$($p1.G),$($p1.B)) P2=($($p2.R),$($p2.G),$($p2.B)) P3=($($p3.R),$($p3.G),$($p3.B))"
    $img.Dispose()
}
