# ELOE SOFTWARE

Site public des applications d'ELOE SOFTWARE (Eloe Consulting) : https://eloe-software.github.io

Généré depuis le dépôt de chaque application (pour Lis-moi la lune : `tools/build_site.py`) : ne pas modifier les pages à la main.

Les pages des jeux cosy (`ronron-and-co/`, `ouaf-and-co/`, `festin-des-nuages/`, `taste-of-time/`, `zebulo-cp/`, `zebulo-contes/`, `mission-dodo/`, `plume-et-destin/`, feuille de style commune `jeux-cosy.css`) sont écrites à la main dans ce dépôt.

La page d'accueil (`index.html`, `en.html`, style dans `accueil.css`) est aussi écrite à la main et a ses propres couleurs, celles du logo. Ne pas laisser `tools/build_site.py` de Lis-moi la lune l'écraser. `banniere.jpg` (haut de page) et `partage-fr.jpg`, `partage-en.jpg` (image affichée quand on partage le lien) montrent les personnages de toutes les applications pour enfants.

## Référencement

Chaque page a son titre, sa description, son adresse canonique et, si elle existe en deux langues, les liens `hreflang`. Une nouvelle page : reprendre ces balises d'une page voisine et ajouter son adresse dans `sitemap.xml`.

`googlec21803ca8bdb6e43.html` prouve à Google Search Console que le site est à nous : ne pas le supprimer.

Les pages de Lis-moi la lune ont reçu ces balises et le lien Google Play ici : les reporter dans `tools/build_site.py` avant de les régénérer, sinon ils seront perdus.

`veilleurs-de-lumen/` ne contient que des redirections vers `lis-moi-la-lune/` (ancien nom de l'app) : les versions 2 à 8 de l'app y renvoient, ne pas le supprimer.
