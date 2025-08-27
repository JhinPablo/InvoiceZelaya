document.addEventListener('DOMContentLoaded', function() {
import { renderDashboard } from './dashboard.js';
import { renderForm } from './driver.js';

document.addEventListener('DOMContentLoaded', function() {
    renderLanding();
});

function renderLanding() {
    fetch('components/landing.html')
        .then(res => res.text())
        .then(html => {
            document.getElementById('app').innerHTML = html;
            document.getElementById('goToDashboard').onclick = () => window.renderDashboard();
            document.getElementById('goToForm').onclick = () => window.renderForm();
        });
}

// Exponer funciones globalmente para navegación
window.renderDashboard = renderDashboard;
window.renderForm = renderForm;
window.renderInvoiceEditor = renderInvoiceEditor;
