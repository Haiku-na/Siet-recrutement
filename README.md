# **Joboard : Projet Web**

## Description du projet

Job Board est un projet web visant à créer une plateforme de diffusion et de gestion d’annonces d’emploi.

Il comprend :
- Une base de données pour stocker les annonces, les entreprises, les utilisateurs et les candidatures.
- Une interface web (frontend) pour consulter les annonces et postuler en ligne.
- Une API (backend) permettant de gérer les données et d’appliquer aux offres d’emploi.
- Une interface d’administration pour les utilisateurs ayant le rôle admin.

## Technologies Utilisée 

Pour la base de donnée, nous avons choisis d'utiliser MySQL. 

Dans frontend : 
créer un fichier : .env avec dedans : 

NEXT_PUBLIC_API_URL=http://localhost:8000/


dans backend : 

créer environement virtuel : 


python3 -m venv env

 l'activée, ensuite télécharger tous les requierements et pymsql 

source env/bin/activate

installer les dépendances: 
pip install -r requirements.txt
pip install pymysql

python3 manage.py migrate

python manage.py runserver


dans frontend 
faire un npm install 

pour lancer le backend : 


pour lancer le front 

npm run dev


