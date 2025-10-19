from .models import Annonce, Entreprise, Utilisateur, Candidature
from django.contrib.auth.hashers import make_password
from rest_framework import serializers
from phonenumber_field.serializerfields import PhoneNumberField
from phonenumber_field.phonenumber import to_python
from phonenumber_field.phonenumber import PhoneNumber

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
    tel_user = PhoneNumberField(region='FR', allow_blank=True)

    class Meta:
        model = Utilisateur
        fields = ["id_user","nom_user","prenom_user","mail_user","tel_user","adresse_user","cp_user","pays_user","employeur_user","mdp_user","cv","id_entreprise","is_admin"]
        read_only_fields=["id_user","is_admin"]

    def validate_tel_user(self, value):
        if not value:
            return None

        if isinstance(value, PhoneNumber):
            if not value.is_valid():
                raise serializers.ValidationError("Numéro de téléphone invalide.")
            return value.as_e164

        value = value.strip().replace(" ", "")
        if value.startswith("0"):
            value = "+33" + value[1:]
        elif not value.startswith("+"):
            raise serializers.ValidationError(
                "Format de numéro non reconnu (ex: 06..., 07..., +336...)"
            )

        phone_obj = to_python(value, region='FR')
        if not phone_obj or not phone_obj.is_valid():
            raise serializers.ValidationError("Numéro de téléphone invalide.")

        return phone_obj.as_e164
    
    def get_is_admin(self, obj):
        return obj.is_admin
    
    def create(self, validated_data):
        validated_data['mdp_user'] = make_password(validated_data['mdp_user'])
        return super().create(validated_data)

    def update(self, instance, validated_data):
        if 'mdp_user' in validated_data:
            if validated_data['mdp_user'].strip() != "":
                validated_data['mdp_user'] = make_password(validated_data['mdp_user'])
            else:
                validated_data.pop('mdp_user')
        return super().update(instance, validated_data)

class CandidatureSerializer(serializers.ModelSerializer):
    id_user = serializers.PrimaryKeyRelatedField(queryset=Utilisateur.objects.all())
    id_annonce = serializers.PrimaryKeyRelatedField(queryset=Annonce.objects.all())
    cv = serializers.FileField(required=False, allow_null=True)
    
    class Meta : 
        model = Candidature
        fields=["id_candidature","id_annonce","id_user","date","message","nom_user","prenom_user","tel_user","email_user","statut","cv"]
        read_only_fields = ["id_candidature","date"]