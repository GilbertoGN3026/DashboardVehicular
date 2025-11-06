import express from "express";
import { dashboardMetrics, averageSpeed, getkilometraje, getDistancia } from "../controllers/telemetryController.js";

const router = express.Router();
/*  
GET /api/vehicles/ - Retorna el total de los vehículos activos
*/
router.get("/activos", dashboardMetrics);
/*  
GET /api/vehicles/ - Retorna el promedio de velocidad
*/
router.get("/average-speed", averageSpeed);
/*  
GET /api/vehicles/ - Retorna el kilometraje
*/
router.get("/kmh", getkilometraje);
/*  
GET /api/vehicles/ - Retorna la distancia (actual)
*/
router.get("/distance", getDistancia);

export default router;
