const ExcelJS = require('exceljs');

class ExcelService {
    static async generateExcel(data) {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Quality Control');

        // Configurar ancho de columnas
        worksheet.columns = [
            { width: 40 },
            { width: 20 },
            { width: 40 },
            { width: 20 }
        ];

        // Header
        const headerRow = worksheet.addRow(['ROCKSTAR QUALITY CONTROL FORM']);
        headerRow.height = 30;
        worksheet.mergeCells('A1:D1');
        headerRow.getCell(1).fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF2c3e50' }
        };
        headerRow.getCell(1).font = {
            bold: true,
            size: 16,
            color: { argb: 'FFFFFFFF' }
        };
        headerRow.getCell(1).alignment = {
            vertical: 'middle',
            horizontal: 'center'
        };

        const subHeaderRow = worksheet.addRow(['FORMULARIO DE CONTROL DE CALIDAD ROCKSTAR']);
        subHeaderRow.height = 25;
        worksheet.mergeCells('A2:D2');
        subHeaderRow.getCell(1).fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF2c3e50' }
        };
        subHeaderRow.getCell(1).font = {
            bold: true,
            size: 14,
            color: { argb: 'FFFFFFFF' }
        };
        subHeaderRow.getCell(1).alignment = {
            vertical: 'middle',
            horizontal: 'center'
        };

        worksheet.addRow([]);

        // Información general
        const infoRow1 = worksheet.addRow(['Fecha / Date:', data.fecha, 'Evaluador / Evaluator:', data.evaluador]);
        const infoRow2 = worksheet.addRow(['Código de Propiedad / Property Code:', data.codigo_propiedad, '', '']);

        [infoRow1, infoRow2].forEach(row => {
            row.eachCell((cell, colNumber) => {
                if (colNumber % 2 === 1) {
                    cell.font = { bold: true };
                }
                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: 'FFecf0f1' }
                };
                cell.border = {
                    top: { style: 'thin' },
                    left: { style: 'thin' },
                    bottom: { style: 'thin' },
                    right: { style: 'thin' }
                };
            });
        });

        worksheet.mergeCells(`B${infoRow2.number}:D${infoRow2.number}`);

        worksheet.addRow([]);

        // Sección 1: Ubicación
        this.addSection(worksheet, '1. DATOS DE UBICACIÓN / LOCATION DATA (15%)', [
            ['Dirección Completa / Full Address:', data.direccion],
            ['Ciudad / City:', data.ciudad, 'Estado / State:', data.estado],
            ['Código Postal / ZIP Code:', data.codigo_postal]
        ], `Score: ${data.score_ubicacion}%`);

        // Sección 2: Propiedad
        this.addSection(worksheet, '2. INFORMACIÓN DE LA PROPIEDAD / PROPERTY INFORMATION (40%)', [
            ['Precio / Sale or Rent Price:', data.precio, 'Habitaciones / Bedrooms:', data.habitaciones],
            ['Baños / Bathrooms:', data.banos, 'Área / Total Area:', data.area],
            ['Tipo / Property Type:', data.tipo_propiedad, 'Comentarios / Comments:', data.comentarios_propiedad]
        ], `Score: ${data.score_propiedad}%`);

        // Sección 3: Comercial
        this.addSection(worksheet, '3. INFORMACIÓN COMERCIAL / COMMERCIAL INFORMATION (25%)', [
            ['Precio Renta/Venta / Monthly or Sale Price:', data.precio_renta],
            ['Bonos Aplicables / Applicable Bonuses:', data.bonos],
            ['Comisiones / Agent Commissions:', data.comisiones],
            ['Términos / Lease or Sale Terms:', data.terminos],
            ['Disponibilidad / Updated Availability:', data.disponibilidad]
        ], `Score: ${data.score_comercial}%`);

        // Sección 4: Seguridad
        this.addSection(worksheet, '4. SEGURIDAD Y ACCESO / SECURITY & ACCESS (20%)', [
            ['Código Lockbox / Lockbox Code:', data.lockbox],
            ['Instrucciones / Showing Instructions:', data.instrucciones],
            ['Contacto Agente / Agent Contact:', data.contacto_agente]
        ], `Score: ${data.score_seguridad}%`);

        // Sección 5: Evaluación Técnica
        const techRow = worksheet.addRow(['5. EVALUACIÓN TÉCNICA / TECHNICAL EVALUATION']);
        worksheet.mergeCells(`A${techRow.number}:D${techRow.number}`);
        techRow.getCell(1).fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF3498db' }
        };
        techRow.getCell(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
        techRow.getCell(1).alignment = { horizontal: 'center' };

        const techHeaderRow = worksheet.addRow(['Criterio / Criteria', 'RS1', 'RS2', 'RS3', 'RS4']);
        techHeaderRow.eachCell(cell => {
            cell.font = { bold: true };
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FFecf0f1' }
            };
            cell.alignment = { horizontal: 'center' };
            cell.border = {
                top: { style: 'thin' },
                left: { style: 'thin' },
                bottom: { style: 'thin' },
                right: { style: 'thin' }
            };
        });

        const techCriteria = [
            ['Todas las Fórmulas / All Formulas', 'formulas'],
            ['Filtros / Filters', 'filtros'],
            ['Link Activo / Active Link', 'link'],
            ['Formato / Format', 'formato'],
            ['Valores / Values', 'valores'],
            ['Celdas Protegidas / Protected Cells', 'celdas'],
            ['Sin Errores / No Errors', 'errores']
        ];

        techCriteria.forEach(([label, field]) => {
            const row = worksheet.addRow([
                label,
                data[`rs1_${field}`] ? '✓' : '✗',
                data[`rs2_${field}`] ? '✓' : '✗',
                data[`rs3_${field}`] ? '✓' : '✗',
                data[`rs4_${field}`] ? '✓' : '✗'
            ]);

            row.eachCell((cell, colNumber) => {
                if (colNumber > 1) {
                    cell.alignment = { horizontal: 'center' };
                    cell.font = { bold: true, size: 14 };
                }
                cell.border = {
                    top: { style: 'thin' },
                    left: { style: 'thin' },
                    bottom: { style: 'thin' },
                    right: { style: 'thin' }
                };
            });
        });

        worksheet.addRow([]);

        // Resultado Final
        const resultRow = worksheet.addRow(['RESULTADO FINAL / FINAL RESULT']);
        worksheet.mergeCells(`A${resultRow.number}:D${resultRow.number}`);
        resultRow.getCell(1).fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF27ae60' }
        };
        resultRow.getCell(1).font = { bold: true, size: 14, color: { argb: 'FFFFFFFF' } };
        resultRow.getCell(1).alignment = { horizontal: 'center' };

        const finalRows = [
            ['% Total Obtenido / Total Score:', `${data.score_total}%`],
            ['Nivel de Calidad / Quality Level:', data.nivel_calidad],
            ['Cumplimiento Técnico / Technical Compliance:', data.cumplimiento_tecnico ? 'Sí / Yes' : 'No']
        ];

        finalRows.forEach(([label, value]) => {
            const row = worksheet.addRow([label, value, '', '']);
            worksheet.mergeCells(`B${row.number}:D${row.number}`);
            row.getCell(1).font = { bold: true };
            row.getCell(2).font = { bold: true, size: 14 };
            row.getCell(2).fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FFf8f9fa' }
            };
            row.eachCell(cell => {
                cell.border = {
                    top: { style: 'thin' },
                    left: { style: 'thin' },
                    bottom: { style: 'thin' },
                    right: { style: 'thin' }
                };
            });
        });

        const obsRow = worksheet.addRow(['Observaciones Generales / General Comments:', data.observaciones || '', '', '']);
        worksheet.mergeCells(`B${obsRow.number}:D${obsRow.number}`);
        obsRow.getCell(1).font = { bold: true };
        obsRow.eachCell(cell => {
            cell.border = {
                top: { style: 'thin' },
                left: { style: 'thin' },
                bottom: { style: 'thin' },
                right: { style: 'thin' }
            };
        });

        return workbook;
    }

    static addSection(worksheet, title, rows, score) {
        worksheet.addRow([]);

        const titleRow = worksheet.addRow([title]);
        worksheet.mergeCells(`A${titleRow.number}:D${titleRow.number}`);
        titleRow.getCell(1).fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF3498db' }
        };
        titleRow.getCell(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
        titleRow.getCell(1).alignment = { horizontal: 'center' };

        rows.forEach(rowData => {
            const row = worksheet.addRow(rowData.map((item, i) =>
                typeof item === 'boolean' ? (item ? '✓ SÍ / YES' : '✗ NO') : item
            ));

            row.eachCell((cell, colNumber) => {
                if (colNumber % 2 === 1) {
                    cell.font = { bold: true };
                } else {
                    cell.alignment = { horizontal: 'center' };
                    cell.font = { size: 14, bold: true };
                }
                cell.border = {
                    top: { style: 'thin' },
                    left: { style: 'thin' },
                    bottom: { style: 'thin' },
                    right: { style: 'thin' }
                };
            });

            if (rowData.length === 2) {
                worksheet.mergeCells(`B${row.number}:D${row.number}`);
            }
        });

        const scoreRow = worksheet.addRow(['', '', '', score]);
        worksheet.mergeCells(`A${scoreRow.number}:C${scoreRow.number}`);
        scoreRow.getCell(1).value = title.split('(')[0].trim() + ' Score:';
        scoreRow.getCell(1).font = { bold: true };
        scoreRow.getCell(4).font = { bold: true, size: 12 };
        scoreRow.getCell(4).alignment = { horizontal: 'center' };
        scoreRow.eachCell(cell => {
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FFd5dbdb' }
            };
            cell.border = {
                top: { style: 'thin' },
                left: { style: 'thin' },
                bottom: { style: 'thin' },
                right: { style: 'thin' }
            };
        });
    }
}

module.exports = ExcelService;