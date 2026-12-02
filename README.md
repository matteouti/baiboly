# Biboly — Baiboly Masina

Application de lecture biblique en HTML, CSS et JavaScript. Les textes sont chargés depuis des fichiers JSON séparés, un fichier par livre.

## Démarrer
Le navigateur bloque souvent `fetch()` depuis `file://`. Lancez le projet avec un serveur local :
- VS Code : installez l'extension **Live Server**, puis ouvrez `index.html` avec Live Server.
- Ou avec Python : `python -m http.server 8000`, puis ouvrez `http://localhost:8000`.

## Structure
- `index.html` : page principale
- `assets/style.css` : styles et responsive
- `assets/app.js` : chargement JSON, navigation, thème
- `data/books.json` : catalogue des 66 livres et chemins des fichiers
- `data/testamenta-taloha/` : 39 fichiers JSON
- `data/testamenta-vaovao/` : 27 fichiers JSON

## Format d'un fichier de livre
Chaque chapitre est une clé numérique, chaque verset une clé numérique. Les métadonnées sont dans `meta`.

```json
{
  "1": {
    "1": "Lahatsoratra amin'ny andininy voalohany.",
    "2": "Lahatsoratra amin'ny andininy faharoa."
  },
  "2": {
    "1": "Andininy voalohany amin'ny toko faharoa."
  },
  "meta": {
    "name": "Amosa",
    "order": 30,
    "chapter_number": 9
  }
}
```

## Fanamarihana momba ny angona
Ny catalogue dia ahitana ireo boky 66. Ny rakitra `amosa.json` dia santionany misy toko 1 sy andininy 2 nalaina tamin'ny ohatra nomena. Ny rakitra hafa dia modely banga (`meta` ihany), fa tsy ny soratra feno ao amin'ny Baiboly. Ampidiro ao amin'ny rakitra tsirairay ny toko sy andininy rehetra, amin'ilay endrika etsy ambony. Ny anaran'ny rakitra sy ny `file` ao amin'ny `data/books.json` dia tokony hifanaraka.
