from .models import Annonce, Entreprise, Utilisateur, Candidature
from django.contrib.auth.hashers import make_password
from rest_framework import serializers

class AnnonceSerializer(serializers.ModelSerializer):
    class Meta: 
        model = Annonce
        fields = ["id_annonce","id_entreprise","id_recruteur","cp_annonce","ville_annonce","type_contrat","salaire","avantage","titre_poste","descrip_annonce","date_publication"]
        read_only_fields = ["id_annonce","date_publication"]

class EntrepriseSerializer(serializers.ModelSerializer):
    logo_entreprise = serializers.FileField(required=False, allow_null=True)
    class Meta : 
        model = Entreprise
        fields = ["id_entreprise","nom_entreprise","descrip_entreprise","secteur_entreprise","url_site_entreprise","logo_entreprise"]
        read_only_fields=["id_entreprise"]

class UserSerializer(serializers.ModelSerializer): 
    id_entreprise = serializers.PrimaryKeyRelatedField(
        queryset=Entreprise.objects.all(), 
        required=False, 
        allow_null=True)
    
    is_admin = serializers.BooleanField(source='admin_user', read_only=True)

    class Meta:
        model = Utilisateur
        fields = ["id_user","nom_user","prenom_user","mail_user","tel_user","adresse_user","cp_user","pays_user","employeur_user","mdp_user","cv","id_entreprise","is_admin"]
        read_only_fields=["id_user","is_admin"]
    
    def get_is_admin(self, obj):
        return obj.is_admin
    
    def create(self, validated_data):
        validated_data['mdp_user'] = make_password(validated_data['mdp_user'])
        return super().create(validated_data)

    def update(self, instance, validated_data):
        if 'mdp_user' in validated_data:
            validated_data['mdp_user'] = make_password(validated_data['mdp_user'])
        return super().update(instance, validated_data)

class CandidatureSerializer(serializers.ModelSerializer):
    id_user = serializers.PrimaryKeyRelatedField(queryset=Utilisateur.objects.all())
    id_annonce = serializers.PrimaryKeyRelatedField(queryset=Annonce.objects.all())
    cv = serializers.FileField(required=False, allow_null=True)
    class Meta : 
        model = Candidature
        fields=["id_candidature","id_annonce","id_user","date","message","nom_user","prenom_user","tel_user","email_user","statut","cv"]
        read_only_fields = ["id_candidature","date"]