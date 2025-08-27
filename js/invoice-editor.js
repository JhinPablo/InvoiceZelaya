// Lógica para el editor de invoice profesional
import { exportInvoiceToPDF } from './pdf.js';

export function renderInvoiceEditor(data = null) {
    fetch('components/invoice-editor.html')
        .then(res => res.text())
        .then(html => {
            document.getElementById('app').innerHTML = html;
            setupInvoiceEditor();
        });
}

function setupInvoiceEditor() {
    // Logo upload
    const logoInput = document.getElementById('logoInput');
    const logoPreview = document.getElementById('logoPreview');
    logoInput.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                logoPreview.innerHTML = `<img src='${e.target.result}' style='max-width:90px;max-height:90px;border-radius:8px;'/>`;
            };
            reader.readAsDataURL(file);
        }
    });


    // Nueva tabla dinámica: DATE, Product/Service, Description, Rate
    const tableBody = document.getElementById('invoiceTableBody');
    const invoiceTotal = document.getElementById('invoiceTotal');
    document.getElementById('addRow').onclick = () => {
        const rowCount = tableBody.rows.length + 1;
        const row = tableBody.insertRow();
        row.innerHTML = `
            <td>${rowCount}</td>
            <td><input type="date" class="table-input" /></td>
            <td>
                <select class="table-input product-select">
                    <option value="trucking">Trucking</option>
                </select>
                <button type="button" class="add-product">+</button>
            </td>
            <td><input type="text" class="table-input" /></td>
            <td><input type="number" min="0" value="0" class="table-input rate-input" /></td>
            <td><button type="button" class="remove-row">🗑️</button></td>
        `;
        setupRowEvents(row);
        updateInvoiceTotal();
    };
    // Eventos para filas existentes
    Array.from(tableBody.rows).forEach(setupRowEvents);
    updateInvoiceTotal();

    // Función para actualizar el total
    function updateInvoiceTotal() {
        let total = 0;
        Array.from(tableBody.querySelectorAll('.rate-input')).forEach(input => {
            total += Number(input.value) || 0;
        });
        invoiceTotal.textContent = total.toFixed(2);
    }

    // Guardar y exportar
    document.getElementById('saveInvoice').onclick = () => {
        alert('Funcionalidad de guardado en desarrollo.');
    };
    document.getElementById('exportPDF').onclick = () => {
        exportInvoiceToPDF(document.querySelector('.invoice-editor'));
    };
}

function setupRowEvents(row) {
    row.querySelector('.remove-row').onclick = () => {
        row.remove();
        updateInvoiceTotal();
        // Recalcular numeración
        Array.from(tableBody.rows).forEach((r, i) => r.cells[0].textContent = i + 1);
    };
    // Agregar producto personalizado
    row.querySelector('.add-product').onclick = () => {
        const select = row.querySelector('.product-select');
        const newOption = prompt('Ingrese el nombre del nuevo producto o servicio:');
        if (newOption) {
            const opt = document.createElement('option');
            opt.value = newOption.toLowerCase();
            opt.textContent = newOption;
            select.appendChild(opt);
            select.value = newOption.toLowerCase();
        }
    };
    // Actualizar total al cambiar rate
    row.querySelector('.rate-input').oninput = updateInvoiceTotal;
}

function updateTotals() {
    const tableBody = document.getElementById('invoiceTableBody');
    let subtotal = 0;
    Array.from(tableBody.rows).forEach(row => {
        const qty = Number(row.querySelector('.qty-input').value) || 0;
        const price = Number(row.querySelector('.price-input').value) || 0;
        const total = qty * price;
        row.querySelector('.row-total').textContent = total.toFixed(2);
        subtotal += total;
    });
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('total').textContent = subtotal.toFixed(2);
}
