const API_URL = "http://localhost:4000/api";

const API_KEY = "12345678";
export async function getVehicles(){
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
export async function getVehiclesById(id) {
  try {
    const response = await fetch(`${API_URL}/vehicles/${id}`, {
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
    });
    if (!response.ok) throw new Error("Error al obtener los detalles del vehículo");
    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}
// Obtener ubicación de un vehículo específico
export async function getLocationVehiclesById(id) {
  try {
    const response = await fetch(`${API_URL}/vehicles/${id}/location`,{
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
    });
    if (!response.ok) throw new Error("Error al obtener la ubicación del vehículo");
    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}
export async function getTotalVehiculos() {
  try {
    const response = await fetch(`${API_URL}/vehicles/total`,{
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
    });
    if (!response.ok) throw new Error("Error al obtener el total de vehículos");
    return await response.json();
  } catch (error) {
    console.error(error);
    return { totalVehiculos: 0 };
  }
}

//  Total de vehículos activos
export async function getTotalActivos() {
  try {
    const response = await fetch(`${API_URL}/dashboard/activos`,{
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
    });
    if (!response.ok) throw new Error("Error al obtener el total de vehículos activos");
    return await response.json();
  } catch (error) {
    console.error(error);
    return { totalActivos: 0 };
  }
}

// Velocidad promedio de la flota
export async function getVelocidadPromedio() {
  try {
    const response = await fetch(`${API_URL}/dashboard/average-speed`,{
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
    });
    if (!response.ok) throw new Error("Error al obtener velocidad promedio");
    return await response.json();
  } catch (error) {
    console.error(error);
    return { velocidadPromedio: 0 };
  }
}

//  Distancia recorrida hoy
export async function getDistanciaHoy() {
  try {
    const response = await fetch(`${API_URL}/dashboard/distance`,{
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
    });
    if (!response.ok) throw new Error("Error al obtener distancia recorrida hoy");
    return await response.json();
  } catch (error) {
    console.error(error);
    return { distanciaHoy: 0 };
  }
}

//  Kilometraje total de la flota
export async function getTotalKilometraje() {
  try {
    const response = await fetch(`${API_URL}/dashboard/kmh`,{
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
    });
    if (!response.ok) throw new Error("Error al obtener kilometraje total");
    return await response.json();
  } catch (error) {
    console.error(error);
    return { kmTotal: 0 };
  }
}

export async function getTelemetry(vehicleId, from = "", to = "") {
  try {
    // Construir la URL correctamente
    const url = new URL(`${API_URL}/vehicles/${vehicleId}/telemetry`);

    if (from) url.searchParams.append("from", from);
    if (to) url.searchParams.append("to", to);

   
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY, 
      },
    });

    if (!response.ok) throw new Error("Error al obtener la telemetría");

    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function addTelemetry(vehicleId, data) {
  try {
    const response = await fetch(`${API_URL}/vehicles/${vehicleId}/telemetry`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key":  API_KEY
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    // Si no fue exitoso, igual regresamos el objeto con errores
    if (!response.ok) {
      return result; 
    }

    return result;
  } catch (error) {
    console.error(error);
    return { errors: [{ msg: "Error al conectar con el servidor" }] };
  }
}

// src/services/telemetryService.js
export async function getTelemetryAll() {
  try {
    const res = await fetch(`${API_URL}/vehicles/all-telemetry/data/telemetry`,{
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
    });
    if (!res.ok) throw new Error("Error al obtener telemetría");
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}
