# Mes heures — appli de saisie des heures (Sinthylène)

Webapp installable (PWA) : chaque salarié saisit ses heures du jour sur son téléphone, revoit ses mois passés et envoie sa feuille du mois par email. **Aucun serveur, aucune base de données** : les heures restent dans le téléphone.

## Contenu

| Fichier | Rôle |
|---|---|
| `.nojekyll` | Fichier vide : GitHub publie les fichiers tels quels |
| `index.html` | L'appli complète (saisie, mois, réglages, espace responsable) |
| `manifest.webmanifest` | Nom, icône, couleur : permet « Ajouter à l'écran d'accueil » |
| `sw.js` | Fait fonctionner l'appli sans réseau |
| `.github/workflows/publier.yml` | Publication automatique et numéro de version (GitHub Actions) |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Icônes |

## Mise en ligne (une seule fois, ~15 min)

L'appli doit être servie en **HTTPS** (obligatoire pour l'installation et le mode hors ligne). Hébergement statique gratuit, au choix :

1. **GitHub Pages** : nouveau dépôt (ex. `mes-heures`), déposer les fichiers à la racine, Settings → Pages → Branch `main` / root. Adresse obtenue : `https://<compte>.github.io/mes-heures/`.
   ⚠ Avec un compte GitHub gratuit, le dépôt doit être public pour activer Pages. Les fichiers ne contiennent aucune donnée personnelle : la démo utilise un salarié fictif, et les prénoms et horaires que vous saisissez dans l'espace responsable restent dans votre navigateur. Ne déposez jamais de feuille d'heures ni de CSV reçu dans le dépôt.
2. **Netlify Drop** (app.netlify.com/drop) : glisser le dossier, adresse immédiate.
3. Un sous-domaine du site Sinthylène (ex. `heures.sinthylene.fr`).

**Mise à jour automatique (recommandé)** : le fichier `.github/workflows/publier.yml` publie le site à chaque dépôt et donne lui-même un numéro de version unique à `index.html` et `sw.js`. Mise en place une seule fois : créer ce fichier dans le dépôt (Add file → Create new file, nom `.github/workflows/publier.yml`, coller le contenu), puis Settings → Pages → Source : **GitHub Actions**. Ensuite, une mise à jour = déposer le nouvel `index.html` (Add file → Upload files → Commit) : le site est republié en 1 à 2 minutes (onglet Actions, coche verte). La version publiée s'affiche dans l'appli : Réglages → Autres. Ne plus modifier `sw.js` à la main.

