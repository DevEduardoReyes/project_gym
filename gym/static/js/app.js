const API_URL = '/api/';

async function apiGet(ruta, params = {}) {
    const query = new URLSearchParams(params).toString();
    const url = `${API_URL}${ruta}${query ? '?' + query : ''}`;

    const respuesta = await fetch(url);
    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(datos.error || 'Error en la petición');
    }

    return datos;
}


const modal = document.getElementById('modal');
const modalTitulo = document.getElementById('modal-titulo');
const modalCuerpo = document.getElementById('modal-cuerpo');

function abrirModal(titulo, contenidoHTML) {
    modalTitulo.textContent = titulo;
    modalCuerpo.innerHTML = contenidoHTML;
    modal.classList.add('abierto');
}


function cerrarModal() {
    modal.classList.remove('abierto');
}

function esc(valor) {
    return String(valor ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
}

function construirTabla(columnas, filas) {

    if (filas.length === 0) {
        return '<p>No hay datos para mostrar.</p>';
    }

    const encabezado = columnas.map(c =>
        `<th>${esc(c.titulo)}</th>`
    ).join('');

    const cuerpo = filas.map(fila =>
        '<tr>' +
        columnas.map(c =>
            `<td>${esc(fila[c.campo])}</td>`
        ).join('') +
        '</tr>'
    ).join('');

    return `
        <table>
            <thead>
                <tr>${encabezado}</tr>
            </thead>
            <tbody>
                ${cuerpo}
            </tbody>
        </table>
    `;
}

document.getElementById('membresias').addEventListener('click', async () => {
    try {
        const datos = await apiGet('membresias/', {
            estado: 'activa'
        });

        const tabla = construirTabla([
            { titulo: 'ID', campo: 'id_membresia' },
            { titulo: 'Fecha inicio', campo: 'fecha_inicio' },
            { titulo: 'Vencimiento', campo: 'fecha_vencimiento' },
            { titulo: 'Estado', campo: 'estado' }
        ], datos.membresias);

        abrirModal('Membresías activas', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});


document.getElementById('membresias-vencidas').addEventListener('click', async () => {
    try {
        const datos = await apiGet('membresias/', {
            estado: 'vencida'
        });

        const tabla = construirTabla([
            { titulo: 'ID', campo: 'id_membresia' },
            { titulo: 'Fecha inicio', campo: 'fecha_inicio' },
            { titulo: 'Vencimiento', campo: 'fecha_vencimiento' },
            { titulo: 'Estado', campo: 'estado' }
        ], datos.membresias);

        abrirModal('Membresías vencidas', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});

document.getElementById('modal-cerrar').addEventListener('click', cerrarModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        cerrarModal();
    }
});