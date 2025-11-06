import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getVehicles } from "../services/vehicleService";
import TelemetryModal from "./TelemetryModal";

export default function VehicleList() {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [filterStatus, setFilterStatus] = useState("");
  const [simulando, setSimulando] = useState(false);
  const [intervalId, setIntervalId] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getVehicles();
      setVehicles(data);
    }
    fetchData();
  }, []);

  const handleVerMapa = (idVehiculo) => navigate(`/mapa/${idVehiculo}`);
  const handleVerTelemetry = (vehicleId) => setSelectedVehicleId(vehicleId);

  // Generar datos simulados (solo visual)
  const generarSimulacion = () => {
    setVehicles((prev) =>
      prev.map((v) => ({
        ...v,
        speed: Math.floor(Math.random() * 120),
        fuel_level: Math.floor(Math.random() * 100),
        engine_status: Math.random() > 0.5,
      }))
    );
  };

  // Iniciar simulación
  const iniciarSimulacion = () => {
    if (simulando) return;
    generarSimulacion();
    const id = setInterval(generarSimulacion, 3000);
    setIntervalId(id);
    setSimulando(true);
  };

  // Detener simulación
  const detenerSimulacion = () => {
    if (intervalId) clearInterval(intervalId);
    setIntervalId(null);
    setSimulando(false);
  };

  //  Filtro
  const filteredVehicles = vehicles.filter((v) =>
    filterStatus ? v.status === filterStatus : true
  );

  //  Exportar CSV
  const exportToCSV = () => {
    if (vehicles.length === 0) return;

    const headers = ["ID", "License Plate", "Modelo", "Año", "Estatus"];
    const csvRows = [
      headers.join(","),
      ...vehicles.map((v) =>
        [v.id, v.license_plate, v.model, v.year, v.status].join(",")
      ),
    ];

    const csvData = csvRows.join("\n");
    const blob = new Blob([csvData], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "vehiculos.csv";
    link.click();
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Listado de Vehículos</h2>

      {/* Filtro y botones */}
      <div className="mb-3 d-flex align-items-center gap-2">
        <select
          className="form-select w-auto"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">Todos los estatus</option>
          <option value="active">Activo</option>
          <option value="maintenance">En mantenimiento</option>
          <option value="inactive">Inactivo</option>
        </select>

        <button className="btn btn-success btn-sm me-2" onClick={exportToCSV}>
          <i className="bi bi-file-earmark-arrow-down"></i> Exportar a CSV
        </button>

        {!simulando ? (
          <button
            className="btn btn-primary btn-sm"
            onClick={iniciarSimulacion}
          >
            <i className="bi bi-play-circle"></i> Iniciar simulación
          </button>
        ) : (
          <button className="btn btn-danger btn-sm" onClick={detenerSimulacion}>
            <i className="bi bi-stop-circle"></i> Detener simulación
          </button>
        )}
      </div>

      {/* Tabla */}
      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Placa</th>
            <th className="border p-2">Modelo</th>
            <th className="border p-2">Año</th>
            <th className="border p-2">Estatus</th>
            <th className="border p-2">Velocidad (km/h)</th>
            <th className="border p-2">Combustible (%)</th>
            <th className="border p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filteredVehicles.map((v) => (
            <tr key={v.id}>
              <td className="border p-2">{v.id}</td>
              <td className="border p-2">{v.license_plate}</td>
              <td className="border p-2">{v.model}</td>
              <td className="border p-2">{v.year}</td>
              <td className="border p-2">
                <span
                  className={`badge px-2 py-1 rounded-pill fw-semibold ${
                    v.status === "active"
                      ? "bg-success text-light"
                      : v.status === "maintenance"
                      ? "bg-warning text-light"
                      : "bg-danger text-light"
                  }`}
                >
                  {v.status === "active"
                    ? "Activo"
                    : v.status === "maintenance"
                    ? "En mantenimiento"
                    : "Inactivo"}
                </span>
              </td>
              <td className="border p-2 text-center">{v.speed ?? "-"}</td>
              <td className="border p-2 text-center">{v.fuel_level ?? "-"}</td>
              <td className="border text-center">
                <button
                  className="btn btn-primary btn-sm me-2"
                  onClick={() => handleVerTelemetry(v.id)}
                  title="Ver Telemetría"
                >
                  <i className="bi bi-speedometer2"></i>
                </button>
                <button
                  className="btn btn-info btn-sm"
                  onClick={() => handleVerMapa(v.id)}
                  title="Ver Mapa"
                >
                  <i className="bi bi-geo-alt"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedVehicleId && (
        <TelemetryModal
          vehicleId={selectedVehicleId}
          onClose={() => setSelectedVehicleId(null)}
        />
      )}
    </div>
  );
}
