import db from "../config/db.js";

export const getVehicles = async () => {
    const query = `SELECT id,license_plate, model, year, status FROM vehiculos.vehicles
        ORDER BY id DESC`;

    const {rows} = await db.query(query);
    return rows;
};

export const getVehiclesById = async (id) => {
    const query = `SELECT license_plate, model, year, status FROM vehiculos.vehicles
        WHERE id = $1`;

    const {rows} = await db.query(query, [id]);
    return rows[0];
}
export const getTotalVehicles = async () => {
    const { rows } = await db.query("SELECT COUNT(*) AS total FROM vehiculos.vehicles");
    return parseInt(rows[0].total) || 0;
};
