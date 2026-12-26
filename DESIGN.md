# Horizon — Guide du design system

La [maquette 05](docs/design/5.png) fixe la direction visuelle du portfolio de Nicolas Gomes. Le premier écran évoque une vallée au coucher du soleil. Sa composition guide le regard du nom vers le soleil, puis vers le premier projet. Les pages de détail privilégient la lecture.

## Composer une page

- **Accueil** — Conserver quatre temps numérotés. La présentation sur fond de ciel mène aux projets sur fond forêt, puis au parcours sur papier et au portrait sur un dégradé chaud. Garder les liens sociaux et l’accès aux projets visibles dans le premier écran.
- **Pages intérieures** — Utiliser un seul `main.page`, un titre de niveau 1 et des sections séparées par un filet. Limiter la largeur à 1 100 px et les paragraphes longs à environ 70 caractères par ligne. Réserver les grands paysages à l’accueil.
- **Navigation** — Le monogramme `ng.` ramène à l’accueil. Garder les trois entrées principales, la langue, le thème et le contact dans l’en-tête. Le pied de page permet aussi d’accéder directement à la formation et aux compétences.

### Logo Forest × Horizon

Le [logo transparent](src/assets/forest-horizon.png) associe l’arche, les crêtes, les sapins et le soleil au monogramme « ng ». Conserver ses proportions et ses couleurs dans les deux thèmes. Le logo accompagne le lien « Nicolas Gomes » dans le pied de page. Dans l’en-tête, conserver le lien texte `ng.` en Fraunces.

La [favicon SVG](src/app/icon.svg) simplifie les reliefs et agrandit les initiales pour les petits formats. Sa version ICO contient les tailles 16, 32, 48 et 64 px. L’icône Apple utilise un fond ivoire avec une marge de sécurité.

### Portrait Galet

Dans « À propos », le portrait garde un contour asymétrique et un filet de 1 px en couleur d’encre à 50 % d’opacité, incliné de 14°. Cadrer la photo en haut et au centre. Le cadre mesure au maximum 400 × 434 px sur ordinateur et 280 × 310 px sur mobile.

## Couleurs

Les variables de [globals.css](src/app/globals.css) font référence. Utiliser les variables dans les composants. Pour une nouvelle couleur fonctionnelle, définir les deux thèmes et compléter ce tableau.

| Variable | Jour | Nuit | Usage |
| --- | --- | --- | --- |
| `--ink` | `#123D3D` | `#FFF2D6` | Titres, texte principal, icônes |
| `--paper` | `#FFF8EB` | `#102F36` | Fond de lecture, champs, menu |
| `--muted` | `#456360` | `#C2D5CE` | Descriptions et métadonnées |
| `--accent` | `#993E28` | `#FFBB98` | Dates, statut, erreurs |
| `--peach` | `#FFB496` | `#13293E` | Extrémité du dégradé |
| `--gold` | `#FFDFB4` | `#414265` | Transition du dégradé |
| `--forest` | `#092C31` | identique | Projets de l’accueil et pied de page |
| `--cream` | `#FFFCE2` | identique | Texte sur forêt |

Le filet `--line` reprend l’encre à 22 %. Le ciel utilise `--sky`. Le [sélecteur de thème](src/components/header/header.tsx) applique `data-night` à la racine. Au chargement, le mode nuit s’active de 21 h à 6 h en heure locale. Un choix manuel enregistré dans `localStorage` sous la clé `horizon` a priorité.

## Typographie et rythme

- **Fraunces Variable** via `--display` pour les titres. Graisse 510, interligne 1,08, approche −0,05 em. Sur l’accueil, le nom passe à 540 et le monogramme à 800.
- **Manrope Variable** pour le corps, en 16 px, graisse 500, interligne 1,6. Liens en 650. Les deux polices sont servies localement via Fontsource.
- **Monospace** pour les repères courts. Utiliser `.eyebrow` et conserver les textes traduits en casse naturelle dans le dictionnaire.
- **Espaces** — Aligner le contenu sur `--gutter` (20 à 88 px). Prévoir 6 à 12 px entre éléments associés, 18 à 24 px entre groupes et 64 à 128 px entre grandes sections de l’accueil.

## Composants et interactions

| Besoin | Convention |
| --- | --- |
| Action de navigation | Lien `.pill` à contour fin, inversé au survol. Utiliser [Arrow](src/components/arrow.tsx) pour la flèche diagonale. |
| Projet | [ProjectCard](src/components/project-card/project-card.tsx) avec client, statut, titre, résumé et technologies. Afficher un lien externe uniquement si une URL est disponible. |
| Expérience | [ExperienceCard](src/components/experience-card/experience-card.tsx) avec dates, rôle et huit technologies visibles avant dépliage. |
| Saisie | [InputForm](src/components/input-form/input-form.tsx) avec libellé visible, bordure contrastée et erreur associée au champ. [NgButton](src/components/button/button.tsx) pour l’envoi. |

Les ancres des projets reprennent leur nom avec des tirets. Les expériences utilisent `job-` suivi de l’année de début. Vérifier l’unicité des ancres et les liens depuis l’accueil lors de tout ajout.

## Paysage et mouvement

Le [paysage](src/app/%5Blocale%5D/%28home%29/landscape.tsx) dessine sept crêtes réparties sur trois plans. Une graine fixe stabilise leur relief. Garder les arbres au premier plan et dégager le centre pour le soleil. Les [styles de l’accueil](src/app/%5Blocale%5D/%28home%29/page.module.scss) contrôlent le cadrage et la profondeur.

Pendant le défilement, déplacer seulement les plans par transformation CSS. Le soleil compense 50 % du défilement, les crêtes lointaines 36 %, le plan intermédiaire 18 %. Le premier plan suit la page. Respecter `prefers-reduced-motion` pour la parallaxe, le défilement fluide et le fondu de navigation.

### Passage du jour à la nuit

Au clic sur le bouton de thème, le soleil et la lune parcourent un demi-tour en 1,4 seconde derrière les crêtes. Le ciel étoilé apparaît en fondu et les reliefs changent de teinte au même rythme. Le retour au jour inverse le mouvement. Utiliser la durée partagée `--twilight` et conserver la translation de parallaxe indépendante de la rotation. Le chargement initial et le mode de réduction des animations restent instantanés.

## Vérifications avant livraison

1. Tester en français, anglais et portugais. Centraliser les libellés dans [dictionaries.ts](src/i18n/dictionaries.ts) et les données dans [content.ts](src/i18n/content.ts).
2. Vérifier les largeurs 320, 390, 768, 944 et 1 440 px. Le menu se replie à 930 px et les sections d’accueil passent sur une colonne à 760 px. En portrait, conserver le soleil au centre et le texte au-dessus des crêtes.
3. Vérifier les deux thèmes, les contrastes (4,5:1 pour le texte courant), le focus visible, la navigation clavier, Échap et la réduction des animations.
4. Suivre les liens vers un projet et une expérience, changer de langue et contrôler les erreurs du formulaire.
5. Exécuter `npm run lint` et `npm run build`. Mettre à jour ce guide si les conventions évoluent.
