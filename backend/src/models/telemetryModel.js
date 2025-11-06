import db from "../config/db.js";

export async function getAllTelemetry() {
  try {
    const query = `
      SELECT DISTINCT ON (vehicle_id) 
        vehicle_id,
        latitude,
        longitude,
        speed,
        heading,
        fuel_level,
        engine_status,
        timestamp
      FROM vehiculos.telemetry_data
      ORDER BY vehicle_id, timestamp DESC
    `;
    const { rows } = await db.query(query);
    return rows;
  } catch (error) {
    console.error("Error al obtener todos los datos de telemetria:", error);
    throw error;
  }
}
export const getLocation = async (vehicle_id) =>{
    const query = `SELECT latitude, longitude, timestamp
        FROM vehiculos.telemetry_data
        WHERE vehicle_id = $1
        ORDER BY timestamp DESC
        LIMIT 1;
        `;

    const {rows} = await db.query(query, [vehicle_id]);
    return rows[0];
}
export const getTelemetryRange = async(vehicle_id, from, to) =>{
    console.log(vehicle_id, from, to);
      const query = `
    SELECT latitude, longitude, speed, heading, fuel_level, engine_status, timestamp
    FROM vehiculos.telemetry_data
    WHERE vehicle_id = $1
      AND DATE(timestamp) BETWEEN $2 AND $3
    ORDER BY timestamp ASC;
  `;

    const {rows} = await db.query(query, [vehicle_id, from, to]);
    return rows;
}

export const postTelemetry = async (vehicle_id, latitude, longitude, speed, heading, fuel_level, engine_status) =>{
      const query = `
    INSERT INTO vehiculos.telemetry_data (
      vehicle_id, latitude, longitude, speed, heading, fuel_level, engine_status, timestamp
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
    RETURNING *;
  `;

  const { rows } = await db.query(query, [
    vehicle_id,
    latitude,
    longitude,
    speed,
    heading,
    fuel_level,
    engine_status,
  ]);

  return rows[0]; 
};


export const getTotalActivos = async () => {
  try {
    const result = await db.query(`
      SELECT COUNT(*) AS total_activos
      FROM vehiculos.vehicles
      WHERE status = 'active';
    `);

    const row = result.rows[0];
    return {
      totalActivos: parseInt(row.total_activos) || 0,
    }
  } catch (err) {
    console.error("Error obteniendo vehículos activos:", err);
    throw err;
  }
};
export const getAverageSpeed = async () => {
  try {
    const result = await db.query(`
      SELECT ROUND(AVG(speed)::numeric, 2) AS velocidad_promedio
      FROM (
          SELECT DISTINCT ON (vehicle_id) vehicle_id, speed
          FROM vehiculos.telemetry_data t
          INNER JOIN vehiculos.vehicles v ON t.vehicle_id = v.id
          WHERE v.status = 'active'
          ORDER BY vehicle_id, t.timestamp DESC
      ) AS last_speed;
    `);

    const row = result.rows[0];
    return {
      velocidadPromedio: parseFloat(row.velocidad_promedio) || 0,
    };
  } catch (err) {
    console.error("Error obteniendo velocidad promedio:", err);
    throw err;
  }
};
export const getTotalKilometraje = async () => {
  try {
    const result = await db.query(`
      WITH telemetry_ordered AS (
        SELECT vehicle_id, latitude::float, longitude::float,
               LAG(latitude::float) OVER (PARTITION BY vehicle_id ORDER BY timestamp) AS prev_lat,
               LAG(longitude::float) OVER (PARTITION BY vehicle_id ORDER BY timestamp) AS prev_lon
        FROM vehiculos.telemetry_data
      )
      SELECT ROUND(SUM(
        CASE 
          WHEN prev_lat IS NOT NULL AND prev_lon IS NOT NULL THEN
            6371 * 2 * ASIN(SQRT(
              POWER(SIN(RADIANS((latitude - prev_lat)/2)),2) +
              COS(RADIANS(prev_lat)) * COS(RADIANS(latitude)) *
              POWER(SIN(RADIANS((longitude - prev_lon)/2)),2)
            ))
          ELSE 0
        END
      )::numeric, 2) AS km_total
      FROM telemetry_ordered;
    `);

    const row = result.rows[0];
    return {
      kmTotal: parseFloat(row.km_total) || 0,
    };
  } catch (err) {
    console.error("Error obteniendo kilometraje:", err);
    throw err;
  }
};

export const getDistanciaHoy = async () => {
  try {
    const result = await db.query(`
      WITH telemetry_ordered AS (
        SELECT vehicle_id, latitude::float, longitude::float,
               LAG(latitude::float) OVER (PARTITION BY vehicle_id ORDER BY timestamp) AS prev_lat,
               LAG(longitude::float) OVER (PARTITION BY vehicle_id ORDER BY timestamp) AS prev_lon
        FROM vehiculos.telemetry_data
        WHERE timestamp::date = CURRENT_DATE
      )
      SELECT ROUND(SUM(
        CASE 
          WHEN prev_lat IS NOT NULL AND prev_lon IS NOT NULL THEN
            6371 * 2 * ASIN(SQRT(
              POWER(SIN(RADIANS((latitude - prev_lat)/2)),2) +
              COS(RADIANS(prev_lat)) * COS(RADIANS(latitude)) *
              POWER(SIN(RADIANS((longitude - prev_lon)/2)),2)
            ))
          ELSE 0
        END
      )::numeric, 2) AS distancia_hoy
      FROM telemetry_ordered;
    `);

    const row = result.rows[0];
    return {
      distanciaHoy: parseFloat(row.distancia_hoy) || 0,
    };
  } catch (err) {
    console.error("Error obteniendo distancia hoy:", err);
    throw err;
  }
};