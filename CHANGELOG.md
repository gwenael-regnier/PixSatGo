# Journal des versions

## 1.0.0 — 2026
Première version publique du code source.
- Recherche d'images Landsat 4-9 et Sentinel-2 sur une zone tracée sur la carte ; export JPG ou GeoTIFF 16 bits sur cette zone.
- Lumières nocturnes (VIIRS, NASA GIBS), en JPG.
- Option « Fusionner les tuiles du même jour », cochée par défaut.
- Interface en français, anglais, espagnol, portugais et turc.

## Versions précédentes (résumé)
- 0.9.x : parcours lieu, zone d'intérêt puis recherche (zone obligatoire) ; scènes partielles regroupées sous une ligne repliée ; messages « accès indisponible » pour les services de données, le fond de carte et la recherche de lieu.
- 0.8.x : rendu « Xtra » (PIR, SWIR1, SWIR2) ; repli des filtres après la recherche.
- Landsat 1 à 3 retirés : l'outil part de Landsat 4.
