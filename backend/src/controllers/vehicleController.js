import { getVehicles, getVehiclesById, getTotalVehicles } from "../models/vehicleModel.js";

export const listarVehiculos = async(req, res) =>{

try{
    const vehiculos = await getVehicles();
    res.json(vehiculos);
} catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener los vehiculos" });
}

}

export const listarVehiculosId = async (req, res) => {
    try {
      const { id } = req.params;
      const vehiculo = await getVehiclesById(id);
  
      if (!vehiculo) {
        return res.status(404).json({ error: "Vehiculo no encontrado" });
      }
  
      res.json(vehiculo);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error al obtener los detalles del vehiculo" });
    }
  };

export const getTotalVehiculos = async (req, res) => {
    try {
               const totalVehiculos = await getTotalVehicles(); // retorna un número
        res.json({ totalVehiculos })
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al obtener el total de vehículos" });
    }
};