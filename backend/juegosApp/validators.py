from datetime import date
from django.core.exceptions import ValidationError


def validar_no_solo_numeros(valor):
    # No permite nombres solo con números
    if valor.strip().isdigit():
        raise ValidationError('El nombre no puede contener solo números.')


def validar_precio(valor):
    # Precio entre 0 y 200
    if valor < 0:
        raise ValidationError('El precio no puede ser negativo.')
    if valor > 200:
        raise ValidationError('El precio no puede superar los 200 USD.')


def validar_anio_lanzamiento(valor):
    # Año entre 1970 y el año actual + 2
    anio_maximo = date.today().year + 2
    if valor < 1970 or valor > anio_maximo:
        raise ValidationError(f'El año debe estar entre 1970 y {anio_maximo}.')


def validar_tamano_imagen(imagen):
    # Imagen de máximo 5 MB
    if imagen.size > 5 * 1024 * 1024:
        raise ValidationError('La imagen no puede pesar más de 5 MB.')


def validar_tamano_banner(imagen):
    # Imagen del banner de máximo 5 MB
    if imagen.size > 5 * 1024 * 1024:
        raise ValidationError('La imagen del banner no puede pesar más de 5 MB.')
