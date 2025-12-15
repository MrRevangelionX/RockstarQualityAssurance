const PDFDocument = require('pdfkit');

class PDFService {
    static async generatePDF(data) {
        return new Promise((resolve, reject) => {
            const doc = new PDFDocument({
                size: 'LETTER',
                margins: { top: 40, bottom: 40, left: 40, right: 40 }
            });

            const chunks = [];
            doc.on('data', chunk => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));
            doc.on('error', reject);

            // Header
            doc.fillColor('#2c3e50')
                .rect(40, 40, 535, 60)
                .fill();

            doc.fillColor('white')
                .fontSize(18)
                .font('Helvetica-Bold')
                .text('ROCKSTAR QUALITY CONTROL FORM', 40, 55, { align: 'center', width: 535 })
                .fontSize(14)
                .text('FORMULARIO DE CONTROL DE CALIDAD ROCKSTAR', 40, 75, { align: 'center', width: 535 });

            doc.fillColor('black');
            let y = 120;

            // Información general
            doc.fontSize(10).font('Helvetica-Bold');
            doc.text(`Fecha / Date: `, 40, y);
            doc.font('Helvetica').text(data.fecha, 150, y);
            doc.font('Helvetica-Bold').text(`Evaluador / Evaluator: `, 320, y);
            doc.font('Helvetica').text(data.evaluador, 470, y);

            y += 20;
            doc.font('Helvetica-Bold').text(`Código / Property Code: `, 40, y);
            doc.font('Helvetica').text(data.codigo_propiedad, 200, y);

            y += 30;

            // Secciones
            y = this.addPDFSection(doc, y, '1. DATOS DE UBICACIÓN / LOCATION DATA (15%)', [
                ['Dirección / Full Address:', data.direccion],
                ['Ciudad / City:', data.ciudad],
                ['Estado / State:', data.estado],
                ['Código Postal / ZIP:', data.codigo_postal]
            ], `Score: ${data.score_ubicacion}%`);

            y = this.addPDFSection(doc, y, '2. INFORMACIÓN DE LA PROPIEDAD / PROPERTY INFORMATION (40%)', [
                ['Precio / Price:', data.precio],
                ['Habitaciones / Bedrooms:', data.habitaciones],
                ['Baños / Bathrooms:', data.banos],
                ['Área / Area:', data.area],
                ['Tipo / Type:', data.tipo_propiedad],
                ['Comentarios / Comments:', data.comentarios_propiedad]
            ], `Score: ${data.score_propiedad}%`);

            if (y > 650) {
                doc.addPage();
                y = 40;
            }

            y = this.addPDFSection(doc, y, '3. INFORMACIÓN COMERCIAL / COMMERCIAL INFORMATION (25%)', [
                ['Precio Renta/Venta:', data.precio_renta],
                ['Bonos:', data.bonos],
                ['Comisiones:', data.comisiones],
                ['Términos:', data.terminos],
                ['Disponibilidad:', data.disponibilidad]
            ], `Score: ${data.score_comercial}%`);

            y = this.addPDFSection(doc, y, '4. SEGURIDAD Y ACCESO / SECURITY & ACCESS (20%)', [
                ['Código Lockbox:', data.lockbox],
                ['Instrucciones:', data.instrucciones],
                ['Contacto Agente:', data.contacto_agente]
            ], `Score: ${data.score_seguridad}%`);

            if (y > 600) {
                doc.addPage();
                y = 40;
            }

            // Evaluación Técnica
            doc.fillColor('#3498db').rect(40, y, 535, 25).fill();
            doc.fillColor('white').fontSize(12).font('Helvetica-Bold')
                .text('5. EVALUACIÓN TÉCNICA / TECHNICAL EVALUATION', 40, y + 8, { width: 535, align: 'center' });

            y += 35;
            doc.fillColor('black').fontSize(9);

            const techCriteria = [
                ['Fórmulas / Formulas', 'formulas'],
                ['Filtros / Filters', 'filtros'],
                ['Link / Link', 'link'],
                ['Formato / Format', 'formato'],
                ['Valores / Values', 'valores'],
                ['Celdas / Cells', 'celdas'],
                ['Errores / Errors', 'errores']
            ];

            doc.font('Helvetica-Bold');
            doc.text('Criterio', 40, y);
            doc.text('RS1', 280, y, { width: 40, align: 'center' });
            doc.text('RS2', 340, y, { width: 40, align: 'center' });
            doc.text('RS3', 400, y, { width: 40, align: 'center' });
            doc.text('RS4', 460, y, { width: 40, align: 'center' });

            y += 20;
            doc.font('Helvetica');

            techCriteria.forEach(([label, field]) => {
                doc.text(label, 40, y, { width: 230 });
                doc.text(data[`rs1_${field}`] ? '✓' : '✗', 280, y, { width: 40, align: 'center' });
                doc.text(data[`rs2_${field}`] ? '✓' : '✗', 340, y, { width: 40, align: 'center' });
                doc.text(data[`rs3_${field}`] ? '✓' : '✗', 400, y, { width: 40, align: 'center' });
                doc.text(data[`rs4_${field}`] ? '✓' : '✗', 460, y, { width: 40, align: 'center' });
                y += 18;
            });

            y += 10;

            if (y > 650) {
                doc.addPage();
                y = 40;
            }

            // Resultado Final
            doc.fillColor('#27ae60').rect(40, y, 535, 25).fill();
            doc.fillColor('white').fontSize(12).font('Helvetica-Bold')
                .text('RESULTADO FINAL / FINAL RESULT', 40, y + 8, { width: 535, align: 'center' });

            y += 35;
            doc.fillColor('black').fontSize(11);

            doc.font('Helvetica-Bold').text('% Total Obtenido / Total Score:', 40, y);
            doc.fontSize(20).fillColor('#27ae60').text(`${data.score_total}%`, 300, y);

            y += 30;
            doc.fillColor('black').fontSize(11);
            doc.font('Helvetica-Bold').text('Nivel de Calidad / Quality Level:', 40, y);
            doc.fontSize(14).text(data.nivel_calidad, 300, y);

            y += 25;
            doc.fontSize(11);
            doc.font('Helvetica-Bold').text('Cumplimiento Técnico / Technical Compliance:', 40, y);
            doc.font('Helvetica').text(data.cumplimiento_tecnico ? 'Sí / Yes' : 'No', 300, y);

            y += 25;
            doc.font('Helvetica-Bold').text('Observaciones / Comments:', 40, y);
            y += 15;
            doc.font('Helvetica').text(data.observaciones || 'N/A', 40, y, { width: 535 });

            doc.end();
        });
    }

    static addPDFSection(doc, y, title, items, score) {
        doc.fillColor('#3498db').rect(40, y, 535, 25).fill();
        doc.fillColor('white').fontSize(11).font('Helvetica-Bold')
            .text(title, 40, y + 8, { width: 535, align: 'center' });

        y += 30;
        doc.fillColor('black').fontSize(10);

        items.forEach(([label, value]) => {
            doc.font('Helvetica-Bold').text(label, 40, y, { width: 250 });
            doc.font('Helvetica').fillColor(value ? 'green' : 'red')
                .text(value ? '✓ SÍ / YES' : '✗ NO', 300, y, { width: 275 });
            y += 18;
            doc.fillColor('black');
        });

        doc.fillColor('#d5dbdb').rect(40, y, 535, 20).fill();
        doc.fillColor('black').fontSize(10).font('Helvetica-Bold')
            .text(score, 40, y + 5, { width: 535, align: 'right' });

        return y + 30;
    }
}

module.exports = PDFService;