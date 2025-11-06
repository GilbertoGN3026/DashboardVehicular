import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getLocationVehiclesById, getVehiclesById } from "../services/vehicleService";
import Header from "./Header";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
});

const MapaVehiculo = () => {
 const { idVehiculo } = useParams();
  const [ubicacion, setUbicacion] = useState(null);
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
     const locationVehicle = async () => {
      try {
        const data = await getLocationVehiclesById(idVehiculo);
        setUbicacion(data);
        const data2 = await getVehiclesById(idVehiculo);
        setInfo(data2);
      } catch (err) {
        setError("No se pudo cargar la lista de vehículos.");
      } finally {
        setLoading(false);
      }
    };

    locationVehicle();
  }, [idVehiculo]);
    if (loading) return <div>Cargando...</div>;

  return (
    <>
       <Header />
      <div style={{ width: "70vw", height: "50%", marginTop: "80px" }}>
        <h2 className="text-center mb-4">Ubicación del vehículo {idVehiculo}</h2>
      <hr />

        <div className="d-flex flex-wrap gap-3" style={{ minHeight: "500px" }}>
          {/* Columna izquierda: datos del vehículo */}
          <div className="flex-grow-1 flex-md-shrink-0 col-12 col-md-4">
            {info && (
              <div
                className="card shadow-sm border-0 rounded-3 h-100 text-white"
                style={{
                  background: "linear-gradient(135deg, #1dcbd7ff, #559b55ff)",
                }}
              >
                <div className="card-body">
                  <h5 className="card-title fw-bold">Datos del vehículo</h5>
                  <hr className="border-light opacity-50" />
                  <p className="fs-5 mb-1">
                    <strong>Placa:</strong> {info.license_plate}
                  </p>
                  <p className="fs-5 mb-1">
                    <strong>Modelo:</strong> {info.model}
                  </p>
                  <p className="fs-5 mb-3">
                    <strong>Año:</strong> {info.year}
                  </p>
                  {ubicacion && (
                    <p className="small mt-3">
                      <strong>Última actualización:</strong>
                      <br />
                      {new Date(ubicacion.timestamp).toLocaleString("es-MX", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Columna derecha: mapa */}
          <div className="flex-grow-1 col-12 col-md-7">
            {ubicacion && (
              <div className="shadow-sm rounded-3 overflow-hidden" style={{ height: "100%" }}>
                <MapContainer
                  center={[ubicacion.latitude, ubicacion.longitude]}
                  zoom={13}
                  style={{ width: "100%", height: "500px" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                  />
                  <Marker position={[ubicacion.latitude, ubicacion.longitude]}>
                    <Popup>
                      <strong>Última actualización:</strong>
                      <br />
                      {new Date(ubicacion.timestamp).toLocaleString("es-MX", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </Popup>
                  </Marker>
                </MapContainer>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default MapaVehiculo;