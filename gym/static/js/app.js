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

//INICIO DE LOS INSERTS O REGISTROS

function formularioEntrenador() {

    const formulario = `
        <form id="form-entrenador">

            <label>Nombre:</label>
            <input type="text" name="nombre" required>

            <label>DNI:</label>
            <input type="text" name="dni" required>

            <label>Teléfono:</label>
            <input type="text" name="telefono" required>

            <button type="submit">
                Registrar entrenador
            </button>

        </form>
    `;

    abrirModal('Registrar entrenador', formulario);

    document.getElementById('form-entrenador')
        .addEventListener('submit', registrarEntrenador);
}


document.getElementById('registrar-entrenador')
    .addEventListener('click', () => {

        formularioEntrenador();

    });

async function registrarEntrenador(evento) {

    evento.preventDefault();

    const formulario = evento.target;

    const datos = {
        nombre: formulario.elements.namedItem('nombre').value,
        dni: formulario.elements.namedItem('dni').value,
        telefono: formulario.elements.namedItem('telefono').value
    };

    try {

        const respuesta = await fetch(`${API_URL}entrenadores/crear/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || 'Error al registrar entrenador');
        }

        abrirModal(
            'Registro exitoso',
            `
                <p>${esc(resultado.mensaje)}</p>
                <p>ID asignado: ${esc(resultado.id_entrenador)}</p>
            `
        );

    } catch (error) {

        abrirModal(
            'Error',
            `<p>${esc(error.message)}</p>`
        );

    }
}




function formularioCliente() {

    const formulario = `
        <form id="form-cliente">

            <label>Nombre:</label>
            <input type="text" name="nombre" required>

            <label>DNI:</label>
            <input type="text" name="dni" required>

            <label>RTN:</label>
            <input type="text" name="rtn">

            <label>Teléfono:</label>
            <input type="text" name="telefono" required>

            <label>ID Entrenador:</label>
            <input type="number" name="id_entrenador" min="1" required>

            <button type="submit">Registrar cliente</button>

        </form>
    `;

    abrirModal('Registrar cliente', formulario);

    document.getElementById('form-cliente')
        .addEventListener('submit', registrarCliente);
}


document.getElementById('registrar-cliente')
    .addEventListener('click', () => {

        formularioCliente();

    });


async function registrarCliente(evento) {

    evento.preventDefault();

    const formulario = evento.target;

    const datos = {
        nombre: formulario.elements.namedItem('nombre').value,
        dni: formulario.elements.namedItem('dni').value,
        rtn: formulario.elements.namedItem('rtn').value,
        telefono: formulario.elements.namedItem('telefono').value,
        id_entrenador: Number(formulario.elements.namedItem('id_entrenador').value)
    };

    try {

        const respuesta = await fetch(`${API_URL}clientes/crear/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || 'Error al registrar cliente');
        }

        abrirModal(
            'Registro exitoso',
            `
                <p>${esc(resultado.mensaje)}</p>
                <p>ID asignado: ${esc(resultado.id_cliente)}</p>
            `
        );

    } catch (error) {

        abrirModal(
            'Error',
            `<p>${esc(error.message)}</p>`
        );

    }
}



function formularioProducto() {

    const formulario = `
        <form id="form-producto">

            <label>Nombre:</label>
            <input type="text" name="nombre" required>

            <label>Precio unitario:</label>
            <input type="number" name="precio_unitario" min="0" step="0.01" required>

            <label>Descripción:</label>
            <textarea name="descripcion" required></textarea>

            <label>Existencias:</label>
            <input type="number" name="existencias" min="0" step="1" required>

            <button type="submit">Registrar producto</button>

        </form>
    `;

    abrirModal('Registrar producto', formulario);

    document.getElementById('form-producto')
        .addEventListener('submit', registrarProducto);
}


document.getElementById('registrar-producto')
    .addEventListener('click', () => {

        formularioProducto();

    });


