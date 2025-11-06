-- ============================================================
-- Dashboard Vehicular - Script de creación de Base de Datos
-- Autor: Gilberto Garfias Nuñez
-- ============================================================

-- Crear Base de Datos
CREATE DATABASE vehiculos_db;

-- Crear esquema lógico
CREATE SCHEMA IF NOT EXISTS vehiculos AUTHORIZATION postgres;

-- Tabla: vehicles
CREATE TABLE vehiculos.vehicles(
	id SERIAL PRIMARY KEY, 
	license_plate VARCHAR (20) NOT NULL UNIQUE,
	model VARCHAR(100) NOT NULL,
	year INT NOT NULL,
	status VARCHAR(20) CHECK (status IN ('active', 'inactive', 'maintenance'))
);

-- Tabla: telemetry_data
CREATE TABLE vehiculos.telemetry_data (
  id SERIAL PRIMARY KEY,
  vehicle_id INT NOT NULL REFERENCES vehiculos.vehicles(id) ON DELETE CASCADE,
  latitude DECIMAL(10, 6),
  longitude DECIMAL(10, 6),
  speed DECIMAL(5, 2),
  heading DECIMAL(5, 2),
  fuel_level DECIMAL(5, 2),
  engine_status BOOLEAN,
  timestamp TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Índices para optimización
CREATE INDEX idx_telemetry_vehicle_time
ON vehiculos.telemetry_data (vehicle_id, timestamp DESC);

-- Insertar 10 vehículos de prueba
INSERT INTO vehiculos.vehicles (license_plate, model, year, status) VALUES
('ABC-101', 'Toyota Corolla', 2020, 'active'),
('XYZ-202', 'Nissan Versa', 2019, 'active'),
('LMN-303', 'Ford Ranger', 2021, 'maintenance'),
('JKL-404', 'Chevrolet Aveo', 2018, 'inactive'),
('DEF-505', 'Honda Civic', 2022, 'active'),
('GHI-606', 'Mazda CX5', 2021, 'active'),
('TUV-707', 'Kia Rio', 2020, 'maintenance'),
('PQR-808', 'Volkswagen Jetta', 2019, 'inactive'),
('STU-909', 'Hyundai Tucson', 2023, 'active'),
('MNO-010', 'Renault Duster', 2020, 'active');

-- Generar datos de telemetría simulados (últimos 7 días)
DO $$
DECLARE
    v RECORD;
BEGIN
    FOR v IN SELECT id FROM vehiculos.vehicles LOOP
        INSERT INTO vehiculos.telemetry_data (
            vehicle_id, latitude, longitude, speed, heading,
            fuel_level, engine_status, timestamp
        )
        SELECT
            v.id,
            19.400000 + random() * 0.100000,
            -99.150000 + random() * 0.100000,
            30 + random() * 70,
            random() * 360,
            20 + random() * 80,
            (random() > 0.1),
            gs AS timestamp
        FROM generate_series(
            NOW() - INTERVAL '7 days',
            NOW(),
            INTERVAL '1 hour'
        ) AS gs;
    END LOOP;
END
$$;
