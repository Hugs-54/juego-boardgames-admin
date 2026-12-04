# Administration du site Ju&Go

Page de connexion (non liée depuis le site) : **`https://TON-SITE/admin/login`**

## Mise en place sur Vercel (une seule fois)

1. **Base de données** — projet Vercel → *Storage* → *Create* → **Upstash for Redis** (plan gratuit) → *Connect to project*.
   Vercel ajoute automatiquement `KV_REST_API_URL` et `KV_REST_API_TOKEN`.
2. **Images** — *Storage* → *Create* → **Blob** → *Connect to project* (ajoute `BLOB_READ_WRITE_TOKEN`).
3. **Connexion** — *Settings → Environment Variables*, ajouter :
   - `ADMIN_USERNAME` : l'identifiant commun
   - `ADMIN_PASSWORD` : un mot de passe long
   - `AUTH_SECRET` : une chaîne aléatoire de 32+ caractères (`openssl rand -base64 32`)
4. **Redéployer** le projet.

Au premier enregistrement, les jeux actuels du site sont copiés en base : rien n'est perdu.
Totem et Monster Snacks (pages qui étaient commentées dans le code) arrivent en **brouillon**.

## En local

Copier `.env.example` en `.env.local`, puis `npm install && npm run dev`.
Sans Redis, les données sont stockées dans `.data/games.json` (ignoré par git).
Pour téléverser des images en local : `vercel env pull .env.local`.

## Utilisation

- **Jeux** : créer, publier/dépublier, « À la une » (un seul à la fois), statut Prototype/Terminé (sert à la page « Jeux »).
- **En-tête** : nom, grand titre (2 lignes), logo, description, auteurs, dates, joueurs/durée/âge.
- **Blocs** : ajouter, réordonner (↑ ↓), dupliquer, supprimer, choisir vert/blanc. Types : infos, bulles, texte + image, vidéo, avis, galerie, statistiques, chronologie, testeurs, contact.
- **Texte** : saut de ligne = retour à la ligne, `**gras**`, `[lien](https://…)`.
- **Aperçu** : s'ouvre dans un autre onglet et se met à jour pendant la saisie.
- Si l'autre personne modifie le même jeu en même temps, un avertissement évite d'écraser son travail.

## Sécurité

Cookie de session signé (httpOnly, 7 jours), contrôle côté serveur sur chaque action et route d'upload,
5 tentatives de connexion max / 15 min / IP, pages admin en `noindex`.
Pour changer le mot de passe : modifier `ADMIN_PASSWORD` dans Vercel et redéployer
(changer `AUTH_SECRET` déconnecte toutes les sessions).
