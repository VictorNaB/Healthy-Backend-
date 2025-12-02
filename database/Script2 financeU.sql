-- =====================================================
-- CREACIÓN DE TABLAS SEGÚN EL MODELO ENTIDAD RELACIÓN (ACTUALIZADO)
-- =====================================================

-- 1. Tabla: Universidad
CREATE TABLE Universidad (
    id_universidad SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL
);

-- 2. Tabla: Usuarios
CREATE TABLE Usuarios (
    id_usuario SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    id_universidad INT,
    programa_estudio VARCHAR(150),
    fecha_registro DATE NOT NULL DEFAULT CURRENT_DATE,
    FOREIGN KEY (id_universidad) REFERENCES Universidad(id_universidad)
);

-- 3. Tabla: Accesos
CREATE TABLE Accesos (
    id_usuario INT NOT NULL,
    correo VARCHAR(200) UNIQUE NOT NULL,
    contrasena VARCHAR(200) NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

-- 4. Tabla: Tipos de Recordatorio
CREATE TABLE TiposRecordatorio (
    idtipo_recordatorio SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

-- 5. Tabla: Recurrente (Periodicidad)
CREATE TABLE Recurrente (
    idrecurrente SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

-- 6. Tabla: Tipos de Transacción
CREATE TABLE TiposTransaccion (
    idtipo_transaccion SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

-- 7. Tabla: Categoría de Transacción
CREATE TABLE CategoriaTransaccion (
    idCategoriaTransaccion SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

-- 8. Tabla: Metas
CREATE TABLE Metas (
    id_meta SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL,
    titulo_meta VARCHAR(150) NOT NULL,
    monto_objetivo DECIMAL(12,2) NOT NULL,
    fecha_limite DATE NOT NULL,
    descripcion TEXT NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

-- 9. Tabla: Recordatorios
CREATE TABLE Recordatorios (
    id_recordatorio SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL,
    titulo VARCHAR(150) NOT NULL,
    monto DECIMAL(12,2) NOT NULL,
    fecha DATE NOT NULL,
    idtipo_recordatorio INTEGER NOT NULL,
    idrecurrente INTEGER NOT NULL, 
    descripcion VARCHAR(200) NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario),
    FOREIGN KEY (idtipo_recordatorio) REFERENCES TiposRecordatorio(idtipo_recordatorio),
    FOREIGN KEY (idrecurrente) REFERENCES Recurrente(idrecurrente)
);

-- 10. Tabla: Transaccion
CREATE TABLE Transaccion (
    id_transaccion SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL,
    idtipo_transaccion INTEGER NOT NULL,
    descripcion TEXT NOT NULL,
    monto DECIMAL(12,2) NOT NULL,
    idCategoriaTransaccion INTEGER NOT NULL,
    fecha DATE NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario),
    FOREIGN KEY (idtipo_transaccion) REFERENCES TiposTransaccion(idtipo_transaccion),
    FOREIGN KEY (idCategoriaTransaccion) REFERENCES CategoriaTransaccion(idCategoriaTransaccion)
);

-- 11. Tabla: Estadísticas de Uso
CREATE TABLE EstadisticasUso (
    id_estadistica SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL,
    transacciones_registradas INT DEFAULT 0,
    metas_establecidas INT DEFAULT 0,
    dias_consecutivos INT DEFAULT 0,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

-- 12. Tabla: Análisis Semanal
CREATE TABLE AnalisisSemanal (
    id_analisis SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL,
    semana_inicio DATE NOT NULL,
    semana_fin DATE NOT NULL,
    ingresos_totales DECIMAL(14,2),
    gastos_totales DECIMAL(14,2),
    balance DECIMAL(14,2),
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);