Les téléphones prennent la nouvelle version à la prochaine ouverture avec réseau (fermer complètement l'appli puis la rouvrir). Les heures saisies sont conservées tant que l'adresse du site ne change pas.

## Déploiement auprès des salariés

1. Ouvrir `https://…/index.html#admin` sur votre ordinateur → **Espace responsable**. Toujours utiliser le même navigateur : la liste des salariés y est stockée.
2. Renseigner l'adresse de réception, puis l'horaire prévu de chacun (lun → dim, ex. `9h45`, `0` si non travaillé).
3. **Copier le lien** (ou **SMS**) de chaque salarié et le lui envoyer.
4. Le salarié ouvre le lien → son téléphone est configuré → il installe l'appli :
   - **Android (Chrome)** : menu ⋮ → « Installer l'application ».
   - **iPhone (Safari)** : Partager → « Sur l'écran d'accueil ». Sur iPhone, l'appli installée a un stockage séparé de Safari : à la première ouverture, coller le lien dans « J'ai reçu un lien ».
5. **Changement d'horaire** (contrainte de production, avenant) : dans l'espace responsable, modifier l'horaire du salarié, mettre en **date d'effet** le premier jour concerné (de préférence un lundi), copier et renvoyer son lien. Le salarié l'ouvre (Android) ou, sur iPhone, le colle dans Réglages → « Mettre à jour mon horaire ». Le prénom doit être identique à celui du téléphone. Les heures déjà saisies sont conservées et les jours antérieurs gardent l'ancien horaire.
6. **Retrouver la liste des salariés sur un autre appareil** (ex. saisie sur le téléphone, gestion sur l'ordinateur) : dans l'espace responsable de l'appareil qui a la liste, « Envoyer la liste par email » ou « Copier le lien de la liste ». Sur l'autre appareil, ouvrir ce lien dans le navigateur, ou le coller dans « Coller un lien de liste reçu » → « Importer la liste ». Sur un poste sans salarié configuré, l'appli s'ouvre ensuite directement sur l'espace responsable.
7. **Téléphone repris par un autre salarié ou utilisé pour des essais** : envoyer la feuille du mois si besoin, puis Réglages → « Réinitialiser l'appli », puis ouvrir le lien du nouveau salarié.

## Règles de calcul

- Le salarié saisit les **heures réellement travaillées** (pré-remplies avec l'horaire prévu) ou une absence : Congé payé, Maladie, Absence non payée, Férié, Autre.
- HS+ / HS− = écart avec l'horaire prévu du jour. Une absence non payée compte l'horaire prévu en HS−.
- **Mois du salarié = mois calendaire** : la feuille de novembre couvre du 1er au 30 novembre (jours, heures, absences). La vue « Mon mois » se termine par un bloc **Total du mois** : heures travaillées, HS+, HS−, solde, heures sup de la paie du mois, absences.
- **Heures supplémentaires = semaine complète** (lundi → dimanche), rattachée à la paie du mois de son dimanche, comme le demande le comptable : la semaine à cheval sur la fin du mois est comptée sur la paie suivante. Ventilation au-delà de 35 h : tranche 35→39 h et au-delà de 39 h. Seules les heures travaillées comptent (congés, absences, fériés = 0 h).
- Pour que chaque feuille se suffise à elle-même, la 1re semaine reprend les jours de fin du mois précédent en lignes « Rappel » (ex. feuille de novembre : 26 → 31 octobre), utilisées seulement pour le calcul des heures sup.

## Saisie en avance et régularisations

- Une journée saisie **avant sa date** (ex. vendredi et lundi saisis le jeudi pour boucler le mois) est enregistrée **en provisoire** : cadre en pointillés, mention « provisoire ».
- Le jour venu, l'appli demande de la **confirmer** (un appui) ou de la corriger. La valeur saisie en avance reste en mémoire.
- À chaque envoi, l'appli retient ce qui a été transmis pour chaque journée. Si une journée d'une feuille déjà envoyée change ensuite (provisoire corrigé, oubli complété, erreur), elle apparaît dans **Régularisations** et part automatiquement avec la feuille suivante : date, mois d'origine, valeur envoyée, valeur réelle, écart.
- Dans le CSV : colonne `Statut` (Confirmé, Provisoire, À venir, Non saisi, Rappel, Régularisation), colonne `Paie HS` (mois de paie où la semaine compte) et, pour les régularisations, `Travaillé transmis` / `Type transmis`.
- Dans l'espace responsable, les régularisations reçues sont listées à part, avec un bouton de copie pour Excel.

## Envoi de la feuille du mois

Bouton **Envoyer ma feuille** dans « Mon mois » :
- Sur la plupart des téléphones : partage natif → choisir Mail/Outlook/Gmail → le fichier `Heures_2026-11_Prenom.csv` est joint et le récapitulatif écrit dans le message.
- Sinon : email pré-rempli (destinataire, objet, récapitulatif + bloc `#DONNEES`) et bouton pour télécharger le CSV.

## Regroupement des feuilles reçues

Espace responsable → **Regrouper les feuilles reçues** : sélectionner les CSV reçus (ou coller le texte des emails). L'appli affiche par salarié : jours saisis / non saisis / provisoires, heures travaillées, HS+, HS−, heures sup 35→39 et >39 de la paie du mois, jours de CP, maladie, absence ; puis les régularisations reçues. Boutons pour copier la synthèse, le détail ou les régularisations et les coller dans Excel.

Format CSV (séparateur `;`, décimale `,`, UTF-8) :
`Salarié;Mois;Semaine;Date;Jour;Type;Prévu;Travaillé;H+;H−;Observation;Statut;Travaillé transmis;Type transmis;Paie HS`

## Limites à connaître

- Données uniquement sur le téléphone : téléphone perdu, appli réinitialisée ou icône supprimée sur iPhone = heures non envoyées perdues. La feuille envoyée chaque mois sert de copie ; Réglages → Sauvegarde permet aussi d'exporter / restaurer.
- Pas de rappel automatique quotidien (impossible de façon fiable sans serveur, surtout sur iPhone).
- Pas de validation par le responsable dans l'appli : le contrôle se fait à réception, comme aujourd'hui.
