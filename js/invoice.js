import { exportInvoiceToPDF } from './pdf.js';

export function saveInvoice(data) {
    // Guardar en localStorage
    let invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    invoices.push({ ...data, date: new Date().toISOString() });
    localStorage.setItem('invoices', JSON.stringify(invoices));

    // Mostrar la vista de invoice
    fetch('components/invoice.html')
        .then(res => res.text())
        .then(html => {
            document.getElementById('app').innerHTML = html;
            document.getElementById('invoiceView').style.display = 'block';
            document.getElementById('invoiceData').innerHTML = renderInvoiceData(data);
            document.getElementById('exportPDF').onclick = () => {
                exportInvoiceToPDF(document.getElementById('invoiceView'));
            };
            document.getElementById('volver').onclick = () => {
                window.location.reload();
            };
        });
}

function renderInvoiceData(data) {
    return `
        <strong>Conductor:</strong> ${data.driver}<br>
        <strong>Dirección de Shipment:</strong> ${data.shipment_address}<br>
        <strong>Horario de Entrega:</strong> ${data.delivery_time}<br>
        <strong>Tipo de Entrega:</strong> ${data.delivery_type}<br>
        <strong>Tipo de Mercancía:</strong> ${data.merchandise_type}<br>
        <strong>Fecha de creación:</strong> ${(new Date()).toLocaleString()}<br>
    `;
}
