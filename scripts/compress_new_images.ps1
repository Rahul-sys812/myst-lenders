Add-Type -AssemblyName System.Drawing

function Compress-Jpeg {
    param(
        [string]$SourcePath,
        [string[]]$DestPaths,
        [int]$MaxWidth = 1200,
        [long]$Quality = 82
    )

    if (-not (Test-Path $SourcePath)) {
        Write-Warning "File not found: $SourcePath"
        return
    }

    $bytes = [System.IO.File]::ReadAllBytes($SourcePath)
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

    # Save to original source path
    [System.IO.File]::WriteAllBytes($SourcePath, $outBytes)
    
    # Save to additional destination paths (aliases)
    foreach ($dest in $DestPaths) {
        [System.IO.File]::WriteAllBytes($dest, $outBytes)
    }

    Write-Host "Compressed $SourcePath : $([math]::Round($origLen/1024,1)) KB -> $([math]::Round($outBytes.Length/1024,1)) KB (${newWidth}x${newHeight})"
}

# 1. Salaried Loans
Compress-Jpeg -SourcePath "public/images/Salaried-loans.jpg" -DestPaths @("public/images/loan-salaried.jpg") -MaxWidth 1200 -Quality 82

# 2. Self Employed / Business Loans
Compress-Jpeg -SourcePath "public/images/Self Employed.jpg" -DestPaths @("public/images/loan-business.jpg") -MaxWidth 1200 -Quality 82

# 3. Instant Cash Loans
Compress-Jpeg -SourcePath "public/images/Instant Cash Loans.jpg" -DestPaths @("public/images/loan-instant.jpg") -MaxWidth 1200 -Quality 82

# 4. Personal & General Loans
Compress-Jpeg -SourcePath "public/images/Personal  General Loans.jpg" -DestPaths @("public/images/loan-personal.jpg") -MaxWidth 1200 -Quality 82

# 5. Services: AI-Powered Lender Discovery
Compress-Jpeg -SourcePath "public/images/AI-Powered Lender Discovery.jpg" -DestPaths @("public/images/service-ai.jpg", "public/images/about-mission-vision.jpg") -MaxWidth 1200 -Quality 82

# 6. Services: Credit Score & Eligibility Diagnostic
Compress-Jpeg -SourcePath "public/images/Credit Score & Eligibility Diagnostic.jpg" -DestPaths @("public/images/service-credit.jpg") -MaxWidth 1200 -Quality 82

# 7. Services: RBI Compliance & Anti-Fraud Shield
Compress-Jpeg -SourcePath "public/images/RBI Compliance & Anti-Fraud Shield.jpg" -DestPaths @("public/images/service-shield.jpg") -MaxWidth 1200 -Quality 82

# 8. Blog: How to Boost Your CIBIL Score
Compress-Jpeg -SourcePath "public/images/How to Boost Your CIBIL Score.jpg" -DestPaths @("public/images/blog-cibil.jpg") -MaxWidth 1200 -Quality 82

# 9. Blog: RBI Digital Lending
Compress-Jpeg -SourcePath "public/images/RBI Digital Lending.jpg" -DestPaths @("public/images/blog-rbi.jpg") -MaxWidth 1200 -Quality 82

# 10. Blog: Smart Loan Interest
Compress-Jpeg -SourcePath "public/images/Smart Loan Interest.jpg" -DestPaths @("public/images/blog-smart.jpg") -MaxWidth 1200 -Quality 82

Write-Host "All new images successfully compressed and mirrored!"
