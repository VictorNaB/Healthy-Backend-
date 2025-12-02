-- ============================================
-- CREACIÓN DE TABLAS BASE (sin dependencias)
-- ============================================

CREATE TABLE roles (
    cod_rol SERIAL PRIMARY KEY,
    nombre_rol VARCHAR(100) NOT NULL
);

CREATE TABLE tipos_documento (
    cod_tipo_documento SERIAL PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL
);

CREATE TABLE tipos_telefono (
    cod_tipo_telefono SERIAL PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL
);

CREATE TABLE especialidades (
    cod_especialidad SERIAL PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL
);

CREATE TABLE funcionalidades (
    cod_funcionalidad SERIAL PRIMARY KEY,
    nombre_funcionalidad VARCHAR(150) NOT NULL,
    url_funcionalidad VARCHAR(250) NOT NULL
);

CREATE TABLE tipos_cita (
    cod_tipo_cita SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE metodos_pago (
    cod_metodo_pago SERIAL PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL
);

CREATE TABLE encuestas (
    cod_encuesta SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    link_encuesta VARCHAR(300),
    descripcion VARCHAR(150)
);

-- ============================================
-- TABLA USUARIOS (actualizada)
-- ============================================

CREATE TABLE usuarios (
    cod_usuario SERIAL PRIMARY KEY,
    nombres VARCHAR(150) NOT NULL,
    apellidos VARCHAR(150) NOT NULL,
    fecha_nacimiento DATE NOT NULL,
    genero VARCHAR(20) NOT NULL,
    direccion VARCHAR(250) NOT NULL,
    numero_telefono VARCHAR(30),
    cod_tipo_telefono INTEGER REFERENCES tipos_telefono(cod_tipo_telefono),
    cod_tipo_documento INTEGER NOT NULL REFERENCES tipos_documento(cod_tipo_documento),
    numero_documento VARCHAR(50) NOT NULL,
    numero_licencia VARCHAR(50),
    cod_rol INTEGER NOT NULL REFERENCES roles(cod_rol)
);

-- ============================================
-- TABLAS RELACIONADAS CON USUARIOS
-- ============================================

CREATE TABLE accesos (
    cod_usuario INTEGER PRIMARY KEY REFERENCES usuarios(cod_usuario),
    correo_acceso VARCHAR(200) NOT NULL,
    clave_acceso VARCHAR(200) NOT NULL
);

CREATE TABLE usuario_especialidad (
    cod_usuario INTEGER NOT NULL REFERENCES usuarios(cod_usuario),
    cod_especialidad INTEGER NOT NULL REFERENCES especialidades(cod_especialidad),
    PRIMARY KEY (cod_especialidad, cod_usuario)
);

CREATE TABLE roles_funcionalidades (
    cod_rol INTEGER NOT NULL REFERENCES roles(cod_rol),
    cod_funcionalidad INTEGER NOT NULL REFERENCES funcionalidades(cod_funcionalidad),
    PRIMARY KEY (cod_rol, cod_funcionalidad)
);

CREATE TABLE rel_usuario_encuesta (
    cod_usuario INTEGER NOT NULL REFERENCES usuarios(cod_usuario),
    cod_encuesta INTEGER NOT NULL REFERENCES encuestas(cod_encuesta),
    PRIMARY KEY (cod_encuesta, cod_usuario)
);

-- ============================================
-- TABLAS CLÍNICAS Y DE TRATAMIENTOS
-- ============================================

CREATE TABLE historial_clinico (
    cod_historial SERIAL PRIMARY KEY,
    cod_paciente INTEGER NOT NULL REFERENCES usuarios(cod_usuario),
    idTratamiento INTEGER,
    Diagnostico VARCHAR(150) NOT NULL,
    fecha_registro TIMESTAMP
);

CREATE TABLE tratamientos (
    cod_tratamiento SERIAL PRIMARY KEY,
    cod_paciente INTEGER NOT NULL REFERENCES usuarios(cod_usuario),
    cod_especialista INTEGER NOT NULL REFERENCES usuarios(cod_usuario),
    cod_historial INTEGER NOT NULL REFERENCES historial_clinico(cod_historial),
    diagnostico_asociado VARCHAR(200),
    objetivos VARCHAR(150) NOT NULL,
    estado VARCHAR(150),
    fecha_inicio DATE,
    fecha_fin DATE
);

CREATE TABLE detalle_tratamiento (
    cod_detalle SERIAL PRIMARY KEY,
    cod_tratamiento INTEGER NOT NULL REFERENCES tratamientos(cod_tratamiento),
    tipo_intervencion VARCHAR(200) NOT NULL,
    descripcion VARCHAR(200),
    frecuencia VARCHAR(80) NOT NULL,
    observaciones VARCHAR(200) NOT NULL,
    fecha_registro TIMESTAMP
);

-- ============================================
-- CITAS Y RELACIONADOS
-- ============================================

CREATE TABLE citas (
    cod_cita SERIAL PRIMARY KEY,
    cod_paciente INTEGER NOT NULL REFERENCES usuarios(cod_usuario),
    cod_especialista INTEGER NOT NULL REFERENCES usuarios(cod_usuario),
    cod_tipo_cita INTEGER NOT NULL REFERENCES tipos_cita(cod_tipo_cita),
    cod_tratamiento INTEGER REFERENCES tratamientos(cod_tratamiento),
    fecha_inicio TIMESTAMP NOT NULL,
    fecha_fin TIMESTAMP,
    estado VARCHAR(40) NOT NULL,
    motivo VARCHAR(250),
    enlace_videollamada VARCHAR(300)
);

CREATE TABLE notas_sesion (
    cod_nota SERIAL PRIMARY KEY,
    cod_cita INTEGER NOT NULL REFERENCES citas(cod_cita),
    cod_especialista INTEGER NOT NULL REFERENCES usuarios(cod_usuario),
    resumen VARCHAR(150),
    recomendaciones VARCHAR(200),
    fecha_registro TIMESTAMP
);

CREATE TABLE mensajes (
    cod_mensaje SERIAL PRIMARY KEY,
    cod_cita INTEGER REFERENCES citas(cod_cita),
    cod_remitente INTEGER NOT NULL REFERENCES usuarios(cod_usuario),
    cod_destinatario INTEGER REFERENCES usuarios(cod_usuario),
    contenido VARCHAR(200) NOT NULL,
    fecha_envio TIMESTAMP NOT NULL,
    estado VARCHAR(30)
);

-- ============================================
-- PAGOS Y DISPONIBILIDAD
-- ============================================

CREATE TABLE pagos (
    cod_pago SERIAL PRIMARY KEY,
    cod_cita INTEGER REFERENCES citas(cod_cita),
    cod_usuario INTEGER REFERENCES usuarios(cod_usuario),
    cod_metodo_pago INTEGER REFERENCES metodos_pago(cod_metodo_pago),
    monto NUMERIC(12,2),
    fecha_pago TIMESTAMP,
    comprobante VARCHAR(300)
);

CREATE TABLE disponibilidad (
    cod_disponibilidad SERIAL PRIMARY KEY,
    cod_especialista INTEGER NOT NULL REFERENCES usuarios(cod_usuario),
    dia_semana INTEGER,
    hora_inicio TIME,
    hora_fin TIME,
    fecha_inicio DATE,
    fecha_fin DATE,
    recurrente BOOLEAN
);

