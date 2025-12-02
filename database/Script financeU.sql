-- =====================================================
-- CREACIÓN DE TABLAS SEGÚN EL MODELO ENTIDAD RELACIÓN
-- =====================================================

-- 1. Tabla: Usuarios
CREATE TABLE Usuarios (
    id_usuario SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    universidad VARCHAR(150),
    programa_estudio VARCHAR(150),
    fecha_registro DATE NOT NULL DEFAULT CURRENT_DATE
);

-- 2. Tabla: Accesos
CREATE TABLE Accesos (
    id_usuario INT NOT NULL,
    correo VARCHAR(200) UNIQUE NOT NULL,
    contrasena VARCHAR(200) NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

-- 3. Tabla: Metas
CREATE TABLE Metas (
    id_meta SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL,
	titulo_meta VARCHAR(150) NOT NULL,
	monto_Objetivo DECIMAL(12,2) NOT NULL,
	fecha_limite DATE NOT NULL,
    descripcion TEXT NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

-- 4. Tabla: Recordatorios
CREATE TABLE Recordatorios (
    id_recordatorio SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL,
	titulo VARCHAR(150) NOT NULL,
	monto DECIMAL(12,2) NOT NULL,
	fecha DATE NOT NULL,
	idtipo_recordatorio INTEGER NOT NULL,
	idrecurrente INTEGER NOT NULL, 
    descripcion VARCHAR(200) NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

-- 5. Tabla: Transaccion
CREATE TABLE Transaccion (
    id_transaccion SERIAL PRIMARY KEY,
	idtipo_transaccion INTEGER NOT NULL,
	descripcion TEXT NOT NULL,
    id_usuario INT NOT NULL,
  
    monto DECIMAL(12,2) NOT NULL,
    fecha DATE NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

-- 6. Tabla: Estadisticas de uso
CREATE TABLE EstadisticasUso (
    id_estadistica SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL,
    transacciones_registradas INT DEFAULT 0,
    bolsillos_creados INT DEFAULT 0,
    dias_consecutivos INT DEFAULT 0,
    metas_establecidas INT DEFAULT 0,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

-- 7. Tabla: Analisis Semanal
CREATE TABLE AnalisisSemanal (
    id_analisis SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL,
    semana_inicio DATE NOT NULL,
    semana_fin DATE NOT NULL,
    gastos_totales DECIMAL(14,2),
    balance DECIMAL(14,2),
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);
