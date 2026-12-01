Add-Type -AssemblyName System.Drawing

function Compress-Jpeg {
    param(
        [string]$Path,
        [int]$MaxWidth,
        [long]$Quality = 80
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
    
    [PSCustomObject]@{
        File = (Split-Path $Path -Leaf)
        OldSizeKB = [math]::Round($origLen / 1024, 1)
        NewSizeKB = [math]::Round($outBytes.Length / 1024, 1)
        Dimensions = "${newWidth}x${newHeight}"
        Savings = "$([math]::Round((1 - ($outBytes.Length / $origLen)) * 100, 1))%"
    }
}

function Compress-Png {
    param(
        [string]$Path,
        [int]$MaxWidth = 800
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

    $bmp = New-Object System.Drawing.Bitmap($newWidth, $newHeight, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.Clear([System.Drawing.Color]::Transparent)
    $g.DrawImage($img, 0, 0, $newWidth, $newHeight)

    $outMs = New-Object System.IO.MemoryStream
    $bmp.Save($outMs, [System.Drawing.Imaging.ImageFormat]::Png)
    $outBytes = $outMs.ToArray()

    $g.Dispose()
    $bmp.Dispose()
    $img.Dispose()
    $ms.Dispose()
    $outMs.Dispose()

    [System.IO.File]::WriteAllBytes($Path, $outBytes)

    [PSCustomObject]@{
        File = (Split-Path $Path -Leaf)
        OldSizeKB = [math]::Round($origLen / 1024, 1)
        NewSizeKB = [math]::Round($outBytes.Length / 1024, 1)
        Dimensions = "${newWidth}x${newHeight}"
        Savings = "$([math]::Round((1 - ($outBytes.Length / $origLen)) * 100, 1))%"
    }
}

$results = @()

# 1. Banners - 1600px width max
$banners = @("public/images/banner-1.jpg", "public/images/banner-2.jpg", "public/images/banner-3.jpg", "public/images/banner3.jpg")
foreach ($b in $banners) {
    if (Test-Path $b) {
        $results += Compress-Jpeg -Path $b -MaxWidth 1600 -Quality 82
    }
}

# 2. General images - 1200px width max
$generalJpgs = Get-ChildItem "public/images" -Filter *.jpg | Where-Object { $_.Name -notmatch "^banner" }
foreach ($f in $generalJpgs) {
    $results += Compress-Jpeg -Path $f.FullName -MaxWidth 1200 -Quality 80
}

# 3. Logos
if (Test-Path "public/logo-1.png") {
    $results += Compress-Png -Path "public/logo-1.png" -MaxWidth 800
}
if (Test-Path "public/images/logo-1.png") {
    $results += Compress-Png -Path "public/images/logo-1.png" -MaxWidth 800
}

$results | Format-Table -AutoSize
