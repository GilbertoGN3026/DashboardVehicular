import { useEffect, useState } from "react";
import { getTelemetry, addTelemetry } from "../services/vehicleService";
import Swal from "sweetalert2";


const TelemetryModal = ({ vehicleId, onClose }) => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [telemetry, setTelemetry] = useState([]);
    const [newData, setNewData] = useState({
    latitude: "",
    longitude: "",
    speed: "",
    heading: "",
    fuel_level: "",
    engine_status: ""
  });


  const fetchTelemetry = async () => {
    try {
      const data = await getTelemetry(vehicleId, from, to);
      setTelemetry(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTelemetry();
  }, [from, to]);

 const handleAddTelemetry = async () => {
  try {
    const added = await addTelemetry(vehicleId, newData);

    if (added?.errors) {
      // Mostrar errores de validación con SweetAlert2
      const messages = added.errors.map(e => e.msg).join("<br>");
      Swal.fire({
        icon: "error",
        title: "Datos inválidos",
        html: messages,
      });
      return;
    }

    if (added) {
      setNewData({
        latitude: "",
        longitude: "",
        speed: "",
        heading: "",
        fuel_level: "",
        engine_status: ""
      });
      fetchTelemetry(); // refrescar tabla
      Swal.fire({
        icon: "success",
        title: "Telemetría agregada",
        text: "Se guardaron los datos correctamente"
      });
    }
  } catch (error) {
    console.error("Error al agregar telemetría:", error);
    Swal.fire({
      icon: "error",
      title: "Error del servidor",
      text: "Ocurrió un problema al guardar los datos"
    });
  }
};

  return (
    <div className="modal show d-block" tabIndex="-1">
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Telemetría del vehículo {vehicleId}</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-3 d-flex gap-2">
              <input
                type="date"
                className="form-control"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />
              <input
                type="date"
                className="form-control"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
              <button className="btn btn-primary" onClick={fetchTelemetry}>
                Filtrar
              </button>
            </div>

            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Altitud</th>
                  <th>Longitud</th>
                  <th>Fecha</th>
                  <th>Velocidad (km/h)</th>
                  <th>Heading</th>
                  <th>Nivel de combustible</th>
                  <th>Estado del motor</th>

                </tr>
              </thead>
              <tbody>
                {telemetry.map((t, idx) => (
                  <tr key={idx}>
                    <td>{t.latitude}</td>
                    <td>{t.longitude}</td>
                    <td>{t.timestamp}</td>
                    <td>{t.speed}</td>
                    <td>{t.heading}</td>
                    <td>{t.fuel_level}</td>
                    <td>
                        {t.engine_status ? (
                            <span className="badge bg-success">ON</span>
                        ) : (
                            <span className="badge bg-danger">OFF</span>
                        )}
                        </td>
                  </tr>
                ))}
              </tbody>
            </table>
             {/* Agregar nueva telemetría */}
            <h6>Agregar nueva telemetría</h6>
            <div className="d-flex flex-wrap gap-2 mb-3">
              <input type="number" placeholder="Latitud" className="form-control" value={newData.latitude} onChange={(e) => setNewData({...newData, latitude: e.target.value})} />
              <input type="number" placeholder="Longitud" className="form-control" value={newData.longitude} onChange={(e) => setNewData({...newData, longitude: e.target.value})} />
              <input type="number" placeholder="Velocidad" className="form-control" value={newData.speed} onChange={(e) => setNewData({...newData, speed: e.target.value})} />
              <input type="number" placeholder="Heading" className="form-control" value={newData.heading} onChange={(e) => setNewData({...newData, heading: e.target.value})} />
              <input type="number" placeholder="Fuel Level" className="form-control" value={newData.fuel_level} onChange={(e) => setNewData({...newData, fuel_level: e.target.value})} />
              <input type="text" placeholder="Engine Status TRUE/FALSE" className="form-control" value={newData.engine_status} onChange={(e) => setNewData({...newData, engine_status: e.target.value})} />
              <button className="btn btn-success" onClick={handleAddTelemetry}>Guardar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TelemetryModal;
