// src/pages/Dashboard.jsx
import React from "react";
import VehicleList from "../components/VehicleList";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import ldrImage from "../assets/ldr.jpeg"; 
import { useState, useEffect } from "react";
import {
    getTotalActivos,
    getVelocidadPromedio,
    getDistanciaHoy,
    getTotalKilometraje,
    getTotalVehiculos
  
} from "../services/vehicleService";
import Header from "../components/Header";
import Graficas from "../components/Graficas";


export default function Dashboard() {
 const [metrics, setMetrics] = useState({
  totalActivos: 0,
  velocidadPromedio: 0,
  distanciaHoy: 0,
  kmTotal: 0,
  totalVehiculos: 0
});
 useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const [activos, velocidad, distancia, km, vehiculos] = await Promise.all([
          getTotalActivos(),
          getVelocidadPromedio(),
          getDistanciaHoy(),
          getTotalKilometraje(),
          getTotalVehiculos()
        ]);

        setMetrics({
          totalActivos: activos.totalActivos ?? 0,
          velocidadPromedio: velocidad.velocidadPromedio ?? 0,
          distanciaHoy: distancia.distanciaHoy ?? 0,
          kmTotal: km.kmTotal ?? 0,
          totalVehiculos: vehiculos.totalVehiculos ?? 0
        });
      } catch (error) {
        console.error("Error al cargar métricas:", error);
      }
    };

    fetchMetrics();
  }, []);

   return (
    <>
     <Header />
      {/* Contenido principal debajo del header */}
       <main
        className="container-fluid mt-5 pt-5"
        style={{ minHeight: "calc(100vh - 80px)" }}
      >
        <div className="row g-4">
          {/* COLUMNA IZQUIERDA — MÉTRICAS */}
          <div className="col-lg-4">
            <div className="card shadow-sm p-4 h-100">
              <h4 className="mb-4 fw-semibold text-center text-primary">
                Resumen general
              </h4>

             <div className="row gy-3">
      <div className="col-12">
        <div className="card text-white shadow-sm p-3 text-center" style={{ background: "linear-gradient(135deg, #007bff, #00b4ff)" }}>
          <h6>Total de vehículos</h6>
          <p className="fw-bold fs-3">{metrics.totalVehiculos}</p>
        </div>
      </div>
      <div className="col-12">
        <div className="card text-white shadow-sm p-3 text-center" style={{ background: "linear-gradient(135deg, #7bc741ff, #00b4ff)" }}>
          <h6>Total de vehículos activos</h6>
          <p className="fw-bold fs-3">{metrics.totalActivos}</p>
        </div>
      </div>

      <div className="col-12">
        <div className="card text-white shadow-sm p-3 text-center" style={{ background: "linear-gradient(135deg, #6610f2, #a777e3)" }}>
          <h6>Velocidad promedio</h6>
          <p className="fw-bold fs-3">{metrics.velocidadPromedio} km/h</p>
        </div>
      </div>

      <div className="col-12">
        <div className="card text-white shadow-sm p-3 text-center" style={{ background: "linear-gradient(135deg, #ffc107, #ffdd57)", color: "#333" }}>
          <h6>Distancia recorrida hoy</h6>
          <p className="fw-bold fs-3">{metrics.distanciaHoy} km</p>
        </div>
      </div>

      <div className="col-12">
        <div className="card text-white shadow-sm p-3 text-center" style={{ background: "linear-gradient(135deg, #28a745, #7bd97b)" }}>
          <h6>Kilometraje total</h6>
          <p className="fw-bold fs-3">{metrics.kmTotal} km</p>
        </div>
      </div>
    </div>

            </div>
          </div>


          {/* COLUMNA DERECHA — LISTADO */}
          <div className="col-lg-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <VehicleList />
              </div>
            </div>
          </div>
          
          <hr />
           <Graficas />
        </div>
      </main>
    </>
  );
}