const PDFDocument = require('pdfkit');
const fs = require('fs');

const generateAttendancePDF = (data, outputPath) => {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(outputPath));
  doc.text(`Constancia de Asistencia: ${data.nombre}`);
  doc.end();
};

module.exports = { generateAttendancePDF };
