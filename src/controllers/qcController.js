const QualityControl = require('../models/QualityControl');
const ExcelService = require('../services/excelService');
const PDFService = require('../services/pdfService');

class QCController {
    // Crear nuevo control de calidad
    static async create(req, res) {
        try {
            const data = req.body;
            const qc = await QualityControl.create(data);
            res.status(201).json({
                success: true,
                message: 'Control de calidad creado exitosamente',
                data: qc
            });
        } catch (error) {
            console.error('Error creating QC:', error);
            res.status(500).json({
                success: false,
                message: 'Error al crear el control de calidad',
                error: error.message
            });
        }
    }

    // Obtener todos los controles
    static async getAll(req, res) {
        try {
            const filters = req.query;
            const qcs = await QualityControl.findAll(filters);
            res.json({
                success: true,
                count: qcs.length,
                data: qcs
            });
        } catch (error) {
            console.error('Error fetching QCs:', error);
            res.status(500).json({
                success: false,
                message: 'Error al obtener los controles de calidad',
                error: error.message
            });
        }
    }

    // Obtener un control por ID
    static async getById(req, res) {
        try {
            const { id } = req.params;
            const qc = await QualityControl.findById(id);

            if (!qc) {
                return res.status(404).json({
                    success: false,
                    message: 'Control de calidad no encontrado'
                });
            }

            res.json({
                success: true,
                data: qc
            });
        } catch (error) {
            console.error('Error fetching QC:', error);
            res.status(500).json({
                success: false,
                message: 'Error al obtener el control de calidad',
                error: error.message
            });
        }
    }

    // Actualizar control de calidad
    static async update(req, res) {
        try {
            const { id } = req.params;
            const data = req.body;
            const qc = await QualityControl.update(id, data);

            res.json({
                success: true,
                message: 'Control de calidad actualizado exitosamente',
                data: qc
            });
        } catch (error) {
            console.error('Error updating QC:', error);
            res.status(500).json({
                success: false,
                message: 'Error al actualizar el control de calidad',
                error: error.message
            });
        }
    }

    // Eliminar control de calidad
    static async delete(req, res) {
        try {
            const { id } = req.params;
            await QualityControl.delete(id);

            res.json({
                success: true,
                message: 'Control de calidad eliminado exitosamente'
            });
        } catch (error) {
            console.error('Error deleting QC:', error);
            res.status(500).json({
                success: false,
                message: 'Error al eliminar el control de calidad',
                error: error.message
            });
        }
    }

    // Generar Excel
    static async generateExcel(req, res) {
        try {
            const { id } = req.params;
            const qc = await QualityControl.findById(id);

            if (!qc) {
                return res.status(404).json({
                    success: false,
                    message: 'Control de calidad no encontrado'
                });
            }

            const workbook = await ExcelService.generateExcel(qc);

            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.setHeader('Content-Disposition', `attachment; filename=Rockstar_Quality_Control_${qc.codigo_propiedad}.xlsx`);

            await workbook.xlsx.write(res);
            res.end();
        } catch (error) {
            console.error('Error generating Excel:', error);
            res.status(500).json({
                success: false,
                message: 'Error al generar el archivo Excel',
                error: error.message
            });
        }
    }

    // Generar PDF
    static async generatePDF(req, res) {
        try {
            const { id } = req.params;
            const qc = await QualityControl.findById(id);

            if (!qc) {
                return res.status(404).json({
                    success: false,
                    message: 'Control de calidad no encontrado'
                });
            }

            const pdfBuffer = await PDFService.generatePDF(qc);

            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `attachment; filename=Rockstar_Quality_Control_${qc.codigo_propiedad}.pdf`);

            res.send(pdfBuffer);
        } catch (error) {
            console.error('Error generating PDF:', error);
            res.status(500).json({
                success: false,
                message: 'Error al generar el archivo PDF',
                error: error.message
            });
        }
    }
}

module.exports = QCController;