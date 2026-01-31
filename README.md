# CMS de Componentes Electrónicos

Esta aplicación es un sistema integral para la gestión de inventario de productos electrónicos. Desarrollada como un proyecto Full Stack, permite administrar productos, visualizar detalles en tiempo real y controlar el stock de manera eficiente.

## Características Principales

- **Gestión de Inventario (CRUD):** Crear, leer, actualizar y eliminar productos.
- **Control de Stock:** Visualización rápida de disponibilidad y precios.
- **Roles de Usuario:** Sistema de permisos diferenciados para Administradores y Clientes.
- **Información Enriquecida:** Obtención automática de descripciones de productos mediante Web Scraping.

## Tecnologías Utilizadas

### Backend (Server)
- **Node.js** & **Express**: Servidor robusto y escalable.
- **MySQL**: Base de datos relacional para persistencia de datos.
- **JWT (JSON Web Tokens)**: Manejo seguro de sesiones y autenticación.
- **Bcryptjs**: Hashing de contraseñas para máxima seguridad.
- **Cheerio & Axios**: Web Scraping para enriquecer la información de los productos desde Wikipedia.

### Frontend (Client)
- **Vue 3 (Composition API)**: Framework reactivo moderno.
- **Vite**: Entorno de desarrollo ultrarrápido.
- **Axios**: Cliente HTTP para comunicación con la API.
- **SweetAlert2**: Alertas y modales interactivos y elegantes.
- **Vue Router**: Gestión de navegación y protección de rutas.

## Seguridad y Autenticación

El proyecto implementa prácticas de seguridad modernas para proteger la información:

1.  **Autenticación JWT:** Los usuarios reciben un token firmado al iniciar sesión, necesario para acceder a rutas protegidas.
2.  **Encriptación:** Las contraseñas nunca se guardan en texto plano; se utiliza `bcryptjs` para su encriptación.
3.  **Control de Acceso Basado en Roles (RBAC):**
    - **Cliente:** Puede ver productos y su perfil.
    - **Administrador:** Tiene acceso exclusivo al panel de gestión (`/admin`) para modificar el inventario.
4.  **Protección de Rutas:** Guardias de navegación en el Frontend y Middlewares en el Backend para verificar permisos antes de cada acción crítica.
5.  **Variables de Entorno:** Credenciales sensibles (DB, Secretos JWT) gestionadas fuera del código fuente.

## Funcionalidad Especial: Web Scraping

Para mejorar la experiencia de usuario sin carga manual excesiva, el sistema incluye una función inteligente:
- Al ver el detalle de un producto, el backend realiza una búsqueda en tiempo real en **Wikipedia** utilizando `Cheerio`.
- Extrae el primer párrafo relevante para mostrar una descripción contextual del componente electrónico automáticamente.

## Estructura del Proyecto

El proyecto está dividido en dos carpetas principales (Monorepo):
- `server`: Contiene el código del servidor, API REST y lógica de negocio.
- `client`: Contiene el código del cliente, interfaz de usuario y lógica de presentación.

## Configuración e Instalación

### 1. Base de Datos
Asegúrate de tener MySQL corriendo y crea una base de datos llamada `CMS_APP_DB`.

### 2. Backend (API)
1. Navega a la carpeta del servidor:
   ```bash
   cd server
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Crea un archivo `.env` basado en `.env.example` con tus credenciales.
4. Inicia el servidor:
   ```bash
   node app.js
   ```

### 3. Frontend (Cliente)
1. Navega a la carpeta del cliente:
   ```bash
   cd client
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Crea un archivo `.env` basado en `.env.example` con la URL de la API.
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Autor
Diego Perero