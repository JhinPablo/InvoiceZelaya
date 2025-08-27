import { saveInvoice } from './invoice.js';

export function renderForm() {
    fetch('components/form.html')
        .then(res => res.text())
        .then(html => {
            document.getElementById('app').innerHTML = html;
            document.getElementById('invoiceForm').addEventListener('submit', function(e) {
                e.preventDefault();
                const formData = new FormData(this);
                const data = Object.fromEntries(formData.entries());
                saveInvoice(data);
            });
            document.getElementById('volverDashboard').onclick = () => {
                window.renderDashboard();
            };
        });
}
