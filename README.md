# Ariane

Interface web de lecture et d'exploration de corpus XML-TEI.

Version décrite dans l'article soumis à Humanistica : v2.0.4.

Nouvelle version d'Ariane, dispositif de fouille et de lecture synthétique de textes présenté en 2021, ici réécrit pour les corpus XML-TEI.

L'interface est la même pour tous les projets. Ce qui change d'un projet à l'autre tient dans `project.json` et dans le corpus.

## Fonctions

- **Exploration** : recherche plein texte (variantes et fautes tolérées), filtres, sélection d'articles, export CSV.
- **Lecture** : annotations colorées par catégorie, affichage des seuls passages annotés, recherche dans l'article. Les annotations automatiques sont signalées.
- **Visualisations** : chronologie, réseau, clusters, nuage de mots, carte, entités, catégories.
- **Index** : personnes, lieux, œuvres, auteurs, publications, lieux de publication.

## Contenu du dépôt

| Fichier | Rôle |
|---|---|
| `ariane.js`, `ariane.css`, `img/` | L'interface, chargée par tous les projets |
| `index.html` | Page à copier dans chaque projet ; elle indique la version d'Ariane utilisée |
| `run.bat`, `run.sh` | Lancent un serveur local (Windows ; Mac et Linux). Python est nécessaire |
| `templates/model_article.xml` | Modèle d'encodage TEI |

## Créer un projet

```
mon-projet/
├── index.html
├── run.bat ou run.sh
├── project.json
└── corpus/
    ├── liste.json
    └── tei/
```

1. Copier `index.html` et `run.bat` (ou `run.sh`) dans le dossier du projet.
2. Placer les fichiers TEI dans `corpus/tei/`, encodés selon `templates/model_article.xml`.
3. Donner la liste de ces fichiers dans `corpus/liste.json` : `["1900.xml", "1901.xml"]`.
4. Écrire `project.json` (facultatif) :

```json
{
  "title": "Titre du projet",
  "description": "Texte de présentation de l'accueil",
  "labels": { "author": "Auteur", "venue": "Publication", "place": "Lieu de publication" },
  "colors": { "categorie1": "#C3E6B8", "categorie2": "#F6C9C0" },
  "stopwords": ["mot", "autre"],
  "project": { "description": "", "team": "", "cite": "", "license": "" }
}
```

5. Lancer `run.bat` ou `run.sh`, puis ouvrir http://localhost:8000. La page ne fonctionne pas ouverte directement depuis le disque, et une connexion internet est nécessaire.

## Versions

Chaque projet charge une version précise d'Ariane, par jsDelivr. Pour en changer, modifier le numéro après `@` dans son `index.html`. Les versions publiées sont dans [Releases](https://github.com/obtic-sorbonne/ariane/releases).

## Référence

Alrahabi, atelier DAHLIA, 2021

## Licence

MIT. Développé par Motasem Alrahabi (ObTIC, Sorbonne Université), avec des composants assistés par IA.
