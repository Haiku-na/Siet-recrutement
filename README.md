# **Joboard : Projet Web**

## Description du projet

Job Board est un projet web visant à créer une plateforme de diffusion et de gestion d’annonces d’emploi.

Il comprend :
- Une base de données pour stocker les annonces, les entreprises, les utilisateurs et les candidatures.
- Une interface web (frontend) pour consulter les annonces et postuler en ligne.
- Une API (backend) permettant de gérer les données et d’appliquer aux offres d’emploi.
- Une interface d’administration pour les utilisateurs ayant le rôle admin.

---

## Technologies utilisées
- **Frontend** : Next.js (React)
- **Backend** : Django REST Framework
- **Base de données** : MySQL
- **Authentification** : Django Auth / JWT

---

## Structure du projet
```
T-WEB-501-PAR_11/
│
├── backend/
│   ├── api/
│   ├── backend/
│   ├── env/
│   ├── media/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── app/
│   ├── public/
│   ├── .env
│   ├── package.json
│   ├── next.config.ts
│   └── ...                  
│
└── README.md                
```

---

## Etapes de réalisations

### Etape 1 : Base de donnée 

La première étape du projet consistait à concevoir la base de données permettant de gérer toutes les entités du Job Board :

- les utilisateurs (candidats, recruteurs, administrateurs),
- les entreprises,
- les annonces d’emploi,
- et les candidatures.

Cette base a d’abord été pensée en SQL, puis implémentée sous forme de modèles Django dans l’application backend.

#### Modèles créés :


- Utilisateur : 
Représente les comptes utilisateurs de la plateforme (candidats, recruteurs ou administrateurs).

| Champ | Type |
|------------|------------|
| id_user | UUID (clé primaire) |
| nom_user | CharField(100) |
| prenom_user | CharField(100) |
| mail_user | CharField(100, unique) |
| tel_user | PhoneNumberField |
| adresse_user | CharField(100) |
| cp_user | CharField(10) |
| pays_user | CharField(100) |
| employeur_user | IntegerField |
| mdp_user | CharField(100) |
| cv | FileField |
| id_entreprise | clé etrangère -> Entreprise |
| admin_user | BooleanField |

- Entreprise :
Contient les informations relatives aux entreprises proposant des offres.

| Champ | Type |
|------------|------------|
| id_entreprise | UUID (clé primaire) |
| nom_entreprise | CharField(100) |
| descrip_entreprise | CharField(1000) |
| secteur_entreprise | CharField(1000) |
| url_site_entreprise | CharField(1000) |
| logo_entreprise | FileField |

- Annonce :
Représente les offres d’emploi publiées sur la plateforme.

| Champ | Type |
|------------|------------|
| id_annonce | UUID (clé primaire) |
| id_entreprise | clé etrangère -> Entreprise |
| id_recruteur | clé etrangère -> Utilisateur |
| cp_annonce | CharField(100) |
| ville_annonce | CharField(100) |
| type_contract | CharField(100) |
| salaire | CharField(200) |
| avantage | CharField(100) |
| descrip_annonce | CharField(1000) |
| date_publication | DateTime |


- Candidature :
Stocke les candidatures envoyées par les utilisateurs à une annonce.

| Champ | Type |
|------------|------------|
| id_candidature | UUID (clé primaire) |
| id_annonce | clé etrangère -> Annonce |
| id_user | clé etrangère -> Utilisateur |
| date | DateTime |
| message | CharField(1000) |
| nom_user | CharField(100) |
| prenom_user | CharField(100) |
| tel_user | PhoneNumberField |
| email_user | CharField(100) |
| statut | CharField(50) |
| cv | FileField |

#### Relations entre les tables
- Une entreprise peut être liée à plusieurs annonces.
- Un recruteur (utilisateur lié à une entreprise) peut publier plusieurs annonces.
- Un candidat peut postuler à plusieurs annonces.
- Une annonce peut recevoir plusieurs candidatures.

#### Serialisation des données 
Un fichier serializers.py a été ajouté dans l’application Django pour formater les données des modèles en JSON, afin qu’elles puissent être facilement utilisées par le frontend via l'api rest.

#### Mise en place des urls
Pour permettre la communication entre le frontend et le backend, nous avons configuré les routes de l’api.

Dans le dossier de l’application api/, un fichier urls.py a été créé afin de regrouper toutes les routes vers les différents CRUD des modèles :
(Utilisateur, Entreprise, Annonce, et Candidature).
Ensuite, dans le fichier urls.py principal du projet Django (à la racine du backend), nous avons ajouté la route vers notre api. 

#### Migration de la base de données

Enfin, après la configuration des modèles et des routes, nous avons exécuté les commandes suivantes pour créer les tables dans la base de données MySQL :
```
python manage.py makemigrations
python manage.py migrate
```
Ces commandes ont permis de générer et d’appliquer les migrations, créant automatiquement les 4 tables liées entre elles. 

### Etape 2 et 3
- Un fichier `annonce/page.tsx` qui affiche les annonces du jobboard
- Faire appel à une API backend pour récupérer dynamiquement les annonces.
- Affichage de chaque annonce dans une carte avec :
    Titre, date de publication, entreprise, lieu
- Une notification "Déjà postulé" si l'utilisateur a déjà candidaté.
- Un bouton "Voir plus" qui ouvre une fenêtre sur la même page avec plus de détails (titre, lieu, contrat, salaire, avantages, description).

- L’affichage est conditionnel :
  - Un clic sur "Voir plus" ouvre l’annonce sélectionnée.
  - Un second clic ou un clic sur une autre carte la referme.

