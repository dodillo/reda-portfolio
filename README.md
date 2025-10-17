# Portfolio – Reda El Maaroufi

Un site portfolio immersif, pensé pour mettre en avant l'expertise finance, comptabilité et data de Reda El Maaroufi. Animations fluides, storytelling clair et formulaire de contact prêt à être branché sur Supabase.

## Aperçu rapide
- Hero cinématique avec canvas animé et compteur de réalisations.
- Sections dynamiques générées en JavaScript à partir de données structurées (`scripts/data.js`).
- Timeline interactive pour les expériences, cards modulaires pour les formations et activités.
- Scroll fluide (Lenis), animations contrôlées (GSAP + ScrollTrigger) et fallback accessible sans JS riche.
- Formulaire de contact prêt pour Supabase avec gestion des statuts et retours utilisateur.

## Lancer le projet
1. Ouvrez simplement `index.html` dans votre navigateur préféré **ou** servez le dossier via un petit serveur local (ex. `python -m http.server 8080`).
2. Aucun build requis : tout est en HTML/CSS/JS vanilla avec ressources CDN.

## Activer Supabase pour le formulaire
1. Créez un projet Supabase et une table `contact_requests` avec, a minima, les colonnes :
   - `full_name` (text)
   - `email` (text)
   - `organization` (text, optionnel)
   - `project_type` (text)
   - `message` (text)
   - `wants_dashboard` (boolean)
   - `wants_automation` (boolean)
   - `submitted_at` (timestamp)
2. Dans `index.html`, remplissez les variables globales juste avant `scripts/main.js` :
   ```html
   <script>
     window.SUPABASE_URL = "https://votre-projet.supabase.co";
     window.SUPABASE_ANON_KEY = "votre_clef_anon";
   </script>
   ```
3. Rechargez la page. Le statut du formulaire affichera que Supabase est connecté et les messages seront insérés automatiquement.

> 💡 Pas encore prêt à exposer vos clés ? Laissez les champs vides : les soumissions afficheront un message informatif et seront loguées dans la console.

## Personnalisation
- Ajustez les contenus (expériences, expertises, etc.) dans `scripts/data.js`.
- Jouez avec la palette et les styles dans `styles/main.css`.
- Le fond animé du hero est géré par `scripts/bg.js` si vous souhaitez modifier l'ambiance lumineuse.

## Accessibilité & performances
- Mode réduit : si l’utilisateur a activé “réduire les animations”, les effets sont automatiquement désactivés.
- Navigation clavier et contrastes testés pour rester confortables dans un environnement sombre.

Bonne présentation de votre parcours ! 🎯
