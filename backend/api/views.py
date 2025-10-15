from django.shortcuts import render
import traceback
from .serializers import AnnonceSerializer,EntrepriseSerializer,UserSerializer,CandidatureSerializer
from .models import Annonce,Entreprise,Utilisateur, Candidature
from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response 
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth.hashers import check_password


class ConnexionView(APIView):
    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')

        if not email or not password:
            return Response(
                {'message': 'Email et mot de passe requis.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            utilisateur = Utilisateur.objects.get(mail_user=email)
        except Utilisateur.DoesNotExist:
            return Response(
                {'message': 'Email ou mot de passe incorrect.'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        if check_password(password, utilisateur.mdp_user):
            serializer = UserSerializer(utilisateur)

            return Response({
                'message': 'Connexion réussie ! Bienvenue dans la guilde.',
                'user': serializer.data 
            }, status=status.HTTP_200_OK)
        else:

            return Response(
                {'message': 'Email ou mot de passe incorrect.'},
                status=status.HTTP_401_UNAUTHORIZED)
        

class AnnonceListCreateView(generics.ListCreateAPIView):
    queryset = Annonce.objects.all()
    serializer_class = AnnonceSerializer

class AnnonceRetreiveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Annonce.objects.all()
    serializer_class = AnnonceSerializer
    lookup_field = "id_annonce"


class EntrepriseListCreateView(generics.ListCreateAPIView):
    queryset = Entreprise.objects.all()
    serializer_class = EntrepriseSerializer

class EntrepriseRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Entreprise.objects.all()
    serializer_class = EntrepriseSerializer
    lookup_field = "id_entreprise"

class UserListCreateView(generics.ListCreateAPIView):
    queryset = Utilisateur.objects.all()
    serializer_class = UserSerializer

class UserRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Utilisateur.objects.all()
    serializer_class = UserSerializer
    lookup_field = "id_user"

class CandidatureListCreateView(generics.ListCreateAPIView):
    queryset = Candidature.objects.all()
    serializer_class = CandidatureSerializer

class CandidatureRetrieveUpdateDestroyView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Candidature.objects.all()
    serializer_class = CandidatureSerializer
    lookup_field = "id_candidature"