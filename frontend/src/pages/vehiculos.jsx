import { useState } from "react";
import VehicleList from "../components/VehicleList";

export default function vehiculos(){
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Vehículos</h1>

      <VehicleList onSelectVehicle={setSelectedVehicle} />

      {selectedVehicle && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold">Vehículo seleccionado:</h2>
          <p>{selectedVehicle.nombre}</p>
        </div>
      )}
    </div>
  );
}