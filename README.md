# Solutions TI — Audit, Développement, Cloud Microsoft & Gestion de Parc

Site vitrine statique d'entreprise, responsive et sans dépendance externe, conçu pour présenter une offre globale de services TI et de modernisation numérique.

> **Note :** `Solutions TI` est un nom temporaire servant à valider la mise en forme et la structure commerciale. Il peut être remplacé facilement partout dès que le nom définitif de l'entreprise est choisi.

## Structure du projet

- `index.html` : structure sémantique en français, SEO de base, logo SVG géométrique inline et sections complètes (Héro avec vue d'ensemble 360°, Piliers de valeur, 5 pôles de services, 15 compétences globales filtrables, Démarche en 4 étapes & secteurs, 3 formules d'accompagnement, Simulateur d'orientation multi-besoins, 4 engagements et Formulaire de demande / Audit).
- `styles.css` : système de design institutionnel acier-marine (`#163A56`), bleu acier (`#245B82`) et sarcelle (`#0E7C7B`), mise en page bento et responsive mobile / tablette / desktop, animations sobres et support d'impression.
- `script.js` : navigation mobile, filtres de compétences, simulateur d'orientation multi-besoins, pré-remplissage intelligent du formulaire depuis les cartes de services/formules, lien actif au défilement et génération dynamique des messages WhatsApp / courriel / copie dans le presse-papiers.

## Prévisualisation locale

Depuis ce dossier, lancez :

```bash
python3 -m http.server 8765
```

Puis ouvrez [http://localhost:8765](http://localhost:8765) dans votre navigateur.

## Points de personnalisation

- **Nom de l'entreprise** : remplacez `Solutions TI` dans `index.html`, `styles.css`, `script.js` (`COMPANY_NAME`) et dans le favicon/logo SVG dès que votre marque est arrêtée.
- **Coordonnées** : modifiez `CONTACT_EMAIL` (`contact@votre-entreprise.com`) et `WHATSAPP_NUMBER` dans `script.js`, ainsi que les liens correspondants dans `index.html`.
- **Services, compétences & formules** : ajustez les cartes dans les sections `#services`, `#competences` et `#formules` de `index.html` (veillez à garder les valeurs `data-select-plan` alignées avec les options de `#f-plan`).
- **Couleurs** : centralisées dans `:root` en haut de `styles.css`.

## Déploiement gratuit

Aucune étape de build n'est requise. Ce dossier peut être déployé tel quel sur **Netlify**, **Vercel**, **GitHub Pages** ou **Cloudflare Pages**.
