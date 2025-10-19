# **Joboard : Projet Web**

## Description du projet

Job Board est un projet web visant à créer une plateforme de diffusion et de gestion d’annonces d’emploi.

Il comprend :
- Une base de données pour stocker les annonces, les entreprises, les utilisateurs et les candidatures.
- Une interface web (frontend) pour consulter les annonces et postuler en ligne.
- Une API (backend) permettant de gérer les données et d’appliquer aux offres d’emploi.
- Une interface d’administration pour les utilisateurs ayant le rôle admin.

## Technologies utilisées
- **Frontend** : Next.js (React)
- **Backend** : Django REST Framework
- **Base de données** : MySQL
- **Authentification** : Django Auth / JWT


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

## Etapes de réalisations

### Etape 1: Base de donnée 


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
`CREATE USER 'django'@'localhost' IDENTIFIED BY 'DjangoPass123!';`

- Créer une base de donnée se nommant questjob : 

`CREATE DATABASE questjob`

- Donner les droits à l'utilisateur django pour modifier cette base de donnée : 
```
GRANT ALL PRIVILEGES ON questjob.* TO 'django'@'localhost';
FLUSH PRIVILEGES;
```

4) Faire les migrations : `python manage.py migrate`

5) Lancer le serveur : `python manage.py runserver`



