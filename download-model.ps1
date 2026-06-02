# Download a free VRM model from Sketchfab
$modelUrl = "https://media.sketchfab.com/models/5cd07126f2c245ea9fcebea0a87f78f5/v2/glTF-Binary/model.glb"
$outputPath = "public\models\character.glb"

Write-Host "Descargando modelo 3D..."
Invoke-WebRequest -Uri $modelUrl -OutFile $outputPath -UseBasicParsing
Write-Host "Modelo descargado en: $outputPath"
