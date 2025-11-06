# Dashboard Vehicular — Backend API

**Autor:**  Gilberto Garfias Nuñez

## API REST desarrollada con **Node.js**, **Express** y **PostgreSQL** para gestionar vehículos y sus datos de telemetría.  
Forma parte del proyecto **Dashboard Vehicular**, que permite visualizar el estado y ubicación de los vehículos en tiempo real.

---

##  Instrucciones para Setup Local Backend/Base de datos

Para levantar todo el proyecto (backend + base de datos) de manera local, sigue estos pasos:

## Clonar el repositorio
git clone https://github.com/GilbertoGN3026/DashboardVehicular.git

## Configuración de la Base de Datos

El proyecto requiere **PostgreSQL** y un esquema inicial con tablas y datos de prueba.

- Si tienes acceso a PostgreSQL, puedes ejecutar el script para crear la base de datos y cargar datos de ejemplo el script se encuentra en:  

backend/Documentation/init.sql


- O ejecutarlo desde la terminal. 
Ejecución del Script SQL

Para inicializar la base de datos y las tablas con datos de prueba, puedes usar el siguiente comando en la terminal:

## Ve a la carpeta donde está el script ya que hayas clonado el repositorio

```bash
cd DashboardVehicular/backend/Documentation/
```
## Ejecuta el script

```bash
psql -U <tu_usuario> -f init.sql

```
O

```bash
psql -U tu_usuario -f init.sql

```

Reemplaza <tu_usuario> con tu usuario de PostgreSQL.
Esto creará la base de datos vehiculos_db, el esquema vehiculos, las tablas y datos de prueba.


**Notas importantes**

El script incluye 10 vehículos de ejemplo y 7 días de telemetría simulada.

Incluye índice para optimizar consultas de telemetría por vehículo y timestamp.

## Retrocedes a backend

```bash
cd .. 
```

## Instalas dependencias 

```bash
npm install
```

## Esto descargará todos los paquetes listados en tu package.json, como Express, pg (PostgreSQL), etc.


## Crea un archivo .env en la raíz de tu backend (si no existe) y agrega las variables necesarias, por ejemplo:

DB_HOST=localhost
DB_USER=<tu_usuario>
DB_PASSWORD=<tu_contraseña>
DB_NAME=vehiculos_db
DB_PORT=5432
PORT=4000

Ajusta los valores según tu configuración local de PostgreSQL (recomendacion DB_PORT = 5432 se queda igual asi como PORT = 4000) e indicamos la base que creamos DB_NAME=vehiculos_db

## Levantar el servidor

```bash
npm start

```
# Es importante que para ejecutar npm start se tenga configurado en el package.json lo siguiente

```bash
"scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  },

```

## Verificar que funciona

#### Abre el navegador y entra a:
http://localhost:4000/api/vehicles

# Si deseas probar solo el backend se agrega una API_KEY en los headers el apikey se encuentra en el backend/src/middlewares

### x-api-key = "12345678"

# No obstante para verificar el funcionamiento del back y front debes encender el frontend para poder ver la informacion del dashboard





# Instrucciones para creacion del Front desde cero 


---
## 📦 Requisitos Previos

