## 📄 README.md: Documentación de la API REST

### 🚀 Proyecto: API RESTful con Node.js, Express, JWT y File Upload

Esta es una API RESTful desarrollada con Node.js y Express, diseñada para gestionar la autenticación de usuarios mediante JSON Web Tokens (JWT) y permitir la subida eficiente de archivos utilizando `express-fileupload`.

### 🌟 Características Principales

  * **Arquitectura RESTful:** Rutas claras y uso de métodos HTTP apropiados.
  * **Autenticación Segura:** Protección de rutas mediante JSON Web Tokens (JWT).
  * **Carga de Archivos:** Implementación de la subida de archivos al servidor.
  * **Seguridad y Buenas Prácticas:** Uso de variables de entorno (`dotenv`) y códigos de estado HTTP semánticos.
  * **Modularidad:** Código organizado en rutas, controladores y middlewares.

### 🛠️ Configuración y Ejecución del Proyecto

Sigue estos pasos para configurar y ejecutar la aplicación localmente.

#### 1\. Pre-requisitos

Asegúrate de tener instalado:

  * [Node.js](https://nodejs.org/) (Versión 18 o superior recomendada)
  * [npm](https://www.npmjs.com/) (Gestor de paquetes de Node.js)

#### 2\. Instalación

1.  Clona o descarga el repositorio del proyecto.

2.  Navega hasta la carpeta raíz del proyecto.

3.  Instala las dependencias necesarias:

    ```bash
    npm install
    ```

#### 3\. Configuración de Variables de Entorno

Crea un archivo llamado **`.env`** en la raíz del proyecto y añade las siguientes variables.

> **Importante:** Por seguridad, este archivo **no contiene** el secreto real del JWT en el entregable, pero es necesario para la ejecución.

```env
PORT=3000
# CLAVE SECRETA para la generación y verificación de JSON Web Tokens
JWT_SECRET=tu_secreto_muy_seguro_y_largo_aqui
# Ruta donde se almacenarán los archivos subidos
UPLOAD_PATH=./uploads 
```

#### 4\. Ejecución

Inicia el servidor Express con el siguiente comando:

```bash
node server.js
```

El servidor estará escuchando en `http://localhost:3000` (o el puerto especificado en el `.env`).

### 🗺️ Rutas de la API

Todas las rutas están prefijadas con `/api`. Puedes probar estas rutas utilizando herramientas como Postman, Insomnia o cURL.

| Recurso | Método | Ruta | Descripción | Requiere Auth |
| :--- | :--- | :--- | :--- | :--- |
| **Usuarios** | `POST` | `/api/users/register` | Crea un nuevo usuario. | No |
| **Usuarios** | `POST` | `/api/users/login` | Autentica un usuario y devuelve un **JWT**. | No |
| **Archivos** | `POST` | `/api/files/upload` | Sube un archivo al servidor. | **Sí** |

-----

### 🧪 Pruebas de Funcionamiento (Workflow)

Para probar la funcionalidad completa de la API, sigue estos pasos:

#### Paso 1: Registrar un Usuario

  * **Ruta:** `POST http://localhost:3000/api/users/register`
  * **Body (JSON):**
    ```json
    {
        "username": "tester",
        "password": "password123"
    }
    ```
  * **Resultado esperado:** Código de estado `201 Created` y un objeto que contiene el **JWT** generado.

#### Paso 2: Obtener el Token (Login)

*(Este paso es redundante si ya se obtuvo el token en el registro, pero demuestra la ruta de login).*

  * **Ruta:** `POST http://localhost:3000/api/users/login`
  * **Body (JSON):**
    ```json
    {
        "username": "tester",
        "password": "password123"
    }
    ```
  * **Resultado esperado:** Código de estado `200 OK` y un nuevo **JWT**. **Guarda este token.**

#### Paso 3: Subir un Archivo (Ruta Protegida)

  * **Ruta:** `POST http://localhost:3000/api/files/upload`
  * **Headers:**
      * `Authorization`: `Bearer <TU_JWT_AQUÍ>` (Reemplaza `<TU_JWT_AQUÍ>` con el token obtenido en el Paso 2).
  * **Body:** Utiliza **`form-data`** y añade una clave llamada `file`, seleccionando un archivo para subir (imagen, pdf, etc.).
  * **Resultado esperado:** Código de estado `201 Created` y una URL para acceder al archivo subido. El archivo se guardará en la carpeta `./uploads`.

-----

**¡Desarrollado con 💪 por [Tu Nombre]\!**
