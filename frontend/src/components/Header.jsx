// src/components/Header.jsx
import React from "react";
import ldrImage from "../assets/ldr.jpeg";

export default function Header() {
  return (
    <header
      className="d-flex align-items-center justify-content-between px-4 py-3 bg-light border-bottom shadow-sm fixed-top"
      style={{
        minHeight: "80px",
        zIndex: 1030, // para que quede por encima de otros elementos
      }}
    >
      {/* Imagen/logo */}
      <div className="d-flex align-items-center">
        <img
          src={ldrImage}
          alt="Logo Flota"
          className="rounded me-3"
          style={{
            width: "70px",
            height: "70px",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />
        <div>
          <h2 className="m-0 fw-bold text-primary">Dashboard Vehicular</h2>
          <small className="text-muted">
            Monitoreo y métricas en tiempo real
          </small>
        </div>
      </div>

      
    </header>
  );
}