async function registrarProducto(evento) {

    evento.preventDefault();

    const formulario = evento.target;

    const datos = {
        nombre: formulario.elements.namedItem('nombre').value,
        precio_unitario: Number(formulario.elements.namedItem('precio_unitario').value),
        descripcion: formulario.elements.namedItem('descripcion').value,
        existencias: Number(formulario.elements.namedItem('existencias').value)
    };

    try {

        const respuesta = await fetch(`${API_URL}productos/crear/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || 'Error al registrar producto');
        }

        abrirModal(
            'Registro exitoso',
            `
                <p>${esc(resultado.mensaje)}</p>
                <p>ID asignado: ${esc(resultado.id_producto)}</p>
            `
        );

    } catch (error) {

        abrirModal(
            'Error',
            `<p>${esc(error.message)}</p>`
        );

    }
}




function formularioEjercicio() {

    const formulario = `
        <form id="form-ejercicio">

            <label>Nombre del ejercicio:</label>
            <input type="text" name="nombre_ejercicio" required>

            <label>Descripción:</label>
            <textarea name="descripcion" required></textarea>

            <label>Duración:</label>
            <input type="text" name="duracion" required>

            <button type="submit">Registrar ejercicio</button>

        </form>
    `;

    abrirModal('Registrar ejercicio', formulario);

    document.getElementById('form-ejercicio')
        .addEventListener('submit', registrarEjercicio);
}


document.getElementById('registrar-ejercicio')
    .addEventListener('click', () => {

        formularioEjercicio();

    });


async function registrarEjercicio(evento) {

    evento.preventDefault();

    const formulario = evento.target;

    const datos = {
        nombre_ejercicio: formulario.elements.namedItem('nombre_ejercicio').value,
        descripcion: formulario.elements.namedItem('descripcion').value,
        duracion: formulario.elements.namedItem('duracion').value
    };

    try {

        const respuesta = await fetch(`${API_URL}ejercicios/crear/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || 'Error al registrar ejercicio');
        }

        abrirModal(
            'Registro exitoso',
            `
                <p>${esc(resultado.mensaje)}</p>
                <p>ID asignado: ${esc(resultado.id_ejercicio)}</p>
            `
        );

    } catch (error) {

        abrirModal(
            'Error',
            `<p>${esc(error.message)}</p>`
        );

    }
}



function formularioMembresia() {
    const formulario = `
        <form id="form-membresia">

            <label>Fecha de inicio:</label>
            <input type="date" name="fecha_inicio" required>

            <label>Fecha de vencimiento:</label>
            <input type="date" name="fecha_vencimiento" required>

            <label>Estado:</label>
            <select name="estado" required>
                <option value="activa">Activa</option>
                <option value="vencida">Vencida</option>
            </select>

            <label>ID del plan:</label>
            <input type="number" name="id_plan" min="1" required>

            <label>ID del cliente:</label>
            <input type="number" name="id_cliente" min="1" required>

            <button type="submit">Registrar membresía</button>

        </form>
    `;

    abrirModal('Registrar membresía', formulario);

    document.getElementById('form-membresia')
        .addEventListener('submit', registrarMembresia);
}


document.getElementById('registrar-membresia')
    .addEventListener('click', () => {
        formularioMembresia();
    });