--- 
- `api.ts` : Gestion des appels API (non inclus ici).
- `components/loader.tsx` : Composant de chargement.
- `types.ts` : Types TypeScript des entités (Annonce, Entreprise, Utilisateur, Candidature).

---

Afin d'afficher la page annonces, il faut :
- Démarrer le backend si nécessaire.
- Lancer le frontend :
   npm install
   npm run dev

### Etape 4 :  

Une structure d’API REST a été mise en place dans le backend Django.

Chaque modèle de la base de données (Utilisateur, Entreprise, Annonce, Candidature) possède un ViewSet correspondant permettant les opérations CRUD.

Les routes sont centralisées dans le fichier `api/urls.py`, puis intégrées dans le routeur principal via urls.py du projet Django.

Sur la page des annonces `app/page.tsx`, le bouton "Voir plus" déclenche l’affichage des informations complètes de l’annonce, via un appel vers l’API.

L'appel est réalisé dynamiquement en front grâce à Axios.
Les champs affichés sont cohérents avec les colonnes de la base de donnée

### Étape 5 :

Une API REST a été utilisée pour gérer les candidatures. Chaque utilisateur connecté peut postuler à une annonce via la page `/annonces/[id_annonce]`. 

Le formulaire est pré-rempli avec les informations de l’utilisateur et permet d’ajouter un message et un CV. L’envoi déclenche une requête POST vers candidature/ pour créer l’enregistrement dans la base avec le statut "En attente". 

Si l’utilisateur a déjà postulé, un message l’informe. Les utilisateurs non-connectés sont redirigés vers `/connexion`. 

Les champs affichés sont cohérents avec les colonnes de la table Candidature et la communication avec l’API se fait via Axios depuis le frontend Next.js.

### Etape 6 :  

 - Une page dédiée `/compte` permet à l'utilisateur de :
 - Modifier ses données personnelles (nom, prénom, email, téléphone, etc.).
 - Changer son mot de passe s’il le souhaite.
 - Mettre à jour les informations côté API via une requête `PUT`.
 - Les modifications sont sauvegardées dans l’API puis mises à jour dans `localStorage`.
 
- Un système d’inscription (`register/page.tsx`) et de connexion (`connexion/page.tsx`) a été implémenté.
- Lors de la connexion :
  - Les identifiants sont envoyés via `fetch` à l’API Django (`/api/connexion/`).
  - Si la connexion est valide, les données utilisateur sont stockées dans le `localStorage`.
  - Le contexte React `UserContext` permet de gérer l’état global de l'utilisateur connecté.
  - Une redirection automatique est effectuée selon le rôle :
    - `admin` → `/admin`
    - `recruteur` → `/mes_quetes`
    - `candidat` → `/annonces`

- Si un utilisateur est déjà connecté, les pages de connexion et d’inscription le détectent et le redirigent automatiquement vers la page d’accueil.

---

Lorsqu’un utilisateur est connecté et souhaite postuler à une annonce, ses données personnelles sont automatiquement récupérées via le contexte utilisateur (`useUser`) ou via `localStorage`.

### Étape 7 :

Une page d’administration permet de gérer toutes les tables de la base (Utilisateur, Annonce, Entreprise, Candidature). 

Les données sont récupérées via l’API REST et affichées dans des tableaux paginés. Chaque enregistrement peut être créé, modifié ou supprimé via des requêtes POST, PUT et DELETE vers les routes correspondantes. L’accès est limité aux utilisateurs avec le rôle administrateur ; les autres sont redirigés vers la page principale. 

Les champs affichés et modifiables sont cohérents avec les modèles de la base et toutes les modifications sont synchronisées dynamiquement via Axios depuis le frontend.

### Etape 8 :

Le Job Board a été enrichi avec des fonctionnalités avancées et un style visuel inspiré de l’univers médiéval/fantasy.

Chaque utilisateur peut consulter ses candidatures envoyées via une page dédiée, tandis que les recruteurs peuvent suivre les candidatures reçues pour leurs annonces.

Une page mes annonces permet au recruteur de lister toutes les annonces qui à créées, avec la possibilité de les modifier ou supprimer.

La page d'entreprise affiche toutes les informations de l'entreprise et liste toutes les annonces qui y sont associées.

Toutes les actions sont synchronisées avec la base de données via l’API REST, utilisant les requêtes GET, POST, PUT et DELETE. L’interface a été stylisée pour être agréable et intuitive, en accord avec l’inspiration médiévale/fantasy.

## Mise en place de l'application

### Frontend 

1) Créer un fichier .env à la racine du frontend

y insérer : 

```
NEXT_PUBLIC_API_URL=http://localhost:8000/
```

2) Dans le terminal exécuter : `npm install`

3) Lancer le frontend : `npm run dev`

#### Backend 

1) Créer environement virtuel à la racine du backend: `python -m venv env`

2) L'activer : 

- Sur WSL : `source env/bin/activate`.
- Sur Windows : `env/Scripts/activate`.

3) Télécharger les dépendances : `pip install -r requirements.txt`

4) Configurer la base de donnée :

- Créer un utilisateur Django
```
CREATE USER 'django'@'localhost' IDENTIFIED BY 'DjangoPass123!';
```

- Créer une base de donnée se nommant questjob : 

```
CREATE DATABASE questjob
```

- Donner les droits à l'utilisateur django pour modifier cette base de donnée : 
```
GRANT ALL PRIVILEGES ON questjob.* TO 'django'@'localhost';
FLUSH PRIVILEGES;
```

5) Faire les migrations : `python manage.py migrate`

6) Lancer le serveur : `python manage.py runserver`



