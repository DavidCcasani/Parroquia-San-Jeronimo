Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'

$sourceDir = Join-Path $PSScriptRoot '..\public\imagenes\imagenes historia'
$outputDir = Join-Path $sourceDir 'book'
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object MimeType -eq 'image/jpeg'
$encoder = [System.Drawing.Imaging.Encoder]::Quality
$encoderParams = [System.Drawing.Imaging.EncoderParameters]::new(1)
$encoderParams.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new($encoder, [long]82)

foreach ($name in @('0.png', '1.jpeg', '2.jpeg', '3.jpg', '4.jpg', '5.jpg', '6.jpeg', '11.jpg', '12.jpeg')) {
  $sourcePath = Join-Path $sourceDir $name
  $outputPath = Join-Path $outputDir (([System.IO.Path]::GetFileNameWithoutExtension($name)) + '.jpg')
  $source = [System.Drawing.Image]::FromFile($sourcePath)
  try {
    $scale = [Math]::Min(1.0, 1600.0 / [double][Math]::Max($source.Width, $source.Height))
    $width = [int][Math]::Round($source.Width * $scale)
    $height = [int][Math]::Round($source.Height * $scale)
    $preview = [System.Drawing.Bitmap]::new($width, $height)
    try {
      $graphics = [System.Drawing.Graphics]::FromImage($preview)
      try {
        $graphics.Clear([System.Drawing.Color]::White)
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $graphics.DrawImage($source, 0, 0, $width, $height)
      } finally {
        $graphics.Dispose()
      }
      $preview.Save($outputPath, $jpegCodec, $encoderParams)
    } finally {
      $preview.Dispose()
    }
  } finally {
    $source.Dispose()
  }
}

$encoderParams.Dispose()
