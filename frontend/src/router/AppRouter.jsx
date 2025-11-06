// src/router/AppRouter.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "../pages/dashboard";
import Vehiculos from "../pages/Vehiculos";
import MapaVehiculo from "../components/mapaVehiculo";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/vehiculos" element={<Vehiculos />} />
        <Route path="/mapa/:idVehiculo" element={<MapaVehiculo />} />

       {}
      </Routes>
    </BrowserRouter>
  );
}
