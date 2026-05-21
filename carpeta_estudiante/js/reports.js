const AgroReports = (() => {
  function buildReport(state) {
    const stats = state.stats || { total: 0, ok: 0, warning: 0, error: 0, integrity: 0 };
    const lines = [];
    lines.push('REPORTE DE INTEGRIDAD DE DATOS');
    lines.push('=================================');
    lines.push(`Fecha de generacion: ${new Date().toLocaleString()}`);
    lines.push('');
    lines.push(`Total de registros: ${stats.total}`);
    lines.push(`Registros validos: ${stats.ok}`);
    lines.push(`Advertencias: ${stats.warning}`);
    lines.push(`Errores: ${stats.error}`);
    lines.push(`Porcentaje de integridad: ${stats.integrity}%`);
    lines.push('');
    lines.push('Hallazgos principales:');

    const findings = state.findings || [];
    if (findings.length === 0) {
      lines.push('- No hay hallazgos registrados.');
    } else {
      findings.slice(0, 30).forEach((finding) => {
        lines.push(`- [${finding.status.toUpperCase()}] ${finding.source} fila ${finding.row}: ${finding.message}`);
      });
    }

    lines.push('');
    // TODO-ESTUDIANTE-07: Agrega una conclusion tecnica al reporte.
    lines.push('CONCLUSION TECNICA:');
    lines.push('Se concluye que el set de datos evaluado requiere un proceso de depuracion en origen.');
    lines.push('Los errores de tipo de dato y valores negativos impactan la integridad del balance general.');
    lines.push('Se recomienda establecer restricciones en los formularios de captura para mitigar redundancias.');
    return lines.join('\n');
  }

  function downloadTextReport(content, filename = 'reporte_integridad.txt') {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  function downloadPdfReport(content, filename = 'reporte_integridad.pdf') {
    // TODO-ESTUDIANTE-08:
    // Esta funcion depende de jsPDF. Revisa en consola si window.jspdf existe.
    // Completa la generacion del PDF usando window.jspdf.jsPDF.
    if (window.jspdf && window.jspdf.jsPDF) {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      
      // Separar el contenido por saltos de linea para escribir fila por fila
      const lines = content.split('\n');
      let y = 10;
      const pageHeight = doc.internal.pageSize.height;

      lines.forEach((line) => {
        if (y > pageHeight - 15) {
          doc.addPage();
          y = 10;
        }
        doc.text(line, 10, y);
        y += 7;
      });

      doc.save(filename);
    } else {
      alert('Error: La libreria jsPDF no se encuentra cargada correctamente en el navegador.');
    }
  }

  return { buildReport, downloadTextReport, downloadPdfReport };
})();