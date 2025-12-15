CREATE DATABASE IF NOT EXISTS rockstar_qc_dev;
USE rockstar_qc_dev;

CREATE TABLE quality_controls (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fecha DATE NOT NULL,
    evaluador VARCHAR(255) NOT NULL,
    codigo_propiedad VARCHAR(100) NOT NULL,
    
    -- Datos de Ubicación (15%)
    direccion BOOLEAN DEFAULT FALSE,
    ciudad BOOLEAN DEFAULT FALSE,
    estado BOOLEAN DEFAULT FALSE,
    codigo_postal BOOLEAN DEFAULT FALSE,
    
    -- Información de la Propiedad (40%)
    precio BOOLEAN DEFAULT FALSE,
    habitaciones BOOLEAN DEFAULT FALSE,
    banos BOOLEAN DEFAULT FALSE,
    area BOOLEAN DEFAULT FALSE,
    tipo_propiedad BOOLEAN DEFAULT FALSE,
    comentarios_propiedad BOOLEAN DEFAULT FALSE,
    
    -- Información Comercial (25%)
    precio_renta BOOLEAN DEFAULT FALSE,
    bonos BOOLEAN DEFAULT FALSE,
    comisiones BOOLEAN DEFAULT FALSE,
    terminos BOOLEAN DEFAULT FALSE,
    disponibilidad BOOLEAN DEFAULT FALSE,
    
    -- Seguridad y Acceso (20%)
    lockbox BOOLEAN DEFAULT FALSE,
    instrucciones BOOLEAN DEFAULT FALSE,
    contacto_agente BOOLEAN DEFAULT FALSE,
    
    -- Evaluación Técnica (no pondera)
    rs1_formulas BOOLEAN DEFAULT FALSE,
    rs1_filtros BOOLEAN DEFAULT FALSE,
    rs1_link BOOLEAN DEFAULT FALSE,
    rs1_formato BOOLEAN DEFAULT FALSE,
    rs1_valores BOOLEAN DEFAULT FALSE,
    rs1_celdas BOOLEAN DEFAULT FALSE,
    rs1_errores BOOLEAN DEFAULT FALSE,
    
    rs2_formulas BOOLEAN DEFAULT FALSE,
    rs2_filtros BOOLEAN DEFAULT FALSE,
    rs2_link BOOLEAN DEFAULT FALSE,
    rs2_formato BOOLEAN DEFAULT FALSE,
    rs2_valores BOOLEAN DEFAULT FALSE,
    rs2_celdas BOOLEAN DEFAULT FALSE,
    rs2_errores BOOLEAN DEFAULT FALSE,
    
    rs3_formulas BOOLEAN DEFAULT FALSE,
    rs3_filtros BOOLEAN DEFAULT FALSE,
    rs3_link BOOLEAN DEFAULT FALSE,
    rs3_formato BOOLEAN DEFAULT FALSE,
    rs3_valores BOOLEAN DEFAULT FALSE,
    rs3_celdas BOOLEAN DEFAULT FALSE,
    rs3_errores BOOLEAN DEFAULT FALSE,
    
    rs4_formulas BOOLEAN DEFAULT FALSE,
    rs4_filtros BOOLEAN DEFAULT FALSE,
    rs4_link BOOLEAN DEFAULT FALSE,
    rs4_formato BOOLEAN DEFAULT FALSE,
    rs4_valores BOOLEAN DEFAULT FALSE,
    rs4_celdas BOOLEAN DEFAULT FALSE,
    rs4_errores BOOLEAN DEFAULT FALSE,
    
    -- Observaciones
    observaciones TEXT,
    
    -- Scores calculados
    score_ubicacion DECIMAL(5,2),
    score_propiedad DECIMAL(5,2),
    score_comercial DECIMAL(5,2),
    score_seguridad DECIMAL(5,2),
    score_total DECIMAL(5,2),
    nivel_calidad VARCHAR(50),
    cumplimiento_tecnico BOOLEAN,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_codigo_propiedad (codigo_propiedad),
    INDEX idx_fecha (fecha),
    INDEX idx_evaluador (evaluador)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;