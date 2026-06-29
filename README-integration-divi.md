# REM AUTO — Maquette web V2 · Guide d'intégration WordPress / Divi

Refonte moderne du site **REM AUTO** (carrosserie & mécanique toutes marques, Nivelles).
Maquette **HTML/CSS/JS statique**, responsive, pensée pour être réintégrée dans WordPress + Divi.

## Contenu du dossier

```
remauto-site/
├── index.html              ← Accueil
├── carrosserie.html        ← Page métier
├── mecanique.html          ← Page métier
├── personnalisation.html   ← Page métier (tuning auto/moto)
├── restauration.html       ← Page métier
├── contact.html            ← Coordonnées + carte + formulaire démo
├── assets/css/style.css    ← Design system (variables :root)
├── assets/js/main.js       ← Header sticky, menu mobile, reveal, FAB, formulaire démo
└── .nojekyll               ← Nécessaire pour servir /assets sur GitHub Pages
```

## Design system (à reprendre dans Divi)

Toutes les couleurs et typos sont centralisées dans `:root` (haut de `style.css`) :

| Variable        | Valeur    | Usage                          |
|-----------------|-----------|--------------------------------|
| `--red`         | `#e11d24` | Couleur d'accent (boutons, liens) |
| `--ink`         | `#14161a` | Noir profond (header, footer)  |
| `--anthracite`  | `#1d2128` | Sections sombres               |
| `--gold`        | `#f5b301` | Étoiles d'avis                 |
| Police titres   | Oswald    | (Google Fonts)                 |
| Police texte    | Inter     | (Google Fonts)                 |

→ Dans Divi : **Options du thème → couleurs** + **Theme Builder** pour header/footer globaux.

## Réintégration Divi — méthode conseillée

1. **Header & footer** identiques sur toutes les pages → à recréer une fois dans le **Theme Builder** (en-tête global + pied de page global).
2. Chaque `<section>` est **autonome** → coller dans un **module Code Divi**, ou recréer en modules natifs (Lignes/Colonnes + Blurb pour les cartes services).
3. Les **icônes SVG** sont en ligne (inline) : aucune dépendance externe, copier-coller direct.
4. **Polices** chargées via Google Fonts (balise `<link>` du `<head>`).

## Points à brancher en production

- **Formulaire de contact** (`contact.html`) : actuellement une démo JS (`data-demo`). À remplacer par **Contact Form 7**, **WPForms** ou le module formulaire Divi, relié à `remauto@live.be`.
- **Carte Google Maps** : iframe centrée sur « Chaussée de Namur 56, 1400 Nivelles » — vérifier le placement exact du pointeur.
- **Lien Facebook** : remplacer `https://www.facebook.com/` par l'URL réelle de la page REM AUTO.
- **Images** : visuels d'illustration (Unsplash) = **exemples à remplacer** par de vraies photos de l'atelier, des réalisations et de l'équipe.
- **Horaires** : deux versions figuraient sur l'ancien site → **valeurs à confirmer** avec le client (celles retenues : Lun–Jeu 8h30–12h30 & 13h30–18h, Ven jusqu'à 17h30, Sam sur RDV).

## Responsive

Mobile-first. Breakpoints : **1024px** (passage au menu hamburger + bouton d'appel flottant), **980/820px** (grilles & splits), **560px** (une colonne).

---

*Maquette réalisée par Anthony Philippo — démonstration visuelle. Coordonnées et textes issus du site existant ; photos et détails à valider/remplacer avec le client.*
