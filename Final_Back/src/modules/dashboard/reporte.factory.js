const PDFDocument = require('pdfkit');

class ReportePDF {
  generar(datos) {
    const doc = new PDFDocument({ margin: 50 });
    doc.fontSize(18).text('TallerPro — Reporte mensual', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Periodo: ${datos.mes}/${datos.anio}`);
    doc.moveDown();

    if (!datos.servicios?.length) {
      doc.text('Sin servicios registrados en este periodo.');
      doc.end();
      return doc;
    }

    for (const s of datos.servicios) {
      doc
        .fontSize(10)
        .text(
          `#${s.id} | ${s.clienteNombre} | ${s.marca} ${s.modelo} | ${s.tipoServicio} | $${Number(s.costoTotal).toFixed(2)} | ${s.estado}`
        );
    }

    doc.end();
    return doc;
  }
}

class ReporteTicket {
  generar(datos) {
    return {
      titulo: 'Ticket TallerPro',
      periodo: { mes: datos.mes, anio: datos.anio },
      items: (datos.servicios || []).map((s) => ({
        id: s.id,
        cliente: s.clienteNombre,
        bicicleta: `${s.marca} ${s.modelo}`,
        servicio: s.tipoServicio,
        total: s.costoTotal,
        estado: s.estado,
        fecha: s.fecha,
      })),
      totalGeneral: (datos.servicios || []).reduce(
        (sum, s) => sum + Number(s.costoTotal),
        0
      ),
    };
  }
}

class ReporteFactory {
  static crear(tipo) {
    if (tipo === 'pdf') return new ReportePDF();
    if (tipo === 'ticket') return new ReporteTicket();
    throw new Error('Tipo de reporte no soportado');
  }
}

module.exports = { ReporteFactory, ReportePDF, ReporteTicket };
