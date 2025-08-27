// Componente landing mejorado
export function renderLanding() {
    document.getElementById('app').innerHTML = `
        <section class="landing-modern">
            <h1>InvoiceZelaya CRM Trucking</h1>
            <p>Gestione sus invoices y conductores de manera sencilla y profesional.</p>
            <div class="landing-menu">
                <button onclick="window.navigate('#dashboard')">Dashboard</button>
                <button onclick="window.navigate('#form')">Crear Invoice</button>
            </div>
        </section>
    `;
}
