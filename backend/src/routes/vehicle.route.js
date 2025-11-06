import expres from "express";
import {listarVehiculos, listarVehiculosId, getTotalVehiculos} from "../controllers/vehicleController.js";
import { getLocationTelemetryData } from "../controllers/telemetryController.js";
import { authenticateAPIKey } from "../middlewares/authMiddleware.js";

const router = expres.Router();

// Todas las rutas protegidas con API Key
router.use(authenticateAPIKey);
/*  
GET /api/vehicles/ - Retorna lista de todos los vehículos con información básica 
*/
router.get("/", listarVehiculos);

/*  
GET /api/vehicles/total - Retorna numero total de los vehículos 
*/
router.get("/total", getTotalVehiculos);
/*  
GET /api/vehicles/:id - Retorna detalles específicos de un vehículo
*/
router.get("/:id", listarVehiculosId);

/* GET /api/vehicles/:id/location - Retorna la ubicación actual del vehículo  */

router.get("/:id/location", getLocationTelemetryData);

export default router;