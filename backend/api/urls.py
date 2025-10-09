from django.contrib import admin
from django.urls import path
from . import views
urlpatterns = [
    path('annonce/', views.AnnonceListCreateView.as_view()),
    path('entreprise/',views.EntrepriseListCreateView.as_view()),
    path('utilisateur/',views.UserListCreateView.as_view()),
    path('candidature/',views.CandidatureListCreateView.as_view())
]
