# Proyecto web One Piece

## Descripción del proyecto

Página web temática de One Piece, en la cual se implementó un sistema CRUD conectado a una base de datos SQLite para gestionar personajes.

## Tecnologías utilizadas

- HTML
- CSS
- JavaScript
- Node.js
- Express
- SQLite
- Git y GitHub

## Funcionamiento del CRUD

El sistema permite realizar las siguientes operaciones:

- CREATE: agregar nuevos personajes.
- READ: consultar los personajes registrados.
- UPDATE: editar la información de los personajes.
- DELETE: eliminar personajes de la base de datos.

## Base de datos SQLite

Se implementó una base de datos llamada database.db, que se crea automáticamente al ejecutar el servidor.

La tabla personajes contiene los siguientes campos:

- id: identificador único y autoincremental.
- nombre: nombre del personaje.
- rol: función del personaje.
- descripcion: información del personaje.

La información permanece almacenada incluso después de cerrar la página o detener el servidor.

## Conexión entre frontend y backend

Se implementó una API REST utilizando Node.js y Express.

| Método | Ruta | Función |
|---|---|---|
| GET | /api/personajes | Consultar personajes |
| POST | /api/personajes | Agregar personajes |
| PUT | /api/personajes/:id | Editar personajes |
| DELETE | /api/personajes/:id | Eliminar personajes |

## Funcionalidades adicionales

Se incorporó un mapa interactivo del mundo de One Piece como complemento de la página web.

## Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Ejecutar npm install.
3. Ejecutar node server.js.
4. Abrir http://localhost:3000 en el navegador.
5. Ingresar a la sección CRUD.

## Control de versiones

Se utilizaron ramas y commits en Git para organizar la implementación del CRUD, la conexión con SQLite, la documentación y las funcionalidades adicionales.
