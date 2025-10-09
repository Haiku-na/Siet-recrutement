from django.shortcuts import render

from .serializers import AnnonceSerializer,EntrepriseSerializer,UserSerializer,CandidatureSerializer
from .models import Annonce,Entreprise,Utilisateur, Candidature
from rest_framework import generics

class AnnonceListCreateView(generics.ListCreateAPIView):
    queryset = Annonce.objects.all()
    serializer_class = AnnonceSerializer

class EntrepriseListCreateView(generics.ListCreateAPIView):
    queryset = Entreprise.objects.all()
    serializer_class = EntrepriseSerializer

class UserListCreateView(generics.ListCreateAPIView):
    queryset = Utilisateur.objects.all()
    serializer_class = UserSerializer

class CandidatureListCreateView(generics.ListCreateAPIView):
    queryset = Candidature.objects.all()
    serializer_class = CandidatureSerializer
