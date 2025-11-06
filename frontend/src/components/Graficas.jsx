import { useEffect, useState } from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement, //  necesario para Doughnut
} from "chart.js";
import { getTelemetryAll } from "../services/vehicleService";

ChartJS.register(Title, Tooltip, Legend, CategoryScale, LinearScale, BarElement, ArcElement);

export default function TelemetryCharts() {
  const [telemetry, setTelemetry] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await getTelemetryAll();
      setTelemetry(data);
    }
    fetchData();
  }, []);

  const vehicleLabels = telemetry.map((t) => `Vehículo ${t.vehicle_id}`);
  const speedData = telemetry.map((t) => Number(t.speed));
  const fuelData = telemetry.map((t) => Number(t.fuel_level));

  const engineStatusCount = telemetry.reduce((acc, t) => {
    acc[t.engine_status ? "Encendido" : "Apagado"] =
      (acc[t.engine_status ? "Encendido" : "Apagado"] || 0) + 1;
    return acc;
  }, {});

  return (
  <div className="p-4">
  <div className="d-flex flex-wrap justify-content-around gap-4">
    {/* Velocidad */}
    <div style={{ flex: "1 1 300px", maxWidth: "400px" }}>
      <h6 className="text-center">Velocidad por vehículo (km/h)</h6>
      <Bar
        key={telemetry.length} 
        data={{
          labels: vehicleLabels,
          datasets: [
            {
              label: "Velocidad",
              data: speedData,
              backgroundColor: "rgba(54, 162, 235, 0.7)",
              barThickness: 20, // barras más delgadas
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { maxRotation: 0, minRotation: 0 } },
            y: { beginAtZero: true },
          },
        }}
        width={400}
        height={200}
      />
    </div>

    {/* Fuel Level */}
    <div style={{ flex: "1 1 300px", maxWidth: "400px" }}>
      <h6 className="text-center">Nivel de combustible (%)</h6>
      <Bar
        key={telemetry.length + 1}
        data={{
          labels: vehicleLabels,
          datasets: [
            {
              label: "Fuel Level",
              data: fuelData,
              backgroundColor: "rgba(255, 206, 86, 0.7)",
              barThickness: 20,
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { maxRotation: 0, minRotation: 0 } },
            y: { beginAtZero: true },
          },
        }}
        width={400}
        height={200}
      />
    </div>

    {/* Estado del motor */}
    <div style={{ flex: "1 1 200px", maxWidth: "250px" }}>
      <h6 className="text-center">Estado del motor</h6>
      <Doughnut
        key={telemetry.length + 2}
        data={{
          labels: ["Encendido", "Apagado"],
          datasets: [
            {
              data: [engineStatusCount.Encendido || 0, engineStatusCount.Apagado || 0],
              backgroundColor: ["#28a745", "#dc3545"],
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: { legend: { position: "bottom" } },
        }}
        width={250}
        height={250}
      />
    </div>
  </div>
</div>
  );
}
