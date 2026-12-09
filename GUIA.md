# GameVault

Página informativa de videojuegos con panel de administración.

- **Backend:** Django REST Framework (API)
- **Frontend:** React (Vite)
- **Base de datos:** MySQL (XAMPP)

## Requisitos

- Python 3
- Node.js
- XAMPP (MySQL encendido)

## 1. Base de datos

Crear en phpMyAdmin una base de datos vacía llamada `bd_videojuegos`.

## 2. Backend

En la carpeta `backend`:

```
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
```

## 3. Poblar la base de datos

Elegir **una** de las dos opciones:

- **Opción A:** importar `bd_videojuegos.sql` en phpMyAdmin (seleccionar la base → *Importar*). Ya trae un usuario administrador.
- **Opción B:** cargar los datos con Django:
  ```
  python manage.py loaddata datos_iniciales
  ```

**Usuario administrador:** si se usó la opción B, o si se quiere un usuario propio, crearlo con:

```
python manage.py createsuperuser
```

Con ese usuario se entra al panel de la página y también al admin de Django: http://127.0.0.1:8000/admin/

## 4. Cargar las imágenes

Asigna las portadas y crea los banners desde la carpeta `backend/imagenes_iniciales`:

```
python manage.py cargar_imagenes
```

## 5. Iniciar el backend

```
python manage.py runserver
```

La API queda en http://127.0.0.1:8000/api/

## 6. Frontend

En otra terminal, en la carpeta `frontend`:

```
npm install
npm run dev
```

Abrir http://localhost:5173

## 7. Panel de administración

En el pie de página, **Acceso administrador**: ingresar con el usuario administrador.
