# PixSat Go

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25428655.svg)](https://doi.org/10.5281/zenodo.25428655)

Outil web pour **chercher rapidement des images Landsat 4-9 et Sentinel-2** sur une zone de son choix, les prévisualiser et les **exporter en JPG ou en GeoTIFF**. Conçu pour les enseignants qui préparent un cours ou cherchent des images à travailler dans [EduPixSat](https://edupixsat.grweb.fr/). Sans installation, sans compte, sans clé. Interface en français, anglais, espagnol, portugais et turc.

Auteur : Gwenaël Régnier — contact : edupixsat@grweb.fr

**Essayer en ligne : <https://pixsatgo.grweb.fr/>** — code source : <https://github.com/gwenael-regnier/PixSatGo> — ressources pédagogiques : <https://www.satellite.grweb.fr>

![PixSat Go : liste des scènes Sentinel-2 et export d'une zone tracée sur la région d'Istanbul, en fausses couleurs](docs/capture-ecran.jpg)

*Image Sentinel-2A du 5 septembre 2026, fausses couleurs, zone tracée sur la région d'Istanbul. Contains modified Copernicus Sentinel data 2026. Fond de carte © les contributeurs d'OpenStreetMap.*

## Ce que fait l'outil

- se placer sur la carte (déplacement ou recherche d'un lieu) puis tracer la zone d'étude ;
- chercher les images disponibles sur cette zone : Landsat 4 à 9 (depuis 1982) et Sentinel-2 (depuis 2015) ;
- filtrer par satellite, par couverture nuageuse et par tuile ; fusionner les tuiles d'un même jour ;
- afficher d'abord les scènes qui couvrent entièrement la zone, les scènes partielles restant accessibles ;
- prévisualiser l'image et choisir un mode de couleur ;
- exporter l'image sur la zone tracée en **JPG** (simple image) ou en **GeoTIFF 16 bits WGS 84** (pour EduPixSat, avec la même grille de pixels pour une même zone) ;
- afficher les lumières nocturnes (VIIRS, NASA GIBS), en JPG ;
- mémoriser la zone, la nommer, l'enregistrer en fichier GeoJSON et la recharger.

## Utiliser

Ouvrir `PixSatGo.html` dans un navigateur récent. Une connexion Internet est nécessaire : l'outil charge ses bibliothèques depuis un CDN et interroge les services de données (voir `THIRD-PARTY-NOTICES.md`).

Pour le mettre en ligne, copier le fichier `PixSatGo.html` sur n'importe quel serveur web. Il n'y a rien à construire ni à installer.

## Données et mentions à reprendre

PixSat Go n'héberge aucune image : il interroge des services publics. Les données restent soumises aux conditions de leurs fournisseurs.

- **Landsat** (USGS, via Microsoft Planetary Computer) : données du domaine public ; l'USGS demande de citer la source.
- **Sentinel-2** (Copernicus, via Earth Search) : quand l'image est modifiée ou adaptée, la mention est « Contains modified Copernicus Sentinel data [année] ». Les exports de PixSat Go sont des données adaptées : **ajoutez cette mention si vous les diffusez**.
- **Night Lights** : NASA GIBS (VIIRS).
- **Fond de carte et recherche de lieu** : © les contributeurs d'OpenStreetMap.

Détails et liens dans `THIRD-PARTY-NOTICES.md`.

## Vie privée

Pas de compte, pas de suivi. Le navigateur envoie directement ses requêtes aux services listés ci-dessus : le lieu recherché est envoyé à Nominatim, les images sont lues chez les fournisseurs. L'outil mémorise dans le navigateur uniquement la langue et la dernière zone d'étude (`localStorage`).

## Contrôles et organisation du dépôt

```bash
npm test     # vérifie la syntaxe, l'absence de clé et la liste des serveurs appelés
```

| Élément | Rôle |
|---|---|
| `PixSatGo.html` | l'application complète (une page HTML) |
| `tools/check.mjs` | contrôles avant publication (Node.js, aucune dépendance) |
| `THIRD-PARTY-NOTICES.md` | bibliothèques et données tierces |
| `CITATION.cff`, `CHANGELOG.md` | citation et journal des versions |

## Citer ce logiciel

Régnier, G. (2026). *PixSat Go* (version 1.0.0) [Logiciel]. https://doi.org/10.5281/zenodo.25428655

- DOI de toutes les versions (à privilégier) : [10.5281/zenodo.25428655](https://doi.org/10.5281/zenodo.25428655)
- DOI de la version 1.0.0 : [10.5281/zenodo.25428656](https://doi.org/10.5281/zenodo.25428656)

Voir aussi `CITATION.cff`.

## Licence

Licence MIT, © 2026 Gwenaël Régnier. Voir `LICENSE`. Le texte de la licence et la mention de copyright doivent être conservés dans toute copie ou partie substantielle du logiciel.
