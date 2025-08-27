// Utilidad para exportar invoice a PDF usando html2pdf.js
// Debes agregar html2pdf como dependencia externa en index.html

export function exportInvoiceToPDF(invoiceHtml, filename = 'invoice.pdf') {
    if (window.html2pdf) {
        // Clonar solo el contenido del invoice para exportar limpio
        const clone = invoiceHtml.cloneNode(true);
        clone.classList.add('pdf-export');
        // Crear un contenedor temporal fuera de pantalla
        const tempDiv = document.createElement('div');
        tempDiv.style.position = 'fixed';
        tempDiv.style.left = '-9999px';
        tempDiv.appendChild(clone);
        document.body.appendChild(tempDiv);
            window.scrollTo(0, 0);
            html2pdf().from(clone).set({
                margin: [0, 0, 0, 0],
                filename: filename,
                pagebreak: { mode: ['avoid-all'] },
                html2canvas: { scale: 2, useCORS: true, backgroundColor: '#fff', scrollY: 0, y: 0 },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            }).save().then(() => {
                document.body.removeChild(tempDiv);
            });
    } else {
        alert('No se encontró la librería html2pdf.');
    }
}
