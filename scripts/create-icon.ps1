# Original Atlas/skill-gem inspired symbol. Draws native ICO frames rather
# than editing or copying a game logo. SVG source is ui/master-icon.svg.
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$repoRoot=Split-Path -Parent $PSScriptRoot
$frames=@()
foreach($size in @(16,32,48,64,128,256)){
    $bitmap=[Drawing.Bitmap]::new($size,$size)
    $graphics=[Drawing.Graphics]::FromImage($bitmap)
    $graphics.SmoothingMode=[Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $graphics.ScaleTransform($size/256.0,$size/256.0)
    $graphics.Clear([Drawing.ColorTranslator]::FromHtml('#11171e'))
    $gold=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#b99450'),9)
    $dim=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#5c4c32'),3)
    $background=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#1b242d'))
    $graphics.FillEllipse($background,30,30,196,196)
    $graphics.DrawEllipse($gold,30,30,196,196)
    $graphics.DrawEllipse($dim,50,50,156,156)
    $coords=@(@(128,45),@(146,109),@(211,128),@(146,147),@(128,211),@(110,147),@(45,128),@(110,109))
    $points=[Drawing.PointF[]]@($coords | ForEach-Object {[Drawing.PointF]::new($_[0],$_[1])})
    $fill=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#d4af69'))
    $graphics.FillPolygon($fill,$points)
    $center=[Drawing.PointF[]]@(@(128,94),@(152,128),@(128,162),@(104,128) | ForEach-Object {[Drawing.PointF]::new($_[0],$_[1])})
    $graphics.FillPolygon($background,$center)
    $rune=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#f2db9b'),5)
    $graphics.DrawLines($rune,[Drawing.PointF[]]@(@(134,113),@(119,130),@(134,130),@(119,146) | ForEach-Object {[Drawing.PointF]::new($_[0],$_[1])}))
    foreach($gem in @(@(128,32,'#ab3e3e'),@(45,176,'#3e83be'),@(211,176,'#4f9569'))){
        $brush=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($gem[2]))
        $graphics.FillEllipse($brush,($gem[0]-14),($gem[1]-14),28,28)
        $graphics.DrawEllipse($dim,($gem[0]-14),($gem[1]-14),28,28)
        $brush.Dispose()
    }
    $memory=[IO.MemoryStream]::new()
    $bitmap.Save($memory,[Drawing.Imaging.ImageFormat]::Png)
    $frames+=,@{size=$size;bytes=$memory.ToArray()}
    if($size -eq 256){$bitmap.Save((Join-Path $repoRoot 'ui/master-icon.png'),[Drawing.Imaging.ImageFormat]::Png)}
    $memory.Dispose();$graphics.Dispose();$bitmap.Dispose();$gold.Dispose();$dim.Dispose();$background.Dispose();$fill.Dispose();$rune.Dispose()
}
$stream=[IO.File]::Create((Join-Path $repoRoot 'ui/master-icon.ico'))
$writer=[IO.BinaryWriter]::new($stream)
try{
    $writer.Write([uint16]0);$writer.Write([uint16]1);$writer.Write([uint16]$frames.Count)
    $offset=6+16*$frames.Count
    foreach($frame in $frames){
        $writer.Write([byte]($frame.size%256));$writer.Write([byte]($frame.size%256));$writer.Write([byte]0);$writer.Write([byte]0)
        $writer.Write([uint16]1);$writer.Write([uint16]32);$writer.Write([uint32]$frame.bytes.Length);$writer.Write([uint32]$offset)
        $offset+=$frame.bytes.Length
    }
    foreach($frame in $frames){$writer.Write([byte[]]$frame.bytes)}
}finally{$writer.Dispose();$stream.Dispose()}
