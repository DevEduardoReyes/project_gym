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

let instanciaModal = null;

if (modal && modalTitulo && modalCuerpo) {
    instanciaModal = bootstrap.Modal.getOrCreateInstance(modal);
}

function abrirModal(titulo, contenidoHTML) {

    if (!instanciaModal) return;

    modalTitulo.textContent = titulo;
    modalCuerpo.innerHTML = contenidoHTML;

    instanciaModal.show();
}

function cerrarModal() {

    if (!instanciaModal) return;

    instanciaModal.hide();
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

const botonMembresias = document.getElementById('membresias');

if (botonMembresias) {
    botonMembresias.addEventListener('click', async () => {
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
}

const botonMembresiasVencidas = document.getElementById('membresias-vencidas');

if (botonMembresiasVencidas) {
    botonMembresiasVencidas.addEventListener('click', async () => {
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
}




const botonIngresosPlanes = document.getElementById('ingresos-planes');

if (botonIngresosPlanes) {
    botonIngresosPlanes.addEventListener('click', async () => {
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
}

const botonPlanesContratados = document.getElementById('planes-mas-contratados');

if (botonPlanesContratados) {
    botonPlanesContratados.addEventListener('click', async () => {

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
}


const botonMembresiasPorVencer = document.getElementById('membresias-por-vencer');

if (botonMembresiasPorVencer) {
    botonMembresiasPorVencer.addEventListener('click', async () => {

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
}

const botonVentas = document.getElementById('ventas');

if (botonVentas) {
    botonVentas.addEventListener('click', async () => {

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
}



const botonPlanes = document.getElementById('planes');

if (botonPlanes) {
    botonPlanes.addEventListener('click', async () => {

        const contenedor = document.getElementById('resultado-planes');
        const titulo = document.getElementById('titulo-planes');

        if (!contenedor || !titulo) return;

        titulo.textContent = 'Planes registrados';
        contenedor.innerHTML = '<p>Consultando planes...</p>';

        try {
            const datos = await apiGet('planes/');

            const tabla = construirTabla([
                { titulo: 'Plan Num', campo: 'id_plan' },
                { titulo: 'Información', campo: 'informacion_plan' },
                { titulo: 'Mensualidad', campo: 'mensualidad' },
                { titulo: 'Jornada', campo: 'jornada' },
                { titulo: 'Tipo de plan', campo: 'tipo_plan' }
            ], datos.planes);

            contenedor.innerHTML = `
                <table class="table table-striped table-hover table-bordered table-sm align-middle">
                    ${tabla.replace('<table>', '').replace('</table>', '')}
                </table>
            `;

        } catch (error) {
            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;
        }
    });
}



const botonProductos = document.getElementById('productos');

if (botonProductos) {
    botonProductos.addEventListener('click', async () => {

        const contenedor = document.getElementById('resultado-productos');
        const titulo = document.getElementById('titulo-productos');

        if (!contenedor || !titulo) return;

        titulo.textContent = 'Productos registrados';
        contenedor.innerHTML = '<p>Consultando productos...</p>';

        try {
            const datos = await apiGet('productos/');

            const tabla = construirTabla([
                { titulo: 'ID Producto', campo: 'id_producto' },
                { titulo: 'Nombre', campo: 'nombre' },
                { titulo: 'Precio unitario', campo: 'precio_unitario' },
                { titulo: 'Descripción', campo: 'descripcion' },
                { titulo: 'Existencias', campo: 'existencias' }
            ], datos.productos);

            contenedor.innerHTML = `
                <table class="table table-striped table-hover table-bordered table-sm align-middle">
                    ${tabla.replace('<table>', '').replace('</table>', '')}
                </table>
            `;

        } catch (error) {
            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;
        }
    });
}



const formularioProducto = document.getElementById('form-producto');

if (formularioProducto) {

    formularioProducto.addEventListener('submit', async (evento) => {

        evento.preventDefault();

        const formulario = evento.target;
        const contenedor = document.getElementById('resultado-registro-producto');

        const datos = {
            nombre: formulario.elements.namedItem('nombre').value,
            precio_unitario: Number(formulario.elements.namedItem('precio_unitario').value),
            descripcion: formulario.elements.namedItem('descripcion').value,
            existencias: Number(formulario.elements.namedItem('existencias').value)
        };

        console.log('JSON enviado:', datos);

        try {

            const respuesta = await fetch(`${API_URL}productos/crear/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datos)
            });

            const resultado = await respuesta.json();

            console.log('Respuesta Django:', resultado);

            if (!respuesta.ok) {
                throw new Error(resultado.error || 'Error al registrar producto');
            }

            contenedor.innerHTML = `
                <div class="alert alert-success">
                    <strong>¡Registro exitoso!</strong>
                    <p>${esc(resultado.mensaje)}</p>
                    <p>ID asignado: ${esc(resultado.id_producto)}</p>
                </div>
            `;

            formulario.reset();

        } catch (error) {

            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;

        }
    });
}




const botonEntrenadores = document.getElementById('entrenadores');

if (botonEntrenadores) {
    botonEntrenadores.addEventListener('click', async () => {

        const contenedor = document.getElementById('resultado-entrenadores');
        const titulo = document.getElementById('titulo-entrenadores');

        if (!contenedor || !titulo) return;

        titulo.textContent = 'Entrenadores registrados';
        contenedor.innerHTML = '<p>Consultando entrenadores...</p>';

        try {
            const datos = await apiGet('entrenadores/');

            const tabla = construirTabla([
                { titulo: 'ID Entrenador', campo: 'id_entrenador' },
                { titulo: 'Nombre', campo: 'nombre' },
                { titulo: 'DNI', campo: 'dni' },
                { titulo: 'Teléfono', campo: 'telefono' }
            ], datos.entrenadores);

            contenedor.innerHTML = `
                <table class="table table-striped table-hover table-bordered table-sm align-middle">
                    ${tabla.replace('<table>', '').replace('</table>', '')}
                </table>
            `;

        } catch (error) {
            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;
        }
    });
}



const formularioEntrenador = document.getElementById('form-entrenador');

if (formularioEntrenador) {

    formularioEntrenador.addEventListener('submit', async (evento) => {

        evento.preventDefault();

        const formulario = evento.target;
        const contenedor = document.getElementById('resultado-registro-entrenador');

        const datos = {
            nombre: formulario.elements.namedItem('nombre').value,
            dni: formulario.elements.namedItem('dni').value,
            telefono: formulario.elements.namedItem('telefono').value
        };

        console.log('JSON enviado:', datos);

        try {

            const respuesta = await fetch(`${API_URL}entrenadores/crear/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datos)
            });

            const resultado = await respuesta.json();

            console.log('Respuesta Django:', resultado);

            if (!respuesta.ok) {
                throw new Error(resultado.error || 'Error al registrar entrenador');
            }

            contenedor.innerHTML = `
                <div class="alert alert-success">
                    <strong>¡Registro exitoso!</strong>
                    <p>${esc(resultado.mensaje)}</p>
                    <p>ID asignado: ${esc(resultado.id_entrenador)}</p>
                </div>
            `;

            formulario.reset();

        } catch (error) {

            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;

        }
    });
}



const botonClientes = document.getElementById('clientes');

if (botonClientes) {
    botonClientes.addEventListener('click', async () => {

        const contenedor = document.getElementById('resultado-consultas');
        const titulo = document.getElementById('titulo-resultados');

        if (!contenedor || !titulo) {
            return;
        }

        titulo.textContent = 'Clientes registrados';
        contenedor.innerHTML = '<p>Consultando clientes...</p>';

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
            
            contenedor.innerHTML = `
                <table class="table table-striped table-hover table-bordered table-sm align-middle">
                    ${tabla.replace('<table>', '').replace('</table>', '')}
                </table>
            `;

            
        } catch (error) {

            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;

        }
    });
}



const botonEjercicios = document.getElementById('ejercicios');

if (botonEjercicios) {
    botonEjercicios.addEventListener('click', async () => {

        const contenedor = document.getElementById('resultado-ejercicios');
        const titulo = document.getElementById('titulo-ejercicios');

        if (!contenedor || !titulo) return;

        titulo.textContent = 'Ejercicios registrados';
        contenedor.innerHTML = '<p>Consultando ejercicios...</p>';

        try {
            const datos = await apiGet('ejercicios/');

            const tabla = construirTabla([
                { titulo: 'ID Ejercicio', campo: 'id_ejercicio' },
                { titulo: 'Nombre del ejercicio', campo: 'nombre_ejercicio' },
                { titulo: 'Descripción', campo: 'descripcion' },
                { titulo: 'Duración', campo: 'duracion' }
            ], datos.ejercicios);

            contenedor.innerHTML = `
                <table class="table table-striped table-hover table-bordered table-sm align-middle">
                    ${tabla.replace('<table>', '').replace('</table>', '')}
                </table>
            `;

        } catch (error) {
            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;
        }
    });
}



const formularioEjercicio = document.getElementById('form-ejercicio');

if (formularioEjercicio) {

    formularioEjercicio.addEventListener('submit', async (evento) => {

        evento.preventDefault();

        const formulario = evento.target;
        const contenedor = document.getElementById('resultado-registro-ejercicio');

        const datos = {
            nombre_ejercicio: formulario.elements.namedItem('nombre_ejercicio').value,
            descripcion: formulario.elements.namedItem('descripcion').value,
            duracion: Number(formulario.elements.namedItem('duracion').value)
        };

        console.log('JSON enviado:', datos);

        try {

            const respuesta = await fetch(`${API_URL}ejercicios/crear/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datos)
            });

            const resultado = await respuesta.json();

            console.log('Respuesta Django:', resultado);

            if (!respuesta.ok) {
                throw new Error(resultado.error || 'Error al registrar ejercicio');
            }

            contenedor.innerHTML = `
                <div class="alert alert-success">
                    <strong>¡Registro exitoso!</strong>
                    <p>${esc(resultado.mensaje)}</p>
                    <p>ID asignado: ${esc(resultado.id_ejercicio)}</p>
                </div>
            `;

            formulario.reset();

        } catch (error) {

            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;

        }
    });
}





const botonRutinas = document.getElementById('rutinas');

if (botonRutinas) {
    botonRutinas.addEventListener('click', async () => {

        const contenedor = document.getElementById('resultado-rutinas');
        const titulo = document.getElementById('titulo-rutinas');

        if (!contenedor || !titulo) return;

        titulo.textContent = 'Rutinas registradas';
        contenedor.innerHTML = '<p>Consultando rutinas...</p>';

        try {
            const datos = await apiGet('rutinas/');

            const tabla = construirTabla([
                { titulo: 'ID Rutina', campo: 'id_rutina' },
                { titulo: 'Tiempo', campo: 'tiempo' },
                { titulo: 'Días', campo: 'dias' },
                { titulo: 'ID Entrenador', campo: 'id_entrenador' },
                { titulo: 'Entrenador', campo: 'entrenador' }
            ], datos.rutinas);

            contenedor.innerHTML = `
                <table class="table table-striped table-hover table-bordered table-sm align-middle">
                    ${tabla.replace('<table>', '').replace('</table>', '')}
                </table>
            `;

        } catch (error) {
            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;
        }
    });
}



const botonAgregarEjercicio = document.getElementById('agregar-ejercicio');

if (botonAgregarEjercicio) {

    botonAgregarEjercicio.addEventListener('click', () => {

        const lista = document.getElementById('lista-ejercicios');

        const nuevoEjercicio = document.createElement('div');

        nuevoEjercicio.classList.add('ejercicio-rutina', 'border', 'rounded', 'p-3', 'mb-3');

        nuevoEjercicio.innerHTML = `
            <div class="mb-3">
                <label class="form-label">ID del ejercicio</label>
                <input
                    type="number"
                    name="id_ejercicio"
                    class="form-control"
                    min="1"
                    required
                >
            </div>

            <div>
                <label class="form-label">Repeticiones</label>
                <input
                    type="number"
                    name="repeticiones"
                    class="form-control"
                    min="1"
                    required
                >
            </div>
        `;

        lista.appendChild(nuevoEjercicio);

    });
}



const formularioRutina = document.getElementById('form-rutina');

if (formularioRutina) {

    formularioRutina.addEventListener('submit', async (evento) => {

        evento.preventDefault();

        const formulario = evento.target;

        const contenedor = document.getElementById('resultado-registro-rutina');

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

        console.log('JSON enviado:', datos);

        try {

            const respuesta = await fetch(`${API_URL}rutinas/crear/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datos)
            });

            const resultado = await respuesta.json();

            console.log('Respuesta Django:', resultado);

            if (!respuesta.ok) {
                throw new Error(resultado.error || 'Error al registrar rutina');
            }

            contenedor.innerHTML = `
                <div class="alert alert-success">
                    <strong>¡Registro exitoso!</strong>
                    <p>${esc(resultado.mensaje)}</p>
                    <p>ID asignado: ${esc(resultado.id_rutina)}</p>
                </div>
            `;

            formulario.reset();

            const lista = document.getElementById('lista-ejercicios');

            lista.innerHTML = `
                <div class="ejercicio-rutina border rounded p-3 mb-3">
                    <div class="mb-3">
                        <label class="form-label">ID del ejercicio</label>
                        <input
                            type="number"
                            name="id_ejercicio"
                            class="form-control"
                            min="1"
                            required
                        >
                    </div>

                    <div>
                        <label class="form-label">Repeticiones</label>
                        <input
                            type="number"
                            name="repeticiones"
                            class="form-control"
                            min="1"
                            required
                        >
                    </div>
                </div>
            `;

        } catch (error) {

            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;

        }
    });
}


const botonProductosMasVendidos = document.getElementById('productos-mas-vendidos');

if (botonProductosMasVendidos) {
    botonProductosMasVendidos.addEventListener('click', async () => {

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
}


const botonEntrenadoresMasClientes = document.getElementById('entrenadores-mas-clientes');

if (botonEntrenadoresMasClientes) {
    botonEntrenadoresMasClientes.addEventListener('click', async () => {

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
}

const botonClientesMasAsistencia = document.getElementById('clientes-mas-asistencia');

if (botonClientesMasAsistencia) {
    botonClientesMasAsistencia.addEventListener('click', async () => {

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
}




const formularioCliente = document.getElementById('form-cliente');

if (formularioCliente) {

    formularioCliente.addEventListener('submit', async (evento) => {

        evento.preventDefault();

        const formulario = evento.target;

        const contenedor = document.getElementById('resultado-registro-cliente');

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

            contenedor.innerHTML = `
                <div class="alert alert-success">
                    <strong>¡Registro exitoso!</strong>
                    <p>${esc(resultado.mensaje)}</p>
                    <p>ID asignado: ${esc(resultado.id_cliente)}</p>
                </div>
            `;

            formulario.reset();

        } catch (error) {

            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;

        }

    });

}



const formularioBuscarCliente = document.getElementById('form-buscar-cliente');

if (formularioBuscarCliente) {

    formularioBuscarCliente.addEventListener('submit', async (evento) => {

        evento.preventDefault();

        const nombre = formularioBuscarCliente.elements.namedItem('nombre_cliente').value.trim();

        const contenedor = document.getElementById('resultado-busqueda-cliente');
        const titulo = document.getElementById('titulo-busqueda-cliente');

        if (!contenedor || !titulo) return;

        if (!nombre) {
            contenedor.innerHTML = `
                <div class="alert alert-warning">
                    Ingrese un nombre para buscar.
                </div>
            `;
            return;
        }

        titulo.textContent = 'Resultados de búsqueda';
        contenedor.innerHTML = '<p>Buscando clientes...</p>';

        try {

            const datos = await apiGet('clientes/buscar-nombre/', {
                nombre: nombre
            });

            if (datos.clientes.length === 0) {
                contenedor.innerHTML = `
                    <div class="alert alert-info">
                        No se encontraron clientes con ese nombre.
                    </div>
                `;
                return;
            }


            const filas = datos.clientes.map(cliente => `
                <tr>
                    <td>${esc(cliente.id_cliente)}</td>
                    <td>${esc(cliente.nombre)}</td>
                    <td>${esc(cliente.dni)}</td>
                    <td>${esc(cliente.rtn ?? '')}</td>
                    <td>${esc(cliente.telefono)}</td>
                    <td>${esc(cliente.id_entrenador)}</td>
                    <td>
                        <a href="/clienteperfil/?id_cliente=${encodeURIComponent(cliente.id_cliente)}"
                           class="btn btn-primary btn-sm">
                            Gestionar cliente
                        </a>
                    </td>
                </tr>
            `);


            contenedor.innerHTML = `
                <table class="table table-striped table-hover table-bordered table-sm align-middle">
                    <thead>
                        <tr>
                            <th>ID Cliente</th>
                            <th>Nombre</th>
                            <th>DNI</th>
                            <th>RTN</th>
                            <th>Teléfono</th>
                            <th>ID Entrenador</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${filas.join('')}
                    </tbody>
                </table>
            `;

        } catch (error) {

            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;

        }

    });

}


const formularioMembresiaPerfil = document.getElementById('form-membresia');

if (formularioMembresiaPerfil) {

    formularioMembresiaPerfil.addEventListener('submit', async (evento) => {

        evento.preventDefault();

        const formulario = evento.target;

        const id_cliente = Number(formulario.dataset.idCliente);

        const contenedor = document.getElementById('resultado-registro-membresia');

        if (!id_cliente || !contenedor) {
            return;
        }


        const datos = {
            fecha_inicio: formulario.elements.namedItem('fecha_inicio').value,
            fecha_vencimiento: formulario.elements.namedItem('fecha_vencimiento').value,
            estado: formulario.elements.namedItem('estado').value,
            id_plan: Number(formulario.elements.namedItem('id_plan').value),
            id_cliente: id_cliente
        };

        console.log('JSON enviado:', datos);

        contenedor.innerHTML = '<p>Registrando membresía...</p>';

        try {

            const respuesta = await fetch(`${API_URL}membresias/crear/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datos)
            });

            const resultado = await respuesta.json();

            console.log('Respuesta Django:', resultado);

            if (!respuesta.ok) {
                throw new Error(resultado.error || 'Error al registrar membresía');
            }

            contenedor.innerHTML = `
    <div class="alert alert-success">
        <h6>Membresía registrada correctamente</h6>
        <p>${esc(resultado.mensaje)}</p>
        <p>ID de membresía: ${esc(resultado.id_membresia)}</p>
        <p>ID del cliente: ${id_cliente}</p>
    </div>
`;

await mostrarFormularioPago(resultado.id_membresia);

formulario.reset();

        } catch (error) {

            contenedor.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;

        }

    });

}
async function mostrarFormularioPago(id_membresia) {

    const tarjeta = document.getElementById('card-pago');
    const inputMembresia = document.getElementById('id-membresia-pago');
    const inputSubtotal = document.getElementById('subtotal-pago');
    const inputIsv = document.getElementById('isv-pago');
    const inputTotal = document.getElementById('total-pago');
    const resultado = document.getElementById('resultado-pago');

    if (!tarjeta) return;

    try {

        const datos = await apiGet(
            'membresias/consultar-precio/',
            { id_membresia: id_membresia }
        );

        const subtotal = Number(datos.mensualidad);
        const isv = subtotal * 0.15;
        const total = subtotal + isv;

        inputMembresia.value = id_membresia;
        inputSubtotal.value = `L. ${subtotal.toFixed(2)}`;
        inputIsv.value = `L. ${isv.toFixed(2)}`;
        inputTotal.value = `L. ${total.toFixed(2)}`;

        resultado.innerHTML = '';

        tarjeta.style.display = 'block';

        tarjeta.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

    } catch (error) {

        resultado.innerHTML = `
            <div class="alert alert-danger">
                ${esc(error.message)}
            </div>
        `;

    }
}

const formularioPagoPerfil = document.getElementById('form-pago');

if (formularioPagoPerfil) {

    formularioPagoPerfil.addEventListener('submit', async (evento) => {

        evento.preventDefault();

        const formulario = evento.target;

        const datos = {
            id_membresia: Number(
                formulario.elements.namedItem('id_membresia').value
            ),

            fecha: formulario.elements.namedItem('fecha').value,

            cai: formulario.elements.namedItem('cai').value,

            correlativo: formulario.elements.namedItem('correlativo').value
        };

        const resultadoDiv = document.getElementById('resultado-pago');

        resultadoDiv.innerHTML = `
            <div class="alert alert-info">
                Registrando pago y generando factura...
            </div>
        `;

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
                throw new Error(
                    resultado.error || 'Error al registrar el pago'
                );
            }

            resultadoDiv.innerHTML = `
                <div class="alert alert-success">

                    <h5>¡Pago y factura registrados!</h5>

                    <p><strong>ID del pago:</strong> ${esc(resultado.id_pago)}</p>

                    <p><strong>ID de factura:</strong> ${esc(resultado.id_factura)}</p>

                    <p><strong>CAI:</strong> ${esc(resultado.cai)}</p>

                    <p><strong>Correlativo:</strong> ${esc(resultado.correlativo)}</p>

                    <hr>

                    <p><strong>Subtotal:</strong> L. ${esc(resultado.subtotal)}</p>

                    <p><strong>ISV:</strong> L. ${esc(resultado.isv)}</p>

                    <h5>Total: L. ${esc(resultado.total)}</h5>

                </div>
            `;

            formulario.reset();

        } catch (error) {

            resultadoDiv.innerHTML = `
                <div class="alert alert-danger">
                    ${esc(error.message)}
                </div>
            `;

        }

    });
}

/*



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
    */