async function registrarMembresia(evento) {

    evento.preventDefault();

    const formulario = evento.target;

    const datos = {
        fecha_inicio: formulario.elements.namedItem('fecha_inicio').value,
        fecha_vencimiento: formulario.elements.namedItem('fecha_vencimiento').value,
        estado: formulario.elements.namedItem('estado').value,
        id_plan: Number(formulario.elements.namedItem('id_plan').value),
        id_cliente: Number(formulario.elements.namedItem('id_cliente').value)
    };

    try {

        const respuesta = await fetch(`${API_URL}membresias/crear/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || 'Error al registrar membresía');
        }

        abrirModal('Registro exitoso',
            `<p>${esc(resultado.mensaje)}</p>
             <p>ID asignado: ${esc(resultado.id_membresia)}</p>`);

    } catch (error) {

        abrirModal('Error', `<p>${esc(error.message)}</p>`);

    }
}

function formularioPago() {
    const formulario = `
        <form id="form-pago">

            <label>Monto:</label>
            <input type="number" name="monto" min="0" step="0.01" required>

            <label>Fecha:</label>
            <input type="date" name="fecha" required>

            <label>ID de membresía:</label>
            <input type="number" name="id_membresia" min="1" required>

            <button type="submit">Registrar pago</button>

        </form>
    `;

    abrirModal('Registrar pago', formulario);

    document.getElementById('form-pago')
        .addEventListener('submit', registrarPago);
}


document.getElementById('registrar-pago')
    .addEventListener('click', () => {
        formularioPago();
    });


async function registrarPago(evento) {

    evento.preventDefault();

    const formulario = evento.target;

    const datos = {
        monto: Number(formulario.elements.namedItem('monto').value),
        fecha: formulario.elements.namedItem('fecha').value,
        id_membresia: Number(formulario.elements.namedItem('id_membresia').value)
    };

    try {

        const respuesta = await fetch(`${API_URL}pagos/crear/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || 'Error al registrar pago');
        }

        abrirModal('Registro exitoso',
            `<p>${esc(resultado.mensaje)}</p>
             <p>ID asignado: ${esc(resultado.id_pago)}</p>`);

    } catch (error) {

        abrirModal('Error', `<p>${esc(error.message)}</p>`);

    }
}


function formularioAsistencia() {
    const formulario = `
        <form id="form-asistencia">

            <label>Control de asistencia:</label>
            <select name="control_asistencia" required>
                <option value="presente">Presente</option>
                <option value="ausente">Ausente</option>
            </select>

            <label>Fecha:</label>
            <input type="date" name="fecha" required>

            <label>ID del cliente:</label>
            <input type="number" name="id_cliente" min="1" required>

            <button type="submit">Registrar asistencia</button>

        </form>
    `;

    abrirModal('Registrar asistencia', formulario);

    document.getElementById('form-asistencia')
        .addEventListener('submit', registrarAsistencia);
}


document.getElementById('registrar-asistencia')
    .addEventListener('click', () => {
        formularioAsistencia();
    });


