---

##  Documentación de Endpoints de la API

A continuación se describen los principales endpoints disponibles en el backend:


------------------------------------------
# Vehículos
------------------------------------------

# Método	
## GET	
## Endpoint	
/api/vehicles	
## Descripción	
 Obtiene el listado completo de vehículos registrados.	
## Autenticación	
✅ Requiere API Key	
## Ejemplo de Respuesta
```bash
[ { "id": 1, "license_plate": "ABC123", "model": "Toyota", "year": 2022, "status": "Activo" } ]
```
# Método	
## GET	
## Endpoint	
/api/vehicles/total
## Descripción	
 Devuelve el número total de vehículos registrados en la base de datos. 
## Autenticación	
✅ Requiere API Key	
## Ejemplo de Respuesta
```bash
{ "totalVehiculos": 25 }

```
# Método	
## GET	
## Endpoint	
/api/vehicles/:id
## Descripción	
 Retorna los detalles específicos de un vehículo por ID.
## Autenticación	
✅ Requiere API Key	
## Ejemplo de Respuesta
```bash
{ "id": 3, "license_plate": "XYZ789", "model": "Nissan", "year": 2020, "status": "active" }
```
# Método	
## GET	
## Endpoint	
/api/vehicles/:id/location
## Descripción	
  Obtiene la última ubicación registrada de un vehículo (telemetría actual).
## Autenticación	
✅ Requiere API Key	
## Ejemplo de Respuesta
```bash
{ "vehicle_id": 3, "latitude": 19.4326, "longitude": -99.1332, "timestamp": "2025-11-05T14:00:00Z" }
```
## Telemetria
----------------------------------------

# Método  
## GET 
## Endpoint   
/api/vehicles/all-telemetry/data/telemetry
## Descripción 
 Retorna los datos de telemetría más recientes de **todos** los vehículos (último registro por vehículo). 
## Autenticación 
✅ Requiere API Key 
## Ejemplo de respuesta  
```bash
[ { "vehicle_id": 1, "speed": 62, "latitude": 19.43, "longitude": -99.13, "timestamp": "2025-11-05T14:00:00Z" } ]
```
# Método  
## GET 
## Endpoint   
/api/vehicles/:id/telemetry?from=YYYY-MM-DD&to=YYYY-MM-DD
## Descripción 
 Retorna los datos de telemetría de un vehículo específico dentro de un rango de fechas. 
## Autenticación 
✅ Requiere API Key 
## Ejemplo de respuesta  
```bash
[ { "vehicle_id": 5, "speed": 75, "fuel": 40, "timestamp": "2025-11-05T10:00:00Z" } ]
```

# Método  
## POST
## Endpoint   
/api/vehicles/:id/telemetry
## Descripción 
 Inserta nuevos registros de telemetría asociados a un vehículo. Valida estructura y datos antes de guardar.
## Autenticación 
✅ Requiere API Key
## Ejemplo de respuesta  
```bash
{
    "id": 1691,
    "vehicle_id": 1,
    "latitude": "19.487556",
    "longitude": "-99.874596",
    "speed": "123.00",
    "heading": "123.00",
    "fuel_level": "12.00",
    "engine_status": false,
    "timestamp": "2025-11-05T22:42:29.310Z",
    "created_at": "2025-11-05T22:42:29.310Z"
}
```


------------------------------------------------
## Dashboard metricas 
------------------------------------------------
# Método  
## GET 
## Endpoint   
/api/vehicles/activos
## Descripción 
 Retorna el total de los vehiculos activos
## Autenticación 
✅ Requiere API Key 
## Ejemplo de respuesta  

```bash
{
    "totalActivos": 6
}
```


# Método  
## GET 
## Endpoint   
/api/vehicles/average-speed
## Descripción 
 Retorna el promedio de velocidad de todos los vehículos activos.
## Autenticación 
✅ Requiere API Key 
## Ejemplo de respuesta  
```bash
{
    "velocidadPromedio": 86.98
}
```
# Método  
## GET 
## Endpoint   
/api/vehicles/kmh
## Descripción 
 Retorna el kilometraje total recorrido por los vehículos.
## Autenticación 
✅ Requiere API Key 
## Ejemplo de respuesta  
```bash
{
    "kmTotal": 9429.73
}
```

# Método  
## GET 
## Endpoint   
/api/vehicles/distance
## Descripción 
 Retorna la distancia actual(hoy) recorrida por los vehículos
## Autenticación 
✅ Requiere API Key 
## Ejemplo de respuesta  
```bash
{
    "distanciaHoy": 732.25
}
```






