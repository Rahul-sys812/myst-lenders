Add-Type -AssemblyName System.Drawing

$files = Get-ChildItem "public/images" -File
foreach ($file in $files) {
    if ($file.Extension -match '\.(jpg|jpeg|png)$') {
        try {
            $img = [System.Drawing.Image]::FromFile($file.FullName)
            [PSCustomObject]@{
                Name = $file.Name
                Width = $img.Width
                Height = $img.Height
                SizeKB = [math]::Round($file.Length / 1024, 1)
            }
            $img.Dispose()
        } catch {
            Write-Host "Error reading $($file.Name): $_"
        }
    }
}
