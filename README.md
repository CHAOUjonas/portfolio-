# Jonas Chaou — Portfolio

Portfolio personnel moderne construit avec **Next.js 14**, **TypeScript** et **TailwindCSS**.

## 🚀 Stack technique

| Outil | Version | Rôle |
|---|---|---|
| Next.js | 14 (App Router) | Framework React SSR/SSG |
| TypeScript | 5 | Typage statique |
| TailwindCSS | 3 | Styles utilitaires |
| next-themes | latest | Dark/Light mode |

---

## 📁 Structure du projet

```
src/
├── app/
│   ├── layout.tsx              # Layout racine (Navbar, Footer, Providers)
│   ├── page.tsx                # Page d'accueil (Home)
│   ├── about/page.tsx          # Page À propos
│   ├── projects/
│   │   ├── page.tsx            # Liste des projets
│   │   └── [slug]/page.tsx     # Détail d'un projet (route dynamique)
│   ├── contact/page.tsx        # Page Contact
│   ├── not-found.tsx           # Page 404 personnalisée
│   └── sitemap.ts              # Sitemap automatique
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Navigation responsive + dark mode toggle
│   │   ├── Footer.tsx          # Pied de page
│   │   ├── ThemeToggle.tsx     # Bouton Dark/Light
│   │   └── Providers.tsx       # ThemeProvider (next-themes)
│   ├── home/
│   │   ├── Hero.tsx            # Section héros
│   │   ├── AboutPreview.tsx    # Aperçu À propos
│   │   ├── Skills.tsx          # Grille de compétences
│   │   ├── ProjectsPreview.tsx # Cards projets (aperçu)
│   │   └── ContactCTA.tsx      # Appel à l'action Contact
│   ├── projects/
│   │   └── ProjectCard.tsx     # Card réutilisable pour un projet
│   ├── contact/
│   │   └── ContactForm.tsx     # Formulaire de contact (validation client)
│   └── ui/
│       ├── Badge.tsx           # Badge/étiquette
│       ├── Button.tsx          # Bouton polymorphe (link/button)
│       └── SectionTitle.tsx    # Titre de section réutilisable
│
└── data/
    └── profile.ts              # Toutes les données du portfolio
```

---

## ⚙️ Installation & démarrage

### Prérequis
- Node.js >= 18.17
- npm >= 9

### Étapes

```bash
# 1. Installer les dépendances
npm install

# 2. Démarrer en mode développement
npm run dev
# Ouvre http://localhost:3000

# 3. Build de production
npm run build

# 4. Démarrer le serveur de production (local)
npm run start
```

---

## ✏️ Personnalisation

Tout le contenu est centralisé dans `src/data/profile.ts`.

Modifiez ce fichier pour mettre à jour :
- Vos informations personnelles (nom, email, téléphone)
- Votre bio et objectif de carrière
- Vos compétences
- Vos projets (contenu + slug)
- Les métadonnées SEO et l'URL de déploiement

---

## 🌙 Dark Mode

Géré automatiquement via next-themes. Le site respecte la préférence système par défaut. Le bouton dans la navbar permet de basculer manuellement.

---

## 📦 Déploiement sur Vercel

### Checklist de déploiement

- [ ] Mettre à jour `siteUrl` dans `src/data/profile.ts` avec votre URL Vercel finale
- [ ] Créer un compte sur vercel.com (gratuit)
- [ ] Pousser le code sur GitHub/GitLab
- [ ] Sur Vercel : "New Project" → importer le repo
- [ ] Framework détecté automatiquement : Next.js
- [ ] Build command : `npm run build` (par défaut)
- [ ] Output directory : `.next` (par défaut)
- [ ] Cliquer "Deploy"
- [ ] (Optionnel) Configurer un domaine personnalisé dans Vercel > Settings > Domains
- [ ] (Optionnel) Ajouter une image `/public/og-image.png` (1200x630px) pour l'OpenGraph

### Déploiement avec CLI Vercel

```bash
npm i -g vercel
vercel login
vercel --prod
```

---

## ✅ Features implémentées

- Hero avec animation + CTA
- Section À propos avec valeurs
- Grille de compétences par catégorie
- Cards projets avec détails (route dynamique /projects/[slug])
- Page Contact : email, téléphone, WhatsApp, formulaire validé côté client
- Formulaire avec fallback mailto:
- Dark mode / Light mode
- SEO : metadata, OpenGraph, Twitter Card, sitemap.xml
- Accessibilité : ARIA, navigation clavier, contraste, rôles sémantiques
- Responsive (mobile vers desktop)
- 404 personnalisée
- Données centralisées dans /src/data/profile.ts
- Build statique (SSG) — Vercel-ready

---

© Jonas Chaou
