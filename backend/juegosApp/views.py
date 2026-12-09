from django.db.models import Q, Count
from rest_framework import generics, mixins, viewsets, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import Plataforma, Tienda, Videojuego, Banner
from .serializers import PlataformaSerializer, TiendaSerializer, VideojuegoSerializer, BannerSerializer


# Plataformas con Mixins
class PlataformaList(mixins.ListModelMixin, mixins.CreateModelMixin, generics.GenericAPIView):
    queryset = Plataforma.objects.all().order_by('nombre')
    serializer_class = PlataformaSerializer

    def get(self, request):
        return self.list(request)

    def post(self, request):
        return self.create(request)


class PlataformaDetail(mixins.RetrieveModelMixin, mixins.UpdateModelMixin,
                       mixins.DestroyModelMixin, generics.GenericAPIView):
    queryset = Plataforma.objects.all()
    serializer_class = PlataformaSerializer

    def get(self, request, pk):
        return self.retrieve(request, pk)

    def put(self, request, pk):
        return self.update(request, pk)

    def patch(self, request, pk):
        return self.partial_update(request, pk)

    def delete(self, request, pk):
        # No borra plataformas que tienen juegos
        plataforma = self.get_object()
        if plataforma.videojuegos.exists():
            return Response({'detail': 'No se puede eliminar: hay videojuegos en esta plataforma.'},
                            status=status.HTTP_400_BAD_REQUEST)
        return self.destroy(request, pk)


# Tiendas con Generics
class TiendaList(generics.ListCreateAPIView):
    queryset = Tienda.objects.all().order_by('nombre')
    serializer_class = TiendaSerializer


class TiendaDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Tienda.objects.all()
    serializer_class = TiendaSerializer


# Videojuegos con ViewSet (con buscador y filtros)
class VideojuegoViewSet(viewsets.ModelViewSet):
    serializer_class = VideojuegoSerializer

    def get_queryset(self):
        juegos = Videojuego.objects.prefetch_related('plataformas', 'tiendas').order_by('titulo')

        # Filtros que vienen en la URL
        buscar = self.request.query_params.get('buscar')
        genero = self.request.query_params.get('genero')
        disponibilidad = self.request.query_params.get('disponibilidad')
        plataforma = self.request.query_params.get('plataforma')
        tipo = self.request.query_params.get('tipo')

        if buscar:
            juegos = juegos.filter(Q(titulo__icontains=buscar) | Q(desarrolladora__icontains=buscar))
        if genero:
            juegos = juegos.filter(genero=genero)
        if disponibilidad:
            juegos = juegos.filter(disponibilidad=disponibilidad)
        if plataforma and plataforma.isdigit():
            juegos = juegos.filter(plataformas__id=plataforma)
        if tipo:
            juegos = juegos.filter(plataformas__tipo=tipo)

        return juegos.distinct()


# Banner con ViewSet
class BannerViewSet(viewsets.ModelViewSet):
    queryset = Banner.objects.select_related('videojuego').order_by('id')
    serializer_class = BannerSerializer


# Estadísticas con función
@api_view(['GET'])
@permission_classes([AllowAny])
def estadisticas(request):
    datos = {
        'total_juegos': Videojuego.objects.count(),
        'total_plataformas': Plataforma.objects.count(),
        'total_tiendas': Tienda.objects.count(),
        'por_disponibilidad': list(
            Videojuego.objects.values('disponibilidad').annotate(cantidad=Count('id'))
        ),
    }
    return Response(datos, status=status.HTTP_200_OK)
