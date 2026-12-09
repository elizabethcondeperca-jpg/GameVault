from rest_framework import serializers
from .models import Plataforma, Tienda, Videojuego, Banner


class PlataformaSerializer(serializers.ModelSerializer):
    # Texto del tipo
    tipo_texto = serializers.CharField(source='get_tipo_display', read_only=True)

    class Meta:
        model = Plataforma
        fields = ['id', 'nombre', 'tipo', 'tipo_texto', 'fabricante']


class TiendaSerializer(serializers.ModelSerializer):
    modelo_texto = serializers.CharField(source='get_modelo_acceso_display', read_only=True)

    class Meta:
        model = Tienda
        fields = ['id', 'nombre', 'modelo_acceso', 'modelo_texto', 'sitio_web']


class VideojuegoSerializer(serializers.ModelSerializer):
    # Datos completos de plataformas y tiendas
    plataformas_info = PlataformaSerializer(source='plataformas', many=True, read_only=True)
    tiendas_info = TiendaSerializer(source='tiendas', many=True, read_only=True)
    genero_texto = serializers.CharField(source='get_genero_display', read_only=True)
    disponibilidad_texto = serializers.CharField(source='get_disponibilidad_display', read_only=True)

    class Meta:
        model = Videojuego
        # Campos que entrega la API
        fields = ['id', 'titulo', 'descripcion', 'desarrolladora', 'genero', 'genero_texto',
                  'anio_lanzamiento', 'precio', 'disponibilidad', 'disponibilidad_texto',
                  'imagen', 'plataformas', 'plataformas_info', 'tiendas', 'tiendas_info']

    # Valida un campo
    def validate_descripcion(self, valor):
        if len(valor.strip()) < 20:
            raise serializers.ValidationError('La descripción debe tener al menos 20 caracteres.')
        return valor

    # Valida la disponibilidad según las plataformas
    def validate(self, data):
        # Si no viene el dato, usa el guardado
        disponibilidad = data.get('disponibilidad', self.instance.disponibilidad if self.instance else None)
        if 'plataformas' in data:
            plataformas = data['plataformas']
        elif self.instance:
            plataformas = list(self.instance.plataformas.all())
        else:
            plataformas = []

        if disponibilidad == 'exclusivo_total' and len(plataformas) != 1:
            raise serializers.ValidationError('Un exclusivo total debe estar en UNA sola plataforma.')

        if disponibilidad == 'multiplataforma' and len(plataformas) < 2:
            raise serializers.ValidationError('Un juego multiplataforma necesita al menos 2 plataformas.')

        if disponibilidad == 'exclusivo_consola':
            # Consolas de una sola marca (más PC)
            fabricantes = {p.fabricante for p in plataformas if p.tipo != 'pc'}
            if len(fabricantes) != 1:
                raise serializers.ValidationError('Un exclusivo de consola debe salir en consolas de una sola marca (más PC opcional).')

        return data


class BannerSerializer(serializers.ModelSerializer):
    videojuego_titulo = serializers.CharField(source='videojuego.titulo', read_only=True, default=None)

    class Meta:
        model = Banner
        fields = ['id', 'titulo', 'imagen', 'videojuego', 'videojuego_titulo']

    # Máximo 5 imágenes
    def validate(self, data):
        if self.instance is None and Banner.objects.count() >= 5:
            raise serializers.ValidationError('El banner ya tiene 5 imágenes (máximo). Elimina una para agregar otra.')
        return data
