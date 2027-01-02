$groups = @(
  @('gohar-green-corner.jpg','gohar-green-corner-1.jpg'),
  @('gohar-complex-2.webp','gohar-green-corner-2.webp')
)
foreach ($g in $groups) {
  $hashes = foreach ($f in $g) {
    $p = 'site/assets/images/' + $f
    $h = (Get-FileHash $p -Algorithm SHA256).Hash
    Write-Output ($f + ' => ' + $h)
  }
  $same = $hashes[0] -eq $hashes[1]
  Write-Output ('DUPLICATE? ' + ($g -join ' vs ') + ' => ' + $same)
  Write-Output ''
}