async function registrarAsistencia(evento) {

    evento.preventDefault();

    const formulario = evento.target;

    const datos = {
        control_asistencia: formulario.elements.namedItem('control_asistencia').value,
        fecha: formulario.elements.namedItem('fecha').value,
        id_cliente: Number(formulario.elements.namedItem('id_cliente').value)
    };

    try {

        const respuesta = await fetch(`${API_URL}asistencia/crear/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || 'Error al registrar asistencia');
        }

        abrirModal('Registro exitoso',
            `<p>${esc(resultado.mensaje)}</p>
             <p>ID asignado: ${esc(resultado.id_asistencia)}</p>`);

    } catch (error) {

        abrirModal('Error', `<p>${esc(error.message)}</p>`);

    }
}


function formularioRutina() {

    const formulario = `
        <form id="form-rutina">

            <label>Tiempo:</label>
            <input type="text" name="tiempo" required>

            <label>Días:</label>
            <input type="text" name="dias" placeholder="Ej. Lunes, miércoles y viernes" required>

            <label>ID del entrenador:</label>
            <input type="number" name="id_entrenador" min="1" required>

            <h3>Ejercicios de la rutina</h3>

            <div id="lista-ejercicios">

                <div class="ejercicio-rutina">
                    <label>ID del ejercicio:</label>
                    <input type="number" name="id_ejercicio" min="1" required>

                    <label>Repeticiones:</label>
                    <input type="number" name="repeticiones" min="1" required>
                </div>

            </div>

            <button type="button" id="agregar-ejercicio">
                Agregar otro ejercicio
            </button>

            <button type="submit">Registrar rutina</button>

        </form>
    `;

    abrirModal('Registrar rutina', formulario);

    document.getElementById('form-rutina')
        .addEventListener('submit', registrarRutina);

    document.getElementById('agregar-ejercicio')
        .addEventListener('click', () => {

            const lista = document.getElementById('lista-ejercicios');

            const nuevoEjercicio = document.createElement('div');

            nuevoEjercicio.classList.add('ejercicio-rutina');

            nuevoEjercicio.innerHTML = `
                <hr>

                <label>ID del ejercicio:</label>
                <input type="number" name="id_ejercicio" min="1" required>

                <label>Repeticiones:</label>
                <input type="number" name="repeticiones" min="1" required>
            `;

            lista.appendChild(nuevoEjercicio);

        });

}


document.getElementById('registrar-rutina')
    .addEventListener('click', () => {
        formularioRutina();
    });


async function registrarRutina(evento) {

    evento.preventDefault();

    const formulario = evento.target;

    const filasEjercicios = formulario.querySelectorAll('.ejercicio-rutina');

    const ejercicios = [];

    filasEjercicios.forEach(fila => {

        const id_ejercicio = Number(
            fila.querySelector('[name="id_ejercicio"]').value
        );

        const repeticiones = Number(
            fila.querySelector('[name="repeticiones"]').value
        );

        ejercicios.push({
            id_ejercicio: id_ejercicio,
            repeticiones: repeticiones
        });

    });

    const datos = {
        tiempo: formulario.elements.namedItem('tiempo').value,
        dias: formulario.elements.namedItem('dias').value,
        id_entrenador: Number(formulario.elements.namedItem('id_entrenador').value),
        ejercicios: ejercicios
    };

    try {

        const respuesta = await fetch(`${API_URL}rutinas/crear/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || 'Error al registrar rutina');
        }

        abrirModal('Registro exitoso',
            `<p>${esc(resultado.mensaje)}</p>
             <p>ID asignado: ${esc(resultado.id_rutina)}</p>`);

    } catch (error) {

        abrirModal('Error', `<p>${esc(error.message)}</p>`);

    }

}

//aqui comienzan los update

function formularioActualizarPrecio() {

    const formulario = `
        <form id="form-actualizar-precio">

            <label>ID del producto:</label>
            <input type="number" name="id_producto" min="1" required>

            <label>Nuevo precio:</label>
            <input type="number" name="precio_unitario" min="0" step="0.01" required>

            <button type="submit">Actualizar precio</button>

        </form>
    `;

    abrirModal('Actualizar precio de producto', formulario);

    document.getElementById('form-actualizar-precio')
        .addEventListener('submit', actualizarPrecioProducto);
}


document.getElementById('actualizar-precio')
    .addEventListener('click', () => {
        formularioActualizarPrecio();
    });


async function actualizarPrecioProducto(evento) {

    evento.preventDefault();

    const formulario = evento.target;

    const datos = {
        id_producto: Number(formulario.elements.namedItem('id_producto').value),
        precio_unitario: Number(formulario.elements.namedItem('precio_unitario').value)
    };

    try {

        const respuesta = await fetch(`${API_URL}productos/actualizar-precio/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || 'Error al actualizar precio');
        }

        abrirModal('Actualización exitosa',
            `<p>${esc(resultado.mensaje)}</p>
             <p>ID del producto: ${esc(resultado.id_producto)}</p>
             <p>Nuevo precio: ${esc(resultado.nuevo_precio)}</p>`);

    } catch (error) {

        abrirModal('Error', `<p>${esc(error.message)}</p>`);

    }

}




function formularioActualizarMensualidad() {

    const formulario = `
        <form id="form-actualizar-mensualidad">

            <label>ID del plan:</label>
            <input type="number" name="id_plan" min="1" required>

            <label>Nueva mensualidad:</label>
            <input type="number" name="mensualidad" min="0" step="0.01" required>

            <button type="submit">Actualizar mensualidad</button>

        </form>
    `;

    abrirModal('Actualizar mensualidad del plan', formulario);

    document.getElementById('form-actualizar-mensualidad')
        .addEventListener('submit', actualizarMensualidadPlan);
}


document.getElementById('actualizar-mensualidad')
    .addEventListener('click', () => {
        formularioActualizarMensualidad();
    });


async function actualizarMensualidadPlan(evento) {

    evento.preventDefault();

    const formulario = evento.target;

    const datos = {
        id_plan: Number(formulario.elements.namedItem('id_plan').value),
        mensualidad: Number(formulario.elements.namedItem('mensualidad').value)
    };

    try {

        const respuesta = await fetch(`${API_URL}planes/actualizar-mensualidad/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || 'Error al actualizar mensualidad');
        }

        abrirModal('Actualización exitosa',
            `<p>${esc(resultado.mensaje)}</p>
             <p>ID del plan: ${esc(resultado.id_plan)}</p>
             <p>Nueva mensualidad: ${esc(resultado.nueva_mensualidad)}</p>`);

    } catch (error) {

        abrirModal('Error', `<p>${esc(error.message)}</p>`);

    }

}




