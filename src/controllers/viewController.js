const QualityControl = require('../models/QualityControl');

class ViewController {
    // Página principal - Lista de evaluaciones
    static async index(req, res) {
        try {
            const filters = req.query;
            const qcs = await QualityControl.findAll(filters);

            res.render('index', {
                title: 'Rockstar Quality Control',
                qcs,
                filters
            });
        } catch (error) {
            console.error('Error:', error);
            req.flash('error_msg', 'Error al cargar las evaluaciones');
            res.render('index', {
                title: 'Rockstar Quality Control',
                qcs: [],
                filters: {}
            });
        }
    }

    // Formulario de creación
    static async createForm(req, res) {
        res.render('create', {
            title: 'Nueva Evaluación',
            qc: null
        });
    }

    // Formulario de edición
    static async editForm(req, res) {
        try {
            const { id } = req.params;
            const qc = await QualityControl.findById(id);

            if (!qc) {
                req.flash('error_msg', 'Evaluación no encontrada');
                return res.redirect('/');
            }

            res.render('edit', {
                title: 'Editar Evaluación',
                qc
            });
        } catch (error) {
            console.error('Error:', error);
            req.flash('error_msg', 'Error al cargar la evaluación');
            res.redirect('/');
        }
    }

    // Ver detalle
    static async view(req, res) {
        try {
            const { id } = req.params;
            const qc = await QualityControl.findById(id);

            if (!qc) {
                req.flash('error_msg', 'Evaluación no encontrada');
                return res.redirect('/');
            }

            res.render('view', {
                title: 'Detalle de Evaluación',
                qc
            });
        } catch (error) {
            console.error('Error:', error);
            req.flash('error_msg', 'Error al cargar la evaluación');
            res.redirect('/');
        }
    }

    // Crear evaluación
    static async create(req, res) {
        try {
            const data = ViewController.parseFormData(req.body);
            await QualityControl.create(data);

            req.flash('success_msg', 'Evaluación creada exitosamente');
            res.redirect('/');
        } catch (error) {
            console.error('Error:', error);
            req.flash('error_msg', 'Error al crear la evaluación');
            res.redirect('/create');
        }
    }

    // Actualizar evaluación
    static async update(req, res) {
        try {
            const { id } = req.params;
            const data = ViewController.parseFormData(req.body);
            await QualityControl.update(id, data);

            req.flash('success_msg', 'Evaluación actualizada exitosamente');
            res.redirect(`/view/${id}`);
        } catch (error) {
            console.error('Error:', error);
            req.flash('error_msg', 'Error al actualizar la evaluación');
            res.redirect(`/edit/${id}`);
        }
    }

    // Eliminar evaluación
    static async delete(req, res) {
        try {
            const { id } = req.params;
            await QualityControl.delete(id);

            req.flash('success_msg', 'Evaluación eliminada exitosamente');
            res.redirect('/');
        } catch (error) {
            console.error('Error:', error);
            req.flash('error_msg', 'Error al eliminar la evaluación');
            res.redirect('/');
        }
    }

    // Helper para parsear datos del formulario
    static parseFormData(body) {
        const data = {
            fecha: body.fecha,
            evaluador: body.evaluador,
            codigo_propiedad: body.codigo_propiedad,
            observaciones: body.observaciones || ''
        };

        // Convertir checkboxes a boolean
        const checkboxFields = [
            'direccion', 'ciudad', 'estado', 'codigo_postal',
            'precio', 'habitaciones', 'banos', 'area', 'tipo_propiedad', 'comentarios_propiedad',
            'precio_renta', 'bonos', 'comisiones', 'terminos', 'disponibilidad',
            'lockbox', 'instrucciones', 'contacto_agente'
        ];

        checkboxFields.forEach(field => {
            data[field] = body[field] === 'on' || body[field] === 'true';
        });

        // Evaluación técnica
        ['rs1', 'rs2', 'rs3', 'rs4'].forEach(rs => {
            ['formulas', 'filtros', 'link', 'formato', 'valores', 'celdas', 'errores'].forEach(field => {
                const key = `${rs}_${field}`;
                data[key] = body[key] === 'on' || body[key] === 'true';
            });
        });

        return data;
    }
}

module.exports = ViewController;