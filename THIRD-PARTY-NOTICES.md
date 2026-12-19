# Composants tiers et données

PixSat Go est une page HTML autonome. Elle charge des bibliothèques depuis des CDN et interroge des services publics. Les bibliothèques conservent leur propre licence, et les données affichées ou exportées restent soumises aux conditions de leurs fournisseurs.

## Bibliothèques (non redistribuées ici, chargées à l'ouverture de la page)

Versions fixes, chargées depuis cdnjs ou jsDelivr.

### Leaflet 1.9.4 : carte interactive
<https://leafletjs.com>

```
BSD 2-Clause License

Copyright (c) 2010-2023, Volodymyr Agafonkin
Copyright (c) 2010-2011, CloudMade
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

### geotiff.js 2.1.3 : lecture des GeoTIFF (COG)
<https://github.com/geotiffjs/geotiff.js>

```
The MIT License (MIT)

Copyright (c) 2015 EOX IT Services GmbH

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Proj4js 2.9.2 : changements de projection
<https://github.com/proj4js/proj4js>

```
## Proj4js -- Javascript reprojection library. 
 
Authors:
- Mike Adair madairATdmsolutions.ca
- Richard Greenwood richATgreenwoodmap.com
- Didier Richard didier.richardATign.fr
- Stephen Irons stephen.ironsATclear.net.nz
- Olivier Terral oterralATgmail.com
- Calvin Metcalf cmetcalfATappgeo.com

Copyright (c) 2014, Mike Adair, Richard Greenwood, Didier Richard, Stephen Irons, Olivier Terral and Calvin Metcalf

 Permission is hereby granted, free of charge, to any person obtaining a
 copy of this software and associated documentation files (the "Software"),
 to deal in the Software without restriction, including without limitation
 the rights to use, copy, modify, merge, publish, distribute, sublicense,
 and/or sell copies of the Software, and to permit persons to whom the
 Software is furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included
 in all copies or substantial portions of the Software.

 _THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
 OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL
 THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
 DEALINGS IN THE SOFTWARE._
```

## Services interrogés et données

PixSat Go n'héberge aucune image : le navigateur interroge directement ces services.

| Service | Usage | Mention à reprendre en cas de diffusion |
|---|---|---|
| Landsat 4-9, Collection 2 niveau 2 (USGS), via Microsoft Planetary Computer | images Landsat | Données du domaine public ; l'USGS demande de citer la source, par exemple « Landsat Collection 2 Level-2 image courtesy of the U.S. Geological Survey ». |
| Sentinel-2 L2A (Copernicus), via Earth Search (Element 84, AWS) | images Sentinel-2 | Quand les données sont modifiées ou adaptées, la mention exigée est « Contains modified Copernicus Sentinel data [année] ». Un export de PixSat Go (composition colorée, rééchantillonnage, JPG) est une donnée adaptée. |
| NASA GIBS (VIIRS Night Lights) | lumières nocturnes | Citer NASA GIBS / VIIRS. |
| OpenStreetMap (tuiles) et Nominatim | fond de carte, recherche d'un lieu | © les contributeurs d'OpenStreetMap, licence ODbL ; respecter les politiques d'usage des tuiles et de Nominatim. |

Pour ces services, vérifiez les conditions en vigueur sur les sites de leurs fournisseurs : <https://planetarycomputer.microsoft.com>, <https://earth-search.aws.element84.com>, <https://gibs.earthdata.nasa.gov>, <https://www.openstreetmap.org/copyright>.

La disponibilité de PixSat Go dépend de celle de ces services (en particulier Microsoft Planetary Computer pour Landsat).
