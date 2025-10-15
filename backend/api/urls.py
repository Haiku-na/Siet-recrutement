from django.contrib import admin
from django.urls import path
from . import views
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('connexion/', views.ConnexionView.as_view(), name='api_connexion'),
    path('admin/', admin.site.urls),
    
    path('annonce/', views.AnnonceListCreateView.as_view()),
    path('annonce/<uuid:id_annonce>/',views.AnnonceRetreiveUpdateDestroyView.as_view()),

    path('entreprise/',views.EntrepriseListCreateView.as_view()),
    path('entreprise/<uuid:id_entreprise>/',views.EntrepriseRetrieveUpdateDestroyView.as_view()),

    path('utilisateur/',views.UserListCreateView.as_view()),
    path('utilisateur/<uuid:id_user>/',views.UserRetrieveUpdateDestroyView.as_view()),

    path('candidature/',views.CandidatureListCreateView.as_view()),
    path('candidature/<uuid:id_candidature>/',views.CandidatureRetrieveUpdateDestroyView.as_view())
]+ static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
