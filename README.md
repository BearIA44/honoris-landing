# Chronolex — Landing page

Landing page premium pour **Chronolex**, le copilote IA des avocats français.
Beta privée — capture d'inscriptions email vers Brevo.

## Stack

- React 18 + Vite + TypeScript
- Tailwind CSS
- Framer Motion + Lenis (smooth scroll)
- Lucide React (icônes)
- React Hook Form + Zod (formulaire)
- Sonner (toasts)
- API : Vercel Serverless Function → Brevo

## Démarrer en local

```bash
npm install
npm run dev
```

Le front tourne sur `http://localhost:5173`. **L'API `/api/subscribe` n'est PAS disponible avec `vite dev`** — c'est une fonction serverless Vercel. Pour la tester en local :

```bash
npx vercel dev
```

(la première fois, Vercel CLI te demande de te connecter et de lier le projet).

## Déployer sur Vercel + brancher Brevo

### A — Côté Brevo (5 min)

1. Crée un compte sur https://www.brevo.com (free tier OK).
2. Va dans **Contacts → Listes → Créer une liste**, nomme-la par ex. `Beta Chronolex`. Note l'**ID** affiché dans la colonne ID (ex. `2`).
3. Va dans **Settings → API keys** : crée une clé v3, copie-la (`xkeysib-…`).
4. *(Optionnel mais recommandé)* **Automations → Créer un workflow** avec déclencheur "Contact ajouté à la liste *Beta Chronolex*" → action "Envoyer un email" (template de bienvenue à ton image). Tu n'as pas à toucher au code, Brevo enverra automatiquement.

### B — Côté Vercel (5 min)

1. Pousse le repo sur GitHub.
2. Sur https://vercel.com → **Add New Project** → importe le repo. Vercel détecte Vite tout seul.
3. Avant de cliquer Deploy, ouvre **Environment Variables** et ajoute :
   - `BREVO_API_KEY` = la clé `xkeysib-…`
   - `BREVO_LIST_ID` = l'ID numérique de la liste (ex. `2`)
4. **Deploy**. Le site est live en ~30 s sur `<projet>.vercel.app`.
5. **Settings → Domains** → ajoute `chronolex.fr`. Vercel te donne soit un CNAME, soit deux records A à pointer chez ton registrar (Hostinger, OVH, Gandi, etc.). HTTPS est automatique.

### C — Vérifier que ça marche

1. Ouvre le site déployé, scroll jusqu'au formulaire beta.
2. Saisis un email réel + sélectionne un segment, valide.
3. Vérifie côté Brevo : **Contacts → Beta Chronolex** → ton email doit apparaître avec l'attribut `PROFILE` rempli.
4. Si tu as activé l'automation : tu reçois le mail de bienvenue.

## Mises à jour suivantes

- Push sur la branche `main` → re-deploy auto sur prod
- PR → preview deploy automatique sur une URL temporaire

## Envoyer la newsletter

Quand tu veux annoncer quelque chose (lancement beta, nouvelle feature, milestone) :

1. **Brevo → Campagnes → Nouvelle campagne email**
2. Choisis la liste `Beta Chronolex`
3. Rédige, schedule, envoie

Aucun code à toucher.

## Structure du projet

```
api/
  subscribe.ts            # Vercel function: form → Brevo /v3/contacts
src/
  components/
    Header.tsx
    Hero.tsx              # aurora bg + motion title + PhoneMockup
    PhoneMockup.tsx       # iPhone fixe avec tilt 3D springs
    ScrollProgress.tsx    # barre dorée fixée en haut
    ProblemSection.tsx    # cards spotlight gold
    HowItWorks.tsx
    Benefits.tsx          # compteurs animés in-view
    Confidentiality.tsx
    SignupSection.tsx     # form → /api/subscribe
    Footer.tsx
    Section.tsx           # primitives (titres + fade-in)
    ui/
      aurora-background.tsx
  lib/
    utils.ts              # cn (clsx + tailwind-merge)
  App.tsx
  main.tsx                # ReactLenis root
  index.css
```

## Variables d'env

Voir `.env.example`. Les vars vivent dans le dashboard Vercel, pas dans le repo.

## Design system (rappel rapide)

| Token            | Hex       | Rôle                                   |
| ---------------- | --------- | -------------------------------------- |
| `navy`           | `#0A0F1F` | fond sombre (Confidentiality, Footer)  |
| `offwhite`       | `#FAFAFA` | fond principal                         |
| `accent`         | `#4F46E5` | CTA + accents (indigo-600)             |
| `accent.dark`    | `#4338CA` | hover CTA                              |
| `accent.light`   | `#818CF8` | accents sur fond sombre (indigo-400)   |
| `accent.soft`    | `#EEF2FF` | halos / hover backgrounds (indigo-50)  |
| `ink`            | `#0A0F1F` | texte principal                        |
| `muted`          | `#64748B` | texte secondaire (slate-500)           |
| `subtle`         | `#E2E8F0` | bordures discrètes (slate-200)         |

Typos : Cormorant Garamond (titres) + Inter (texte courant).
