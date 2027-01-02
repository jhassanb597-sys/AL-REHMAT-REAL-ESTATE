$files = @(
  '80sq.webp',
  'gohar-complex.jpg',
  'gohar-green-corner.jpg',
  'gohar-green-corner-1.jpg',
  'flat-kngohargreencity.jfif',
  'green-corner-1-1024x880.jpg',
  'gohar-green-city-2.jpg',
  'gohar-complex-2.webp',
  'gohar-green-corner-2.webp'
)
foreach ($f in $files) {
  $p = 'site/assets/images/' + $f
  $len = (Get-Item $p -ErrorAction SilentlyContinue).Length
  Write-Output ($f + ': ' + $len + ' bytes')
}