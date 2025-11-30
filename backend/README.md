# 🛒 Minimercado Online

Aplicación web tipo ecommerce para un supermercado, desarrollada con **Node.js**, **Express**, **React**, **Vite** y **MySQL**.

Permite a los usuarios navegar productos, gestionar un carrito y realizar pedidos, mientras que los administradores pueden administrar categorías, productos y pedidos.

---

## 🚀 Tecnologías utilizadas

### **Frontend**
- React  
- Vite  
- React Router DOM  
- Axios  
- SCSS  

### **Backend**
- Node.js  
- Express  
- Sequelize  
- MySQL  
- JWT  
- Bcrypt  
- Multer  

---

## ✨ Funcionalidades

### 👤 Usuarios
- Registro e inicio de sesión  
- Búsqueda de productos por nombre o categoría  
- Carrito de compras  
- Generación de pedidos (sin pago online)

### 🛠️ Administrador
- CRUD de productos  
- CRUD de categorías  
- Gestión de pedidos  
- Acceso protegido por roles  

---

# Instalación del proyecto
A continuación se detallan los pasos para instalar y ejecutar el backend y el frontend del sistema.

## 1. Backend (Node.js + Express + JWT + MySQL)

### Requisitos
- Node.js instalado
- MySQL instalado
- Base de datos creada (`minimercado`)
  
### Instalación
1. Entrar a la carpeta del backend
cd backend

2. Inicializar el proyecto
npm init -y

3. Instalar las dependencias principales
npm install express sequelize mysql2 bcrypt jsonwebtoken cors dotenv multer

4. Instalar dependencias de desarrollo
npm install --save-dev nodemon

5. Crear el archivo .env con las siguientes variables
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=minimercado
JWT_SECRET=tu_clave_secreta

6. Crear la base de datos vacía en MySQL
CREATE DATABASE minimercado;

7. Ejecutar el servidor
npm run dev

## 2. Frontend (React + Vite)
1. Crear el proyecto con Vite
npm create vite@latest frontend

2. Entrar a la carpeta del proyecto
cd frontend

3. Instalar dependencias básicas
npm install

4. Instalar dependencias adicionales
npm install react-router-dom axios react-icons

5. Instalar soporte para estilos SCSS
npm install -D sass-embedded 

6. Ejecutar el servidor
npm run dev

## 🧱 Arquitectura del proyecto

