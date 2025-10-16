from django.db import models
import uuid
from phonenumber_field.modelfields import PhoneNumberField
from django.utils import timezone



class Annonce(models.Model):
    id_annonce = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    id_entreprise = models.ForeignKey('Entreprise',on_delete=models.CASCADE, db_column='id_entreprise')
    id_recruteur = models.ForeignKey('Utilisateur',on_delete=models.CASCADE, db_column = 'id_user')
    cp_annonce = models.CharField(max_length=100)
    ville_annonce = models.CharField(max_length=100)
    type_contrat = models.CharField(max_length=100)
    salaire = models.CharField(max_length=200)
    avantage = models.CharField(max_length=1000)
    titre_poste = models.CharField(max_length=100)
    descrip_annonce = models.CharField(max_length=1000)
    date_publication = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'annonce'

    def __str__(self):
        return self.titre_poste


class Candidature(models.Model):
    id_candidature = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    id_annonce = models.ForeignKey('Annonce', on_delete=models.CASCADE, db_column='id_annonce')
    id_user = models.ForeignKey('Utilisateur',on_delete=models.CASCADE, db_column='id_user')
    date = models.DateTimeField(auto_now_add=True)
    message = models.CharField(max_length=1000, blank=True, null=True)
    nom_user = models.CharField(max_length=100)
    prenom_user = models.CharField(max_length=100)
    tel_user = PhoneNumberField(region='FR')
    email_user = models.CharField(max_length=100)
    statut = models.CharField(max_length=50, default= 'En attente')
    cv = models.FileField(upload_to='cv/', blank=True, null=True)

    class Meta:
        db_table = 'candidature'
    def __str__(self):
        return self.date.strftime("%Y-%m-%d %H:%M:%S")


class Entreprise(models.Model):
    id_entreprise = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    nom_entreprise = models.CharField(max_length=100)
    descrip_entreprise = models.CharField(max_length=1000)
    secteur_entreprise = models.CharField(max_length=1000)
    url_site_entreprise = models.CharField(max_length=1000)
    logo_entreprise = models.FileField(upload_to='logo_entreprise/', blank=True, null=True)

    class Meta:
        db_table = 'entreprise'
    def __str__(self):
        return self.nom_entreprise


class Utilisateur(models.Model):
    id_user = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    nom_user = models.CharField(max_length=100)
    prenom_user = models.CharField(max_length=100)
    mail_user = models.CharField(unique=True, max_length=100)
    tel_user = PhoneNumberField(region='FR')
    adresse_user = models.CharField(max_length=100)
    cp_user = models.CharField(max_length=10)
    pays_user = models.CharField(max_length=100)
    employeur_user = models.IntegerField(blank=True, null=True)
    mdp_user = models.CharField(max_length=100)
    cv = models.FileField(upload_to='cv/', blank=True, null=True)
    id_entreprise = models.ForeignKey(Entreprise, models.SET_NULL, db_column='id_entreprise', blank=True, null=True)
    admin_user = models.BooleanField(default=False)

    class Meta:
        db_table = 'utilisateur'

    def __str__(self):
        return self.prenom_user+" "+self.nom_user
