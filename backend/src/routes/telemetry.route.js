import express from "express";
import { getTelemetryData, insertTelemetryData, dashboardMetrics, getTelemetryAll } from "../controllers/telemetryController.js";
import { validateTelemetry } from "../middlewares/validacionDatos.js";

const router = express.Router();

/* 
GET /api/vehicles/metrics - Retorna el total de vehículos activos
*/
router.get("/metrics", dashboardMetrics);
/* 
GET /all-telemetry/data/telemetry - Traer la ultima telemetria (sin filtrar por vehículo)
*/
router.get("/all-telemetry/data/telemetry", getTelemetryAll);
/* 
GET /api/vehicles/:id/telemetry?from=fecha&to=fecha - Retorna datos de telemetría en un rango de fechas por vehículo
*/
router.get("/:id/telemetry", getTelemetryData);

/* 
POST /api/vehicles/:id/telemetry - Permite insertar nuevos datos de telemetría a un vehículo
 */
router.post("/:id/telemetry", validateTelemetry, insertTelemetryData);



export default router;

