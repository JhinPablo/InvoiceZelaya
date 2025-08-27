// Dashboard con datos simulados y filtrado por conductor
const fakeDrivers = [
    { name: 'Juan Perez', earnings: 12000, debt: 2000, profile: 'Conductor senior, 5 años de experiencia.' },
    { name: 'Maria Lopez', earnings: 9500, debt: 1500, profile: 'Especialista en rutas largas.' },
    { name: 'Carlos Ruiz', earnings: 8000, debt: 500, profile: 'Conductor junior, 1 año de experiencia.' }
];

export function renderDashboard() {
    fetch('components/dashboard.html')
        .then(res => res.text())
        .then(html => {
            document.getElementById('app').innerHTML = html;
            const select = document.getElementById('filterDriver');
            fakeDrivers.forEach((d, i) => {
                const opt = document.createElement('option');
                opt.value = i;
                opt.textContent = d.name;
                select.appendChild(opt);
            });
            select.onchange = () => showStats(select.value);
            showStats(0);
            document.getElementById('goToForm').onclick = () => {
                window.renderForm();
            };
        });
}

function showStats(idx) {
    const d = fakeDrivers[idx];
    document.getElementById('earnings').textContent = d.earnings;
    document.getElementById('debt').textContent = d.debt;
    document.getElementById('driverProfile').innerHTML = `<strong>Perfil:</strong> ${d.profile}`;
}
