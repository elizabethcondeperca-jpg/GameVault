from django.contrib import admin
from .models import Plataforma, Tienda, Videojuego, Banner


class PlataformaAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'tipo', 'fabricante']


class TiendaAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'modelo_acceso', 'sitio_web']


class VideojuegoAdmin(admin.ModelAdmin):
    list_display = ['titulo', 'genero', 'anio_lanzamiento', 'precio', 'disponibilidad']


admin.site.register(Plataforma, PlataformaAdmin)
admin.site.register(Tienda, TiendaAdmin)
admin.site.register(Videojuego, VideojuegoAdmin)
admin.site.register(Banner)
