Add-Type -AssemblyName System.Drawing

function Compress-Jpeg {
    param(
        [string]$Path,
        [int]$MaxWidth = 1600,
        [long]$Quality = 82
    )

    $bytes = [System.IO.File]::ReadAllBytes($Path)
    $ms = New-Object System.IO.MemoryStream(,$bytes)
    $img = [System.Drawing.Image]::FromStream($ms)

    $origWidth = $img.Width
    $origHeight = $img.Height
    $origLen = $bytes.Length

    $newWidth = $origWidth
    $newHeight = $origHeight

    if ($origWidth -gt $MaxWidth) {
        $ratio = $MaxWidth / $origWidth
        $newWidth = $MaxWidth
        $newHeight = [int]($origHeight * $ratio)
    }

    $bmp = New-Object System.Drawing.Bitmap($newWidth, $newHeight)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.Clear([System.Drawing.Color]::White)
    $g.DrawImage($img, 0, 0, $newWidth, $newHeight)

    $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
    $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $Quality)

    $outMs = New-Object System.IO.MemoryStream
    $bmp.Save($outMs, $codec, $encoderParams)
    $outBytes = $outMs.ToArray()

    $g.Dispose()
    $bmp.Dispose()
    $img.Dispose()
    $ms.Dispose()
    $outMs.Dispose()

    [System.IO.File]::WriteAllBytes($Path, $outBytes)
    
    Write-Host "Compressed $Path : $([math]::Round($origLen/1024,1)) KB -> $([math]::Round($outBytes.Length/1024,1)) KB (${newWidth}x${newHeight})"
}

Compress-Jpeg -Path "public/images/subpage.jpg" -MaxWidth 1600 -Quality 82
Copy-Item "public/images/subpage.jpg" "public/subpage.jpg" -Force
if (Test-Path "out/images") {
    Copy-Item "public/images/subpage.jpg" "out/images/subpage.jpg" -Force
}
if (Test-Path "out") {
    Copy-Item "public/images/subpage.jpg" "out/subpage.jpg" -Force
}
