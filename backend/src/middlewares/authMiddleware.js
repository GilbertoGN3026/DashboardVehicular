export const authenticateAPIKey = (req, res, next) => {
  const apiKey = req.headers["x-api-key"]; // el header que el frontend enviará
  const VALID_API_KEY = "12345678"; // clave fija

  if (apiKey !== VALID_API_KEY) {
    return res.status(401).json({ error: "API Key inválida" });
  }

  next(); // clave correcta, deja continuar
};
