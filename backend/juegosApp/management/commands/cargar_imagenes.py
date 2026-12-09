import os
from django.conf import settings
from django.core.files import File
from django.core.management.base import BaseCommand
from juegosApp.models import Videojuego, Banner

# Carpeta con las imágenes iniciales (sí se sube a Git)
CARPETA = os.path.join(settings.BASE_DIR, 'imagenes_iniciales')

# Banners: archivo, título y id del juego al que lleva
BANNERS = [
    ('banner_1_astro_bot.jpg', 'Astro Bot', 20),
    ('banner_2_elden_ring.jpg', 'Elden Ring', 6),
    ('banner_3_black_ops_6.jpg', 'Black Ops 6', 5),
    ('banner_4_gta_vi.jpg', 'GTA VI', 21),
]


# Uso: python manage.py cargar_imagenes
class Command(BaseCommand):
    help = 'Carga las portadas y los banners desde la carpeta imagenes_iniciales'

    def handle(self, *args, **options):
        # Portadas: el número del nombre es el id del juego (ej: 06_elden_ring.jpg)
        carpeta = os.path.join(CARPETA, 'portadas')
        for nombre in sorted(os.listdir(carpeta)):
            if not nombre[:2].isdigit():
                continue
            juego = Videojuego.objects.filter(id=int(nombre[:2])).first()
            if juego:
                if juego.imagen:
                    juego.imagen.delete(save=False)  # borra la portada anterior
                with open(os.path.join(carpeta, nombre), 'rb') as archivo:
                    juego.imagen.save(nombre, File(archivo))
                self.stdout.write('Portada: ' + juego.titulo)

        # Banners: no se repiten si ya existen
        for nombre, titulo, id_juego in BANNERS:
            if Banner.objects.filter(titulo=titulo).exists():
                continue
            banner = Banner(titulo=titulo, videojuego=Videojuego.objects.filter(id=id_juego).first())
            with open(os.path.join(CARPETA, 'banner', nombre), 'rb') as archivo:
                banner.imagen.save(nombre, File(archivo))
            self.stdout.write('Banner: ' + titulo)

        self.stdout.write(self.style.SUCCESS('Imágenes cargadas'))
