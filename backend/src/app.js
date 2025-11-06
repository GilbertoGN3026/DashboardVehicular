import express from "express";
import cors from "cors";
import vehicleRoutes from "./routes/vehicle.route.js";
import telemetryRoutes from "./routes/telemetry.route.js";
import dashboardRoutes from "./routes/dashboard.route.js";
import morgan from "morgan";
import fs from "fs";
import path from "path";

const app = express();

app.use(cors());
// Logger básico con morgan (formato 'dev' muestra método, ruta, estado y tiempo)
const logStream = fs.createWriteStream(path.join(process.cwd(), "access.log"), { flags: "a" });
app.use(morgan("combined", { stream: logStream }));
app.use(morgan("dev"));
app.use(express.json());

// Rutas principales

app.use("/api/vehicles", vehicleRoutes);
app.use("/api/vehicles", telemetryRoutes); 
app.use("/api/dashboard", dashboardRoutes); 




export default app;