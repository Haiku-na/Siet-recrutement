from django.shortcuts import render

from .serializers import AnnonceSerializer,EntrepriseSerializer,UserSerializer,CandidatureSerializer
from .models import Annonce,Entreprise,Utilisateur, Candidature
from rest_framework import generics

class AnnonceListCreateView(generics.ListCreateAPIView):
    queryset = Annonce.objects.all()
    serializer_class = AnnonceSerializer