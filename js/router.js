// Router SPA simple para InvoiceZelaya

import { renderLanding } from './landing.js';
import { renderDashboard } from './dashboard.js';
import { renderForm } from './driver.js';
import { renderInvoiceEditor } from './invoice-editor.js';

export function navigate(route) {
    window.location.hash = route;
    renderRoute(route);
}

export function renderRoute(route) {
    switch(route) {
        case '#dashboard':
            renderDashboard();
            break;
        case '#form':
            renderForm();
            break;
        case '#invoice-editor':
            renderInvoiceEditor();
            break;
        default:
            renderLanding();
    }
}

window.addEventListener('hashchange', () => {
    renderRoute(window.location.hash);
});

// Inicialización
renderRoute(window.location.hash || '');