Asegúrate de tener instalado:
- [Node.js](https://nodejs.org/) v18 o superior  
- [PostgreSQL](https://www.postgresql.org/download/) v14 o superior  
- npm o yarn como gestor de paquetes

Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/dashboard-vehicular.git--
cd backend
```


##  Estructura del proyecto

backend/
    src/
        config/
            db.js                    # Conexión y configuración de PostgreSQL
        models/
            vehicleModel.js          # Consultas SQL relacionadas con vehículos
            telemetryModel.js        # Consultas SQL relacionadas con la telemetría
        middlewares/
            authMiddleware.js        # Verifica apikey o permisos de autenticación
            validacionDatos.js       # Valida datos recibidos en las peticiones
        controllers/
            vehicleController.js     # Lógica de negocio para vehículos
            telemetryController.js   # Lógica de negocio para datos de telemetría
        routes/
            vehicle.routes.js        # Rutas y endpoints de vehículos
            telemetry.routes.js      # Rutas y endpoints de telemetría
            dashboard.route.js       # Ruta para dashboard (consulta combinada)
        app.js                        # Configuración principal de Express (middlewares, rutas, CORS, JSON)
        server.js                     # Archivo de arranque: levanta el servidor y escucha el puerto
    package.json                       # Dependencias y scripts de npm
    .env                               # Variables de entorno (no incluir en el repo público)
    access.log                          # Registrar todas las solicitudes HTTP realizadas al servidor
    README.md                           # Documentación del backend


---
# Instalar dependencias
```bash
npm install express pg cors dotenv express-validator morgan
npm install --save-dev nodemon
```

Paquete	Descripción
express	    Framework para crear la API REST
pg	        Cliente oficial de PostgreSQL
cors	    Permite peticiones desde otros orígenes (como React)
dotenv	    Manejo de variables de entorno
express-validator	Validación de datos en los endpoints
morgan	            Middleware para logs de peticiones HTTP
nodemon (dev)	    Reinicia el servidor automáticamente en desarrollo


# Configurar scripts de ejecución


Edita tu archivo package.json y agrega:
```bash

"scripts": {
  "start": "node src/server.js",
  "dev": "nodemon src/server.js"
}
```
Ahora puedes ejecutar:
```bash
npm run dev   # modo desarrollo
npm start     # modo producción
```
🔐 Variables de entorno (.env)

Crea un archivo .env en la raíz de /backend con tus credenciales de PostgreSQL:
```bash
PORT=4000
DB_USER=postgres
DB_HOST=localhost
DB_NAME=vehiculos_db
DB_PASSWORD=tu_password
DB_PORT=5432
```


##Configuración de conexión a la base de datos

# Archivo: src/config/db.js

import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

pool.on('connect', () => {
  console.log(' Conectado a la base de datos PostgreSQL');
});

# Prueba de conexión
const testConnection = async () => {
  try {
    const res = await pool.query('SELECT NOW()');
    console.log(' Conexión exitosa:', res.rows[0].now);
  } catch (err) {
    console.error(' Error al conectar:', err.message);
  }
};

testConnection();

export default pool;

## Configuración del servidor Express

# Archivo: src/app.js

import express from 'express';
import cors from 'cors';
import vehicleRoutes from './routes/vehicle.routes.js';
import telemetryRoutes from './routes/telemetry.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

// Rutas principales
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/telemetry', telemetryRoutes);

export default app;

# Archivo: src/server.js

import app from './app.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
});

## Endpoints para prueba de conexion
Vehículos
Método	        Endpoint	        Descripción
GET	        /api/vehicles/	        Lista todos los vehículos

## 🔒 Middlewares

- **authMiddleware.js** → Verifica autenticación mediante API Key o token.
- **validacionDatos.js** → Revisa que los datos de entrada cumplan con los formatos requeridos antes de procesarlos.

## Prueba de ejecución local

Inicia el servidor con:
```bash
npm run dev
```
Deberías ver en consola:

Conectado a la base de datos PostgreSQL
Servidor corriendo en http://localhost:4000

## 🔐 Validación por API Key

El backend implementa un sistema básico de autenticación mediante API Key, utilizado para proteger los endpoints de acceso no autorizado.

 Archivo: src/middlewares/authMiddleware.js

export const authenticateAPIKey = (req, res, next) => {
  const apiKey = req.headers["x-api-key"]; // Header enviado por el frontend
  const VALID_API_KEY = "12345678"; // Clave definida (puede ir en .env)

  if (apiKey !== VALID_API_KEY) {
    return res.status(401).json({ error: "API Key inválida" });
  }

  next(); // Clave correcta, continúa con la solicitud
};

Este middleware se aplica a las rutas protegidas del API.
Todas las peticiones deben incluir el encabezado:

x-api-key: 12345678


Prueba en Postman o navegador:
GET http://localhost:4000/api/vehicles

## 🏗️ Descripción de la arquitectura implementada

El backend sigue una **arquitectura basada en el patrón MVC (Modelo - Vista - Controlador)**, diseñada para mantener una separación clara entre las capas lógicas del sistema:

- **Modelo (`models/`):** Contiene la lógica de acceso y manipulación de datos. Aquí se definen las consultas SQL hacia la base de datos PostgreSQL utilizando el módulo `pg`.
- **Controlador (`controllers/`):** Gestiona la lógica de negocio, recibe las peticiones del cliente, valida los datos y coordina las respuestas utilizando los modelos correspondientes.
- **Rutas (`routes/`):** Define los endpoints disponibles del API y los asocia con los controladores adecuados.
- **Middleware (`middleware/`):** Incluye la capa de seguridad mediante la validación de la **API Key** y el registro de peticiones en el archivo `access.log`.
- **Configuración (`config/`):** Contiene la conexión a la base de datos y la lectura de variables de entorno.

Esta estructura permite escalabilidad, fácil mantenimiento y una integración clara con el frontend.


------------------------------------------
## Documentación de endpoints de la API
------------------------------------------
