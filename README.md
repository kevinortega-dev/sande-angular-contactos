# Prueba Técnica SANDE – Angular 18

Aplicación desarrollada en Angular 18 que implementa autenticación, gestión de contactos, manejo de token local y control de permisos por perfil.

---

## 🚀 Instalación

Clonar repositorio:

git clone https://github.com/kevinortega-dev/sande-angular-contactos

Entrar al proyecto:

cd sande-contactos

Instalar dependencias:

npm install

Ejecutar aplicación:

ng serve

Abrir en navegador:

http://localhost:4200

---

## 🔐 Credenciales de acceso

Perfil 1 – Administrador  
Usuario: admin  
Clave: 123  

Perfil 2 – Crear / Editar  
Usuario: crea  
Clave: 123  

Perfil 3 – Solo Lectura  
Usuario: consulta  
Clave: 123  

---

## 📋 Funcionalidades Implementadas

### Login
- Reactive Forms
- Consumo API Login
- Generación de token local
- Guardado de sesión en localStorage
- Redirección automática a contactos

---

### Seguridad
- AuthGuard para rutas protegidas
- HttpInterceptor que agrega:

Authorization: Bearer <token>

---

### Gestión de Contactos
- Listado de contactos por usuario
- Creación de contactos
- Edición de contactos
- Eliminación de contactos
- Consumo completo de API entregada

---

### Control de Permisos
Se controla acceso según perfil:

Perfil 1:
- Crear
- Editar
- Eliminar

Perfil 2:
- Crear
- Editar

Perfil 3:
- Solo visualización

---

### Arquitectura del Proyecto
Se utilizó estructura modular con:

- Services para consumo API
- Guards para protección de rutas
- Interceptor para manejo de headers
- BaseComponent reutilizable mediante herencia (extends)

---

## 🛠 Tecnologías Utilizadas

- Angular 18
- TypeScript
- Reactive Forms
- HttpClient
- RxJS
- CSS

---

## 👨‍💻 Autor

Kevin Ortega  
Ingeniero en Informática

