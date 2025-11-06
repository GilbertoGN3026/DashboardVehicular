import { body, validationResult } from "express-validator";

// Middleware de validación
export const validateTelemetry = [
  body("latitude").isFloat({ min: -90, max: 90 }).withMessage("Latitud inválida"),
  body("longitude").isFloat({ min: -180, max: 180 }).withMessage("Longitud inválida"),
  body("speed").isFloat({ min: 0 }).withMessage("Velocidad debe ser positiva"),
  body("heading").isFloat({ min: 0, max: 360 }).withMessage("Heading inválido"),
  body("fuel_level").isFloat({ min: 0, max: 100 }).withMessage("Nivel de combustible inválido"),
  body("engine_status").isBoolean().withMessage("Engine status inválido"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];
