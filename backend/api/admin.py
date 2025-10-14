from django.contrib import admin
from .models import Annonce, Candidature, Entreprise, Utilisateur

admin.site.register(Annonce)
admin.site.register(Candidature)
admin.site.register(Entreprise)
admin.site.register(Utilisateur)