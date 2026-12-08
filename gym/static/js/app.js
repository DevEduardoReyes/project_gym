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

document.getElementById('ingresos-planes').addEventListener('click', async () => {
    try {
        const datos = await apiGet('ingresos-planes/');

        const tabla = construirTabla([
            { titulo: 'ID Plan', campo: 'id_plan' },
            { titulo: 'Tipo de plan', campo: 'tipo_plan' },
            { titulo: 'Jornada', campo: 'jornada' },
            { titulo: 'Número de pagos', campo: 'num_pagos' },
            { titulo: 'Ingresos totales', campo: 'ingresos_totales' }
        ], datos.planes);

        abrirModal('Ingresos por plan', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});


document.getElementById('planes-mas-contratados').addEventListener('click', async () => {
    
    try {
        const datos = await apiGet('planes-contratados/');

        const tabla = construirTabla([
            { titulo: 'ID Plan', campo: 'id_plan' },
            { titulo: 'Tipo de plan', campo: 'tipo_plan' },
            { titulo: 'Jornada', campo: 'jornada' },
            { titulo: 'Número de pagos', campo: 'total_contrataciones' },
        ], datos.planes);

        abrirModal('Planes mas contratados', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});  


document.getElementById('membresias-por-vencer').addEventListener('click', async () => {
    
    try {
        const datos = await apiGet('membresias-por-vencer/');

        const tabla = construirTabla([
            { titulo: 'ID Cliente', campo: 'id_cliente' },
            { titulo: 'Tipo de plan', campo: 'tipo_plan' },
            { titulo: 'Nombre', campo: 'nombre' },
            { titulo: 'Telefono', campo: 'telefono' },
            { titulo: 'Fecha de vencimiento', campo: 'fecha_vencimiento'},
            { titulo: 'Dias restantes', campo: 'dias_restantes'}
        ], datos.membresias);

        abrirModal('Membresias por vencer', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});  


document.getElementById('ventas').addEventListener('click', async () => {
    
    try {
        const datos = await apiGet('ventas/');

        const tabla = construirTabla([
            { titulo: 'ID Cliente', campo: 'id_cliente' },
            { titulo: 'ID Venta', campo: 'id_venta' },
            { titulo: 'Nombre', campo: 'nombre' },
            { titulo: 'Subtotal', campo: 'subtotal_venta' },
            { titulo: 'Cantidad de articulos', campo: 'total_articulos'},
            { titulo: 'Fecha', campo: 'fecha'}
        ], datos.ventas);

        abrirModal('Ventas', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});  

document.getElementById('planes').addEventListener('click', async () => {
    
    try {
        const datos = await apiGet('planes/');

        const tabla = construirTabla([
            { titulo: 'Plan Num', campo: 'id_plan' },
            { titulo: 'Informacion', campo: 'informacion_plan' },
            { titulo: 'Mensualidad', campo: 'mensualidad' },
            { titulo: 'Jornada', campo: 'jornada' },
            { titulo: 'Tipo de plan', campo: 'tipo_plan'}
        ], datos.planes);

        abrirModal('Planes', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});  

document.getElementById('productos').addEventListener('click', async () => {
    
    try {
        const datos = await apiGet('productos/');

        const tabla = construirTabla([
            { titulo: 'ID Producto', campo: 'id_producto' },
            { titulo: 'Nombre', campo: 'nombre' },
            { titulo: 'Precio unitario', campo: 'precio_unitario' },
            { titulo: 'Descripción', campo: 'descripcion' },
            { titulo: 'Existencias', campo: 'existencias' }
        ], datos.productos);
        
        abrirModal('Productos', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});  

document.getElementById('entrenadores').addEventListener('click', async () => {
    
    try {
        const datos = await apiGet('entrenadores/');

        const tabla = construirTabla([
            { titulo: 'ID Entrenador', campo: 'id_entrenador' },
            { titulo: 'Nombre', campo: 'nombre' },
            { titulo: 'DNI', campo: 'dni' },
            { titulo: 'Teléfono', campo: 'telefono' }
        ], datos.entrenadores);
        
        abrirModal('Entrenadores', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});  

document.getElementById('clientes').addEventListener('click', async () => {
    
    try {
        const datos = await apiGet('clientes/');

        const tabla = construirTabla([
            { titulo: 'ID Cliente', campo: 'id_cliente' },
            { titulo: 'Nombre', campo: 'nombre' },
            { titulo: 'DNI', campo: 'dni' },
            { titulo: 'RTN', campo: 'rtn' },
            { titulo: 'Teléfono', campo: 'telefono' },
            { titulo: 'ID Entrenador', campo: 'id_entrenador' },
            { titulo: 'Entrenador', campo: 'entrenador' }
        ], datos.clientes);
        
        abrirModal('Clientes', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});  


document.getElementById('ejercicios').addEventListener('click', async () => {
    
    try {
        const datos = await apiGet('ejercicios/');

        const tabla = construirTabla([
            { titulo: 'ID Ejercicio', campo: 'id_ejercicio' },
            { titulo: 'Nombre del ejercicio', campo: 'nombre_ejercicio' },
            { titulo: 'Descripción', campo: 'descripcion' },
            { titulo: 'Duración', campo: 'duracion' }
        ], datos.ejercicios);
        
        abrirModal('Ejercicios', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});  



document.getElementById('rutinas').addEventListener('click', async () => {
    
    try {
        const datos = await apiGet('rutinas/');

        const tabla = construirTabla([
            { titulo: 'ID Rutina', campo: 'id_rutina' },
            { titulo: 'Tiempo', campo: 'tiempo' },
            { titulo: 'Días', campo: 'dias' },
            { titulo: 'ID Entrenador', campo: 'id_entrenador' },
            { titulo: 'Entrenador', campo: 'entrenador' }
        ], datos.rutinas);
        
        abrirModal('Rutinas', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});  




document.getElementById('productos-mas-vendidos').addEventListener('click', async () => {
    
    try {
        const datos = await apiGet('productos-vendidos/');

        const tabla = construirTabla([
            { titulo: 'ID Producto', campo: 'id_producto' },
            { titulo: 'Nombre', campo: 'nombre' },
            { titulo: 'Unidades vendidas', campo: 'unidades_vendidas' },
            { titulo: 'Ingresos', campo: 'ingresos' }
        ], datos.productos);
        
        abrirModal('Productos con mas ventas', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});  



document.getElementById('entrenadores-mas-clientes').addEventListener('click', async () => {
    
    try {
        const datos = await apiGet('entrenadores-clientes/');

        const tabla = construirTabla([
            { titulo: 'ID Entrenador', campo: 'id_entrenador' },
            { titulo: 'Nombre', campo: 'nombre' },
            { titulo: 'Total de clientes', campo: 'total_clientes' }
        ], datos.entrenadores);
        
        abrirModal('Entrenadores con mas clientes', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});  



document.getElementById('clientes-mas-asistencia').addEventListener('click', async () => {
    
    try {
        const datos = await apiGet('clientes-asistencia/');

        const tabla = construirTabla([
            { titulo: 'ID Cliente', campo: 'id_cliente' },
            { titulo: 'Nombre', campo: 'nombre' },
            { titulo: 'Asistencias', campo: 'asistencias' },
            { titulo: 'Ausencias', campo: 'ausencias' }
        ], datos.clientes);
        
        abrirModal('Clientes con mas asistencias', tabla);

    } catch (error) {
        abrirModal('Error', `<p>${esc(error.message)}</p>`);
    }
});  
