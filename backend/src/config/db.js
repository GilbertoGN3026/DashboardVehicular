import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
})

// Prueba de conexión
const testConnection = async () => {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log(" Conexión exitosa:", res.rows[0].now);
  } catch (err) {
    console.error(" Error al conectar a la base de datos:", err.message);
  }
};

testConnection();

export default pool;