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

On commencer par créer la base de donnée en sql, pour cela on à creér 4 table : 
- Utilisateur

| Champs | Type |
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

- Entreprise

| Champs | Type |
|------------|------------|
| id_entreprise | UUID (clé primaire) |
| nom_entreprise | CharField(100) |
| descrip_entreprise | CharField(1000) |
| secteur_entreprise | CharField(1000) |
| url_site_entreprise | CharField(1000) |
| logo_entreprise | FileField |

- Annonce 

| Champs | Type |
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


- Candidature

| Champs | Type |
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



