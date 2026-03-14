# **App de Notas**

Este proyecto es una aplicación para gestionar notas con funciones para crear, editar, eliminar, archivar y desarchivar notas. Incluye un backend desarrollado en Node.js y un frontend en React.

---

## **Despliegues**

### **Backend**
El backend está desplegado en **Glitch**:
- URL del Backend: [https://lumbar-elfin-furniture.glitch.me/api/notes](https://lumbar-elfin-furniture.glitch.me/api/notes)

### **Frontend**
El frontend está desplegado en **Vercel**:
- URL del Frontend: [https://palomino-5711d0.vercel.app/](https://palomino-5711d0.vercel.app/)

---

## **Características**

- **Crear notas:** Agregar una nueva nota con título y contenido.
- **Editar notas:** Modificar el título o contenido de una nota existente.
- **Eliminar notas:** Eliminar permanentemente una nota.
- **Archivar notas:** Cambiar el estado de una nota a "archivada".
- **Desarchivar notas:** Cambiar el estado de una nota a "activa".
- **Backend con Node.js y Supabase:** El backend utiliza una base de datos en Supabase para almacenar las notas.
- **Frontend con React y Tailwind CSS:** El frontend está desarrollado como una SPA (Single Page Application).

---

## **Guía para Ejecutar el Proyecto Localmente**

### **Requisitos**

- **Node.js:** Versión 16.x o superior.
- **npm:** Administrador de paquetes de Node.js.
- **Supabase Account:** Necesitarás una cuenta gratuita en [Supabase](https://supabase.com/).

---

### **Configuración del Backend**

1. **Clonar el Repositorio**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd backend
   ```

2. **Configurar Variables de Entorno**
   Crea un archivo `.env` en la carpeta `backend` con el siguiente contenido:

   ```env
   SUPABASE_URL=https://<TU_SUPABASE_URL>.supabase.co
   SUPABASE_KEY=<TU_CLAVE_SUPABASE>
   PORT=5000
   ```

3. **Instalar Dependencias**
   ```bash
   npm install
   ```

4. **Correr el Servidor**
   ```bash
   npm start
   ```
   El backend estará disponible en: `http://localhost:5000/api/notes`

---

### **Configuración del Frontend**

1. **Ir al Directorio del Frontend**
   ```bash
   cd frontend
   ```

2. **Configurar Variables de Entorno**
   Crea un archivo `.env` en la carpeta `frontend` con el siguiente contenido:

   ```env
   REACT_APP_API_URL=http://localhost:5000/api/notes
   ```

3. **Instalar Dependencias**
   ```bash
   npm install
   ```

4. **Correr el Servidor**
   ```bash
   npm start
   ```
   El frontend estará disponible en: `http://localhost:3000/`

---

## **Endpoints del Backend**

| Método | Endpoint                  | Descripción                     |
|--------|----------------------------|---------------------------------|
| GET    | `/api/notes`               | Obtener todas las notas.        |
| POST   | `/api/notes`               | Crear una nueva nota.           |
| PUT    | `/api/notes/:id`           | Editar una nota existente.      |
| DELETE | `/api/notes/:id`           | Eliminar una nota.              |
| PUT    | `/api/notes/archive/:id`   | Archivar o desarchivar una nota.|

---

## **Tecnologías Utilizadas**

### **Backend**
- **Node.js** con Express
- **Supabase** como base de datos
- **dotenv** para configuración de variables de entorno

### **Frontend**
- **React** con Create React App
- **Tailwind CSS** para estilos
- **Vercel** para despliegue
