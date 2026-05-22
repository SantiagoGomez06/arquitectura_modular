const dashboardService = require('./dashboard.service');
const { ReporteFactory } = require('./reporte.factory');

const resumen = async (req, res, next) => {
  try {
    const { mes, anio } = req.query;
    const result = await dashboardService.obtenerResumen(mes, anio);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const reportePdf = async (req, res, next) => {
  try {
    const { mes, anio } = req.query;
    const datos = await dashboardService.obtenerDatosReporte(mes, anio);
    const reporte = ReporteFactory.crear('pdf');
    const doc = reporte.generar(datos);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="reporte-${anio}-${mes}.pdf"`
    );
    doc.pipe(res);
  } catch (err) {
    next(err);
  }
};

module.exports = { resumen, reportePdf };
