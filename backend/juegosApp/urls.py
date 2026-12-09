from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

# Rutas de los ViewSet
router = DefaultRouter()
router.register('videojuegos', views.VideojuegoViewSet, basename='videojuego')
router.register('banner', views.BannerViewSet)

urlpatterns = [
    path('plataformas/', views.PlataformaList.as_view()),
    path('plataformas/<int:pk>/', views.PlataformaDetail.as_view()),
    path('tiendas/', views.TiendaList.as_view()),
    path('tiendas/<int:pk>/', views.TiendaDetail.as_view()),
    path('estadisticas/', views.estadisticas),
    path('', include(router.urls)),
]
