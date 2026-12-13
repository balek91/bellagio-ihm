# Camion Bellagio

Site React construit avec Vite.

Les pizzas, les desserts et leurs prix se modifient dans `src/data/pizzas.js`. Les boissons, les autres textes, coordonnées et horaires se trouvent dans `src/data/index.js`. Vérifiez les informations pratiques et les prix avant publication ; les photos sont des images d'illustration.

Dans la carte interactive, chaque produit est filtré selon sa propriété `category` (`tomate`, `crème`, `speciale` ou `dessert`). Le compteur suit la catégorie sélectionnée. Les flèches permettent de parcourir les produits en boucle ; la table peut aussi être glissée verticalement sur ordinateur et horizontalement sur mobile. Un produit sans image utilise celle de la Margarita.

Le prompt pour générer les photos manquantes se trouve dans `doc/PROMPTS.md`. Les chemins d'images doivent respecter exactement les majuscules et minuscules des fichiers.

```sh
npm install
npm run dev
npm run build
```

## Référencement

Le titre et les descriptions de recherche et de partage se trouvent dans `index.html`. Les textes et les emplacements du camion sont dans `src/data/index.js` ; gardez-les à jour. Le site étant rendu avec JavaScript, vérifiez après mise en ligne que les moteurs peuvent afficher son contenu, notamment avec l'outil d'inspection d'URL de Google Search Console.

Une fois le domaine définitif connu, configurez l'URL canonique et un sitemap avec les URL réelles, puis soumettez le site à Search Console. Vérifiez également les informations de la fiche Google Business Profile. Ces actions ne garantissent pas une position dans les résultats.

## Formulaire de contact

Le formulaire envoie les messages avec EmailJS. Dans EmailJS, créez un service et un modèle, puis renseignez dans `.env.local` les variables `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` et `VITE_EMAILJS_PUBLIC_KEY`. Copiez au besoin `.env.example` vers `.env.local` sans écraser un fichier existant. Redémarrez Vite après modification et configurez les mêmes variables sur l'hébergeur avant de reconstruire le site. Sans ces trois valeurs, le formulaire signale qu'il n'est pas configuré et invite à appeler.

Pour le déploiement GitHub Actions vers OVH, ajoutez ces trois valeurs dans les variables du dépôt : **Settings → Secrets and variables → Actions → Variables → New repository variable**. Le workflow les transmet à la compilation et arrête le déploiement si l'une d'elles est absente ou vide. Après modification, relancez le workflow ou envoyez la modification sur `main`.

Le modèle EmailJS reçoit `first_name` (prénom), `last_name` (nom), `email`, `phone` (téléphone facultatif, éventuellement vide), `subject` (sujet choisi) et `message`. Utilisez par exemple `{{first_name}}`, `{{last_name}}`, `{{email}}`, `{{phone}}`, `{{subject}}` et `{{message}}` dans le modèle ; configurez l'adresse destinataire dans EmailJS et l'adresse de réponse (« Reply-To ») sur `{{email}}`. Effectuez un essai d'envoi après configuration.

La clé publique et les identifiants `VITE_` sont visibles dans le navigateur : ne renseignez aucune clé privée ni aucun secret. Limitez les origines autorisées et configurez les protections contre les abus disponibles dans EmailJS. Vérifiez aussi les conditions de traitement des données et complétez la politique de confidentialité avant publication.

Le téléphone et l'adresse e-mail affichés dans la section se modifient dans `src/data/index.js`.

## Comptes utilisateurs

Le site reste public. L'icône de compte est masquée : pour la réafficher dans l'en-tête, passer `navigation.showAccount` à `true` dans `src/data/index.js`. Le code et l'accès direct à la page de connexion restent disponibles.

1. Dans le projet Supabase, récupérez l'URL et la clé **publishable** (ou l'ancienne clé `anon`) depuis **Connect**. Copiez `.env.example` vers `.env.local` et renseignez ces deux valeurs, puis redémarrez Vite. Les variables `VITE_` sont publiques : n'y mettez jamais de clé `service_role` ou secrète.
2. Dans **Authentication → Providers**, activez Email et, si souhaité, la confirmation par e-mail.
3. Dans **Authentication → URL Configuration**, définissez la Site URL et autorisez les URL de retour exactes : par exemple `http://localhost:5173/` en local et `https://votre-domaine.fr/` en production. Adaptez le port ou le chemin à votre déploiement. Configurez aussi les variables d'environnement sur l'hébergeur.
4. Pour Google, créez un client OAuth Web dans Google Cloud, ajoutez l'URL de rappel Supabase `https://<project-ref>.supabase.co/auth/v1/callback` dans ses URI de redirection, puis renseignez son identifiant et son secret dans le fournisseur Google de Supabase. Consultez le [guide Google](https://supabase.com/docs/guides/auth/social-login/auth-google).
5. Pour Apple, configurez Sign in with Apple dans Apple Developer, puis renseignez les paramètres du fournisseur Apple dans Supabase, conformément au [guide Apple](https://supabase.com/docs/guides/auth/social-login/auth-apple). Le flux OAuth Web nécessite notamment un compte Apple Developer et le renouvellement du secret Apple tous les six mois.

Les boutons Google et Apple nécessitent que chaque fournisseur soit configuré et activé ; sinon Supabase renvoie une erreur. Les comptes sont visibles dans **Authentication → Users**. Pour la production, configurez un SMTP personnalisé pour les e-mails d'authentification. Toute future table contenant des données utilisateur doit être protégée par des règles Row Level Security (RLS) appropriées.

## Informations légales avant publication

Les pages légales sont des brouillons incomplets, pas une garantie de conformité. Complétez et faites vérifier les mentions légales, CGU, CGV et la politique de confidentialité avant publication. Les informations de l'entreprise se modifient dans `src/data/index.js` ; les textes des pages se trouvent dans `src/LegalPage.jsx`.

À vérifier ou compléter notamment : identifiants et adresse du siège, ainsi que la mise en ligne effective chez OVH ; choix du médiateur de la consommation et ajout de ses coordonnées ; informations applicables au droit de rétractation ; identité du responsable du traitement, bases légales, durées de conservation, destinataires et transferts éventuels. Les modalités et la durée de conservation des numéros bloqués après non-retrait restent à définir. La durée après fermeture des comptes et les modalités effectives de suppression restent à définir. Les demandes de suppression sont adressées par e-mail ; elles nécessitent un traitement par l'entreprise. Recensez également les traceurs et les services tiers réellement utilisés, ainsi que les mesures de consentement éventuellement nécessaires. Vérifiez la carte, les prix TTC, la fiche allergènes et leur mise à disposition effective.

Les pages web ne remplacent pas les obligations liées au camion : vérifiez notamment, selon la situation, les autorisations d'emplacement, la carte d'activité ambulante, l'assurance, les formalités sanitaires, la formation et les règles d'hygiène, ainsi que l'information des clients sur les prix et les allergènes.

Références : [mentions obligatoires sur un site professionnel](https://entreprendre.service-public.gouv.fr/vosdroits/F37351), [ouvrir un food-truck](https://entreprendre.service-public.gouv.fr/vosdroits/F36831) et [médiation de la consommation](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/la-mediation-de-la-consommation-ce-que-vous-devez-savoir).