function formularioActualizarExistencias() {

    const formulario = `
        <form id="form-actualizar-existencias">

            <label>ID del producto:</label>
            <input type="number" name="id_producto" min="1" required>

            <label>Nuevas existencias:</label>
            <input type="number" name="existencias" min="0" step="1" required>

            <button type="submit">Actualizar existencias</button>

        </form>
    `;

    abrirModal('Actualizar existencias del producto', formulario);

    document.getElementById('form-actualizar-existencias')
        .addEventListener('submit', actualizarExistenciasProducto);
}


document.getElementById('actualizar-existencias')
    .addEventListener('click', () => {
        formularioActualizarExistencias();
    });


async function actualizarExistenciasProducto(evento) {

    evento.preventDefault();

    const formulario = evento.target;

    const datos = {
        id_producto: Number(formulario.elements.namedItem('id_producto').value),
        existencias: Number(formulario.elements.namedItem('existencias').value)
    };

    try {

        const respuesta = await fetch(`${API_URL}productos/actualizar-existencias/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || 'Error al actualizar existencias');
        }

        abrirModal('Actualización exitosa',
            `<p>${esc(resultado.mensaje)}</p>
             <p>ID del producto: ${esc(resultado.id_producto)}</p>
             <p>Nuevas existencias: ${esc(resultado.nuevas_existencias)}</p>`);

    } catch (error) {

        abrirModal('Error', `<p>${esc(error.message)}</p>`);

    }

}




function formularioActualizarEntrenador() {

    const formulario = `
        <form id="form-actualizar-entrenador">

            <label>ID del cliente:</label>
            <input type="number" name="id_cliente" min="1" required>

            <label>ID del nuevo entrenador:</label>
            <input type="number" name="id_entrenador" min="1" required>

            <button type="submit">Actualizar entrenador</button>

        </form>
    `;

    abrirModal('Cambiar entrenador del cliente', formulario);

    document.getElementById('form-actualizar-entrenador')
        .addEventListener('submit', actualizarEntrenadorCliente);
}


document.getElementById('actualizar-entrenador')
    .addEventListener('click', () => {
        formularioActualizarEntrenador();
    });


async function actualizarEntrenadorCliente(evento) {

    evento.preventDefault();

    const formulario = evento.target;

    const datos = {
        id_cliente: Number(formulario.elements.namedItem('id_cliente').value),
        id_entrenador: Number(formulario.elements.namedItem('id_entrenador').value)
    };

    try {

        const respuesta = await fetch(`${API_URL}clientes/actualizar-entrenador/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.error || 'Error al actualizar entrenador');
        }

        abrirModal('Actualización exitosa',
            `<p>${esc(resultado.mensaje)}</p>
             <p>ID del cliente: ${esc(resultado.id_cliente)}</p>
             <p>Nuevo ID del entrenador: ${esc(resultado.nuevo_id_entrenador)}</p>`);

    } catch (error) {

        abrirModal('Error', `<p>${esc(error.message)}</p>`);

    }

}