$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies 'System.Drawing' -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
public static class CharacterNormalizer {
  public static void Normalize(string input, string output) {
    using (var source = new Bitmap(input)) {
      int minX=source.Width, minY=source.Height, maxX=-1, maxY=-1;
      for(int y=0;y<source.Height;y++) for(int x=0;x<source.Width;x++) {
        if(source.GetPixel(x,y).A>8) { if(x<minX)minX=x;if(y<minY)minY=y;if(x>maxX)maxX=x;if(y>maxY)maxY=y; }
      }
      if(maxX<0) throw new Exception("Empty image: "+input);
      var bounds=new Rectangle(minX,minY,maxX-minX+1,maxY-minY+1);
      const int canvasW=768, canvasH=1200, maxW=650, maxH=1080, bottom=55;
      double scale=Math.Min((double)maxW/bounds.Width,(double)maxH/bounds.Height);
      int w=(int)Math.Round(bounds.Width*scale),h=(int)Math.Round(bounds.Height*scale);
      int dx=(canvasW-w)/2,dy=canvasH-bottom-h;
      using(var target=new Bitmap(canvasW,canvasH,PixelFormat.Format32bppArgb))
      using(var g=Graphics.FromImage(target)) {
        g.Clear(Color.Transparent);g.CompositingMode=CompositingMode.SourceCopy;
        g.CompositingQuality=CompositingQuality.HighQuality;g.InterpolationMode=InterpolationMode.HighQualityBicubic;
        g.PixelOffsetMode=PixelOffsetMode.HighQuality;g.SmoothingMode=SmoothingMode.HighQuality;
        g.DrawImage(source,new Rectangle(dx,dy,w,h),bounds,GraphicsUnit.Pixel);
        target.Save(output,ImageFormat.Png);
      }
    }
  }
}
'@
$characters = @(
  @{ name='minwoo'; idle='minwoo-doodle.png' },
  @{ name='sugyeong'; idle='sugyeong-doodle.png' },
  @{ name='junho'; idle='junho-doodle.png' },
  @{ name='seoyeon'; idle='seoyeon-doodle.png' }
)
$states=@('hungry','thirsty','stressed','weak','injured','ill')
$assetRoot=Join-Path (Split-Path $PSScriptRoot -Parent) 'assets'
foreach($character in $characters) {
  $idleInput=Join-Path $assetRoot $character.idle
  $idleOutput=Join-Path $assetRoot "$($character.name)-idle-v3.png"
  [CharacterNormalizer]::Normalize($idleInput,$idleOutput)
  foreach($state in $states) {
    $path=Join-Path $assetRoot "$($character.name)-$state-v3.png"
    $temp="$path.normalized.png"
    [CharacterNormalizer]::Normalize($path,$temp)
    Move-Item -LiteralPath $temp -Destination $path -Force
  }
}
