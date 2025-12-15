const db = require('../config/database');

class QualityControl {
    static calculateScores(data) {
        // Ubicación (15%) - 4 campos
        const ubicacionFields = ['direccion', 'ciudad', 'estado', 'codigo_postal'];
        const ubicacionScore = ubicacionFields.filter(f => data[f]).length / ubicacionFields.length * 100;

        // Propiedad (40%) - 6 campos
        const propiedadFields = ['precio', 'habitaciones', 'banos', 'area', 'tipo_propiedad', 'comentarios_propiedad'];
        const propiedadScore = propiedadFields.filter(f => data[f]).length / propiedadFields.length * 100;

        // Comercial (25%) - 5 campos
        const comercialFields = ['precio_renta', 'bonos', 'comisiones', 'terminos', 'disponibilidad'];
        const comercialScore = comercialFields.filter(f => data[f]).length / comercialFields.length * 100;

        // Seguridad (20%) - 3 campos
        const seguridadFields = ['lockbox', 'instrucciones', 'contacto_agente'];
        const seguridadScore = seguridadFields.filter(f => data[f]).length / seguridadFields.length * 100;

        // Score total ponderado
        const scoreTotal = Math.round(
            ubicacionScore * 0.15 +
            propiedadScore * 0.40 +
            comercialScore * 0.25 +
            seguridadScore * 0.20
        );

        // Nivel de calidad
        let nivelCalidad;
        if (scoreTotal >= 95) nivelCalidad = 'Excelente / Excellent';
        else if (scoreTotal >= 80) nivelCalidad = 'Bueno / Good';
        else if (scoreTotal >= 60) nivelCalidad = 'Aceptable / Fair';
        else nivelCalidad = 'Deficiente / Deficient';

        // Cumplimiento técnico
        const technicalFields = [
            'rs1_formulas', 'rs1_filtros', 'rs1_link', 'rs1_formato', 'rs1_valores', 'rs1_celdas', 'rs1_errores',
            'rs2_formulas', 'rs2_filtros', 'rs2_link', 'rs2_formato', 'rs2_valores', 'rs2_celdas', 'rs2_errores',
            'rs3_formulas', 'rs3_filtros', 'rs3_link', 'rs3_formato', 'rs3_valores', 'rs3_celdas', 'rs3_errores',
            'rs4_formulas', 'rs4_filtros', 'rs4_link', 'rs4_formato', 'rs4_valores', 'rs4_celdas', 'rs4_errores'
        ];
        const cumplimientoTecnico = technicalFields.every(f => data[f]);

        return {
            score_ubicacion: ubicacionScore.toFixed(2),
            score_propiedad: propiedadScore.toFixed(2),
            score_comercial: comercialScore.toFixed(2),
            score_seguridad: seguridadScore.toFixed(2),
            score_total: scoreTotal,
            nivel_calidad: nivelCalidad,
            cumplimiento_tecnico: cumplimientoTecnico
        };
    }

    static async create(data) {
        const scores = this.calculateScores(data);
        const allData = { ...data, ...scores };

        const fields = Object.keys(allData);
        const values = Object.values(allData);
        const placeholders = fields.map(() => '?').join(', ');

        const query = `INSERT INTO quality_controls (${fields.join(', ')}) VALUES (${placeholders})`;

        const [result] = await db.execute(query, values);
        return { id: result.insertId, ...allData };
    }

    static async findById(id) {
        const [rows] = await db.execute('SELECT * FROM quality_controls WHERE id = ?', [id]);
        return rows[0];
    }

    static async findAll(filters = {}) {
        let query = 'SELECT * FROM quality_controls WHERE 1=1';
        const params = [];

        if (filters.evaluador) {
            query += ' AND evaluador LIKE ?';
            params.push(`%${filters.evaluador}%`);
        }

        if (filters.fecha_desde) {
            query += ' AND fecha >= ?';
            params.push(filters.fecha_desde);
        }

        if (filters.fecha_hasta) {
            query += ' AND fecha <= ?';
            params.push(filters.fecha_hasta);
        }

        query += ' ORDER BY created_at DESC';

        const [rows] = await db.execute(query, params);
        return rows;
    }

    static async update(id, data) {
        const scores = this.calculateScores(data);
        const allData = { ...data, ...scores };

        const fields = Object.keys(allData).map(key => `${key} = ?`).join(', ');
        const values = [...Object.values(allData), id];

        const query = `UPDATE quality_controls SET ${fields} WHERE id = ?`;

        await db.execute(query, values);
        return this.findById(id);
    }

    static async delete(id) {
        await db.execute('DELETE FROM quality_controls WHERE id = ?', [id]);
        return { deleted: true };
    }
}

module.exports = QualityControl;