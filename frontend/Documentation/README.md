# 🚗 Frontend — Dashboard de Vehículos
-- ============================================================
-- Autor: Gilberto Garfias Nuñez

## Aplicación React + Vite que muestra el panel de monitoreo de vehículos, incluyendo listado, mapa y métricas en tiempo real.
## Se conecta al backend en Node.js + Express + PostgreSQL.



=================Instrucciones para Setup Local========================

## Ejecutar el proyecto en tu máquina
## Para levantar todo el proyecto de manera local, sigue estos pasos:

## Clonar el repositorio
git clone https://github.com/tu-usuario/dashboard-vehicular.git

# Frontend

## Entra en la carpeta frontend:
```bash
cd dashboardvehicular/frontend
```
## Instala dependencias:

npm install

## Levanta la aplicación con Vite:

npm run dev

## Probar que todo funciona una vez que ya tengas la base de datos y el backend

#### Abre el navegador y entra a:
http://localhost:5173 → Deberías ver el Dashboard Vehicular.


=====================================================================================



## Estructura del Proyecto

frontend/
│
├── public/                           # Archivos estáticos (favicon, manifest, etc.)
│
├── src/
│   ├── assets/                       # Imágenes, íconos, estilos globales, etc.
│   │
│   ├── components/                   # Componentes reutilizables
│   │   ├── graficas/                 # Componentes para gráficas (Chart.js)
│   │   ├── Header.jsx                # Componente reutilizable principal de navegación
│   │   ├── MapaVehiculo.jsx          # Mapa interactivo (Leaflet)
│   │   ├── TelemetryModal.jsx        # Modal para mostrar datos de telemetría
│   │   └── VehicleList.jsx           # Tabla/listado de vehículos
│   │
│   ├── pages/                        # Vistas principales de la aplicación
│   │   ├── Dashboard.jsx             # Vista general del sistema
│   │   └── Vehiculos.jsx             # Vista con listado y detalles de vehículos
│   │
│   ├── router/                       # Enrutamiento principal con React Router
│   │   └── AppRouter.jsx             # Definición de rutas de la aplicación
│   │
│   ├── services/                     # Conexión con el backend
│   │   └── vehicleService.js         # Servicio para consumir API de vehículos
│   │
│   ├── styles/                       # (Opcional) Estilos personalizados
│   │   └── custom.css
│   │
│   ├── App.jsx                       # Componente raíz (usa AppRouter)
│   ├── main.jsx                      # Punto de entrada de la aplicación
│   └── index.css                     # Estilos globales por defecto
│
├── package.json                      # Dependencias y scripts del proyecto
├── vite.config.js                    # Configuración de Vite
├── .gitignore
└── README.md                         # Documentación del frontend


# Instrucciones para creacion del Front desde cero 


## Instalación del Proyecto
# Crear el proyecto React

En la raíz del proyecto (no dentro del backend):

```bash
npm create vite@latest frontend -- --template react
``` 
Luego:
```bash

cd frontend
npm install
npm run dev
```

Tu aplicación correrá en  http://localhost:5173

## Conexión con el Backend

Tu backend corre en otro puerto (por ejemplo, http://localhost:4000).

# Para permitir la comunicación entre frontend y backend, habilita CORS en el backend (archivo server.js):

import cors from "cors";
import express from "express";

const app = express();
app.use(cors());
app.use(express.json());


## Crear un Servicio API

# Crea una carpeta services/ en frontend/src/ y dentro un archivo:

vehicleService.js

Consumo del API con API Key

# El frontend está configurado para consumir los endpoints del backend que requieren autenticación mediante API Key.

Archivo: src/services/vehicleService.js

const API_URL = "http://localhost:3000";
const API_KEY = "12345678"; // misma clave definida en el backend

export async function getVehicles() {
  try {
    const response = await fetch(`${API_URL}/vehicles/`, {
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
    });
    if (!response.ok) throw new Error("Error al obtener los vehículos");
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}


# Todas las solicitudes al backend incluyen el header:

x-api-key: 12345678

## Configurar Rutas con React Router

## Instala React Router:
```bash
npm install react-router-dom
```
# Crea el archivo src/router/AppRouter.jsx:

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Vehiculos from "../pages/Vehiculos";
import Mapa from "../pages/Mapa";
import Metricas from "../pages/Metricas";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/vehiculos" element={<Vehiculos />} />
        <Route path="/mapa" element={<Mapa />} />
        <Route path="/metricas" element={<Metricas />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}


Y en tu App.jsx:

import AppRouter from "./router/AppRouter";

function App() {
  return <AppRouter />;
}

export default App;

## Componente Reutilizable — Header.jsx

# El componente Header.jsx actúa como una barra de navegación principal y puede importarse en todas las páginas.
# Permite mantener una estructura coherente y unificada en toda la aplicación.

# Ubicación: src/components/Header.jsx

import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">🚗 Dashboard</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><Link className="nav-link" to="/vehiculos">Vehículos</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/mapa">Mapa</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/metricas">Métricas</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}


# Importa el Header en tus páginas:

import Header from "../components/Header";

function Dashboard() {
  return (
    <>
      <Header />
      <div className="container mt-4">
        <h1>Bienvenido al Panel de Control</h1>
      </div>
    </>
  );
}

export default Dashboard;


# Estilos y Librerías UI

## Instala Bootstrap y otros componentes:
```bash
npm install bootstrap bootstrap-icons
npm install sweetalert2
npm install react-leaflet leaflet
npm install chart.js react-chartjs-2
```

# Importa en src/main.jsx:

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'leaflet/dist/leaflet.css';
import './styles/custom.css';

Ejemplo de componente con Bootstrap
<div className="container mt-4">
  <div className="row g-3">
    <div className="col-md-3">
      <div className="card text-center shadow-sm">
        <div className="card-body">
          <i className="bi bi-car-front fs-1 text-primary"></i>
          <h5 className="card-title mt-2">Vehículos activos</h5>
          <p className="fs-4 fw-bold">42</p>
        </div>
      </div>
    </div>
  </div>
</div>


## Ejecución del Proyecto

# Para iniciar el frontend:
```bash
npm run dev
```
# Funcionalidades principales

📋 Listado de vehículos (fetch API)

🗺️ Mapa con localización de vehículos (Leaflet)

📊 Panel de métricas (Chart.js)

🚘 Navegación dinámica con React Router

🔔 Alertas y notificaciones con SweetAlert2

🎨 Diseño adaptable con Bootstrap


 — Descripción de la arquitectura implementada
---

##  Descripción de la arquitectura implementada

El frontend está construido bajo una **arquitectura basada en componentes**, utilizando **React** como framework principal.  
Cada módulo del sistema se organiza de manera modular y reutilizable:

- **Componentes (`src/components/`):** Encapsulan la lógica y presentación de cada parte visual del sistema. Ejemplo: el componente `mapaVehiculo` muestra la ubicación de los vehículos en tiempo real.
- **Servicios (`src/services/`):** Contienen la lógica para interactuar con el backend mediante peticiones `fetch`, incluyendo la autenticación con **API Key**.
- **Rutas (`src/pages/`):** Organizan las vistas principales de la aplicación, conectando los componentes y servicios.
- **Estilos (`src/styles/`):** Manejo de diseño mediante **Bootstrap** y clases personalizadas.
- **Gestión de estado:** Los estados locales se manejan con hooks (`useState`, `useEffect`) para mantener un flujo de datos claro entre componentes.

Esta arquitectura facilita la reutilización de código, la escalabilidad del proyecto y el mantenimiento a largo plazo.

