# ELOE SOFTWARE

Site public des applications d'ELOE SOFTWARE (Eloe Consulting) : https://eloe-software.github.io

Toutes les pages sont écrites à la main dans ce dépôt (`ronron-and-co/`, `ouaf-and-co/`, `festin-des-nuages/`, `taste-of-time/`, `zebulo-cp/`, `zebulo-contes/`, `mission-dodo/`, `boite-a-idees/`, `plume-et-destin/`, `lis-moi-la-lune/`, feuille de style commune `jeux-cosy.css`).

Page d'une application, dans cet ordre : retour à l'accueil et langue, icône et nom, l'essentiel en quelques mots (`.infos`), bouton Google Play, captures (`.shots`, agrandies par `captures.js`), texte, bouton à nouveau, autres applications. Une nouvelle application : l'ajouter à l'accueil et dans la liste « Nos autres applications » de chaque page. Plume & Destin, pour adultes, n'est pas proposée depuis les pages des applications pour enfants.

La page d'accueil (`index.html`, `en.html`, style dans `accueil.css`) est aussi écrite à la main et a ses propres couleurs, celles du logo. Ne pas laisser `tools/build_site.py` de Lis-moi la lune l'écraser. `banniere.jpg` (haut de page) et `partage-fr.jpg`, `partage-en.jpg` (image affichée quand on partage le lien) montrent les personnages de toutes les applications pour enfants.

## Référencement

Chaque page a son titre, sa description, son adresse canonique et, si elle existe en deux langues, les liens `hreflang`. Une nouvelle page : reprendre ces balises d'une page voisine et ajouter son adresse dans `sitemap.xml`.

`googlec21803ca8bdb6e43.html` prouve à Google Search Console que le site est à nous : ne pas le supprimer.

Ne plus lancer `tools/build_site.py` du dépôt de Lis-moi la lune vers ce site : il remplacerait ses pages et l'accueil par d'anciennes versions.

`veilleurs-de-lumen/` ne contient que des redirections vers `lis-moi-la-lune/` (ancien nom de l'app) : les versions 2 à 8 de l'app y renvoient, ne pas le supprimer.

## Compteur de visites

Le total est affiché par `visites.js` sur `mesure-audience.html` et `audience-measurement.html`, qui expliquent aussi le comptage. Il vient de GoatCounter (réglage « Allow adding visitor counts on your website »), avec jusqu'à 4 heures de retard. L'adresse du compte GoatCounter est dans `compteur.js` et `visites.js`.

`compteur.js` compte les visites avec GoatCounter, sans cookie. Chaque nouvelle page d'application doit l'appeler avant `</body>` et avoir, en pied de page, le lien vers `mesure-audience.html` (ou `audience-measurement.html`). Il n'est volontairement pas sur les politiques de confidentialité, que les applications ouvrent.
