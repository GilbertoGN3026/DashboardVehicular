import {
  getLocation,
  getTelemetryRange,
  postTelemetry,
  getTotalActivos,
  getAverageSpeed,
  getTotalKilometraje,
  getDistanciaHoy,
  getAllTelemetry,
} from "../models/telemetryModel.js";

export const getLocationTelemetryData = async (req, res) => {
  try {
    const { id } = req.params;
    const telemetryData = await getLocation(id);
    if (!telemetryData) {
      return res
        .status(404)
        .json({ error: "Datos de localización no encontrados" });
    }
    res.json(telemetryData);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ error: "Error al obtener los datos de localización" });
  }
};

export const getTelemetryData = async (req, res) => {
  try {
    const { id } = req.params;
    const { from, to } = req.query;
    const telemetryData = await getTelemetryRange(id, from, to);
    if (!telemetryData || telemetryData.length === 0) {
      return res
        .status(404)
        .json({ error: "No se encontraron datos de telemetría en ese rango" });
    }

    res.json(telemetryData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener los datos de telemetria" });
  }
};
export const insertTelemetryData = async (req, res) => {
  const { id } = req.params;
  const { latitude, longitude, speed, heading, fuel_level, engine_status } =
    req.body;
  try {
    const newTelemetryData = await postTelemetry(
      id,
      latitude,
      longitude,
      speed,
      heading,
      fuel_level,
      engine_status
    );
    res.status(201).json(newTelemetryData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al insertar datos de telemetria" });
  }
};

export const dashboardMetrics = async (req, res) => {
  try {
    const metrics = await getTotalActivos();
    res.json(metrics);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener métricas del dashboard" });
  }
};
export const averageSpeed = async (req, res) => {
  try {
    const metrics = await getAverageSpeed();
    res.json(metrics);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener métricas del dashboard" });
  }
};
export const getkilometraje = async (req, res) => {
  try {
    const metrics = await getTotalKilometraje();
    res.json(metrics);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener métricas del dashboard" });
  }
};

export const getDistancia = async (req, res) => {
  try {
    const metrics = await getDistanciaHoy();
    res.json(metrics);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener métricas del dashboard" });
  }
};
export const getTelemetryAll = async (req, res) => {
  try {
    const telemetry = await getAllTelemetry();
    res.status(200).json(telemetry);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener la telemetría" });
  }
};
