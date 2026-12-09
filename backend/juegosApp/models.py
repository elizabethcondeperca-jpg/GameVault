from django.db import models
from .validators import validar_no_solo_numeros, validar_precio, validar_anio_lanzamiento, validar_tamano_imagen, validar_tamano_banner


# Plataforma: dónde se juega
class Plataforma(models.Model):
    OPCIONES_TIPO = [
        ('sobremesa', 'Consola de sobremesa'),
        ('pc', 'PC'),
        ('portatil', 'Portátil / Handheld'),
        ('movil', 'Móvil'),
        ('vr', 'Realidad Virtual'),
    ]
    nombre = models.CharField(max_length=80, unique=True, validators=[validar_no_solo_numeros])
    tipo = models.CharField(max_length=20, choices=OPCIONES_TIPO)
    fabricante = models.CharField(max_length=80)

    def __str__(self):
        return self.nombre


# Tienda: dónde se consigue el juego
class Tienda(models.Model):
    OPCIONES_MODELO = [
        ('tienda', 'Tienda digital'),
        ('suscripcion', 'Suscripción'),
        ('nube', 'Cloud Gaming'),
    ]
    nombre = models.CharField(max_length=80, unique=True, validators=[validar_no_solo_numeros])
    modelo_acceso = models.CharField(max_length=20, choices=OPCIONES_MODELO)
    sitio_web = models.URLField(blank=True)

    def __str__(self):
        return self.nombre


# Videojuego
class Videojuego(models.Model):
    OPCIONES_GENERO = [
        ('accion', 'Acción'),
        ('aventura', 'Aventura'),
        ('rpg', 'RPG'),
        ('shooter', 'Shooter'),
        ('deportes', 'Deportes'),
        ('estrategia', 'Estrategia'),
        ('plataformas', 'Plataformas'),
        ('sandbox', 'Sandbox'),
    ]
    # Disponibilidad según plataforma
    OPCIONES_DISPONIBILIDAD = [
        ('multiplataforma', 'Multiplataforma'),
        ('exclusivo_consola', 'Exclusivo de consola'),
        ('exclusivo_total', 'Exclusivo total'),
    ]
    titulo = models.CharField(max_length=150, unique=True, validators=[validar_no_solo_numeros])
    descripcion = models.TextField()
    desarrolladora = models.CharField(max_length=100)
    genero = models.CharField(max_length=20, choices=OPCIONES_GENERO)
    anio_lanzamiento = models.IntegerField(validators=[validar_anio_lanzamiento])
    precio = models.DecimalField(max_digits=8, decimal_places=2, validators=[validar_precio])
    disponibilidad = models.CharField(max_length=20, choices=OPCIONES_DISPONIBILIDAD)
    imagen = models.ImageField(upload_to='portadas/', blank=True, null=True, validators=[validar_tamano_imagen])

    # Relaciones muchos a muchos
    plataformas = models.ManyToManyField(Plataforma, related_name='videojuegos')
    tiendas = models.ManyToManyField(Tienda, related_name='videojuegos', blank=True)

    def __str__(self):
        return self.titulo


# Banner: imágenes del inicio
class Banner(models.Model):
    titulo = models.CharField(max_length=100, validators=[validar_no_solo_numeros])
    imagen = models.ImageField(upload_to='banner/', validators=[validar_tamano_banner])
    # Juego al que lleva (opcional)
    videojuego = models.ForeignKey(Videojuego, on_delete=models.SET_NULL, null=True, blank=True, related_name='banners')

    def __str__(self):
        return self.titulo
