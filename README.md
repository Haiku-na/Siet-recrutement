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
- Faire ppel à une API backend pour récupérer dynamiquement les annonces.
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
### Etape 5 : 

### Étape 5 : Postuler à une annonce

Cette étape permet aux utilisateurs de **soumettre leur candidature** directement depuis la page des annonces.

#### Fonctionnalités principales
- Ajout d’un **bouton "Postuler"** sur chaque annonce pour les utilisateurs non-employeurs.  
- Vérification si l’utilisateur a déjà postulé à l’annonce :  
  - Si oui, le bouton affiche une notification "Vous avez déjà postulé".  
  - Sinon, le bouton redirige vers le formulaire de candidature.  

#### Page de candidature
La page `/annonces/[id_annonce]` permet à l’utilisateur de remplir et envoyer sa candidature :  
- Les champs du formulaire sont pré-remplis avec les informations de l’utilisateur connecté (nom, prénom, email, téléphone, CV) si l’utilisateur est authentifié.  
- L’utilisateur peut ajouter un message personnalisé pour l’annonce.  
- Possibilité d’uploader ou remplacer le CV.  

#### Gestion de l’envoi
- Lors de la soumission du formulaire, les données sont envoyées au backend via une requête POST sur la route `candidature/`.  
- Le backend enregistre la candidature dans la base de données avec le statut "En attente".  
- Une notification est affichée pour confirmer l’envoi : `"Candidature envoyée !"`.  
- Si un utilisateur non connecté tente d’accéder à la page, il est redirigé vers `/connexion` avec un message d’erreur.
- Les utilisateurs employeurs ne peuvent pas postuler et voient un message expliquant la restriction.

#### Intégration technique
- **Frontend** : Next.js + React, gestion du formulaire avec `useState` et `FormData` pour l’upload du CV.  
- **Backend** : Django REST Framework, route `POST /candidature/` pour créer la candidature.  
- Les candidatures sont liées à l’annonce et à l’utilisateur grâce aux clés étrangères `id_annonce` et `id_user`.

### Etape 6 :  
### Etape 7 : 
### Étape 7 : Interface d'administration

Cette étape a permis de créer une **page d'administration** accessible uniquement aux utilisateurs ayant le rôle administrateur. Elle permet de gérer toutes les données de la plateforme : utilisateurs, annonces, entreprises et candidatures.

#### Fonctionnalités principales
- **Liste complète des enregistrements** pour chaque table (`utilisateur`, `annonce`, `entreprise`, `candidature`).  
- **Pagination** : affichage limité à 5 éléments par page avec navigation précédente/suivante.  
- **Création, modification et suppression** d’enregistrements directement depuis l’interface.  
  - Les champs des utilisateurs, annonces, entreprises et candidatures peuvent être édités inline.  
  - La suppression d’un enregistrement demande une confirmation pour éviter les erreurs.  
- **Gestion des mots de passe utilisateurs** : possibilité de laisser vide pour ne pas modifier le mot de passe.  
- Les formulaires utilisent des **champs pré-remplis** pour faciliter la modification.  
- Les utilisateurs non-admin sont **redirigés vers la page principale** avec un message d’erreur s’ils tentent d’accéder à cette page.  
- L’interface est responsive et utilise des couleurs distinctes pour chaque table afin d’améliorer la lisibilité.  

#### Intégration technique
- **Frontend** : Next.js + React  
  - Gestion des états avec `useState` pour le formulaire et `useEffect` pour charger les données.  
  - Utilisation de `FormData` pour gérer les modifications et envois vers l’API.  
- **Backend** : Django REST Framework  
  - Routes CRUD pour chaque modèle (`utilisateur/`, `annonce/`, `entreprise/`, `candidature/`)  
  - Sécurisation de l’accès à l’API via les droits administrateurs.  
- Les actions **Créer, Modifier, Supprimer** déclenchent des requêtes `POST`, `PUT` et `DELETE` vers l’API.  

### Etape 8 :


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

4) Faire les migrations : `python manage.py migrate`

5) Lancer le serveur : `python manage.py runserver`



