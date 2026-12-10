from django.shortcuts import render
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
from django.http import JsonResponse
from django.db import connection, transaction
import json
from django.views.decorators.csrf import csrf_exempt

#consulta el estado de la membresia
def listar_membresias(request):

    estado = request.GET.get('estado')

    if estado not in ['activa', 'vencida']:
        return JsonResponse(
            {'error': 'Estado no válido'},
            status=400
        )

    with connection.cursor() as cursor:

        cursor.execute("""
            SELECT *
            FROM membresias
            WHERE estado = %s
        """, [estado])

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    membresias = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'membresias': membresias
    })




def ingresos_por_plan(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select
                p.id_plan,
                p.tipo_plan,
                p.jornada,
                count(pg.id_pago) as num_pagos,
                coalesce(sum(pg.monto), 0) as ingresos_totales
            from planes p
            left join membresias m
                on m.id_plan = p.id_plan
            left join pagos pg
                on pg.id_membresia = m.id_membresia
            group by p.id_plan, p.tipo_plan, p.jornada
            order by ingresos_totales desc;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    planes = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'planes': planes
    })



def planes_mas_contratados(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select
                p.id_plan,
                p.tipo_plan,
                p.jornada,
                count(m.id_membresia) as total_contrataciones
            from planes p
            left join membresias m
                on m.id_plan = p.id_plan
            group by p.id_plan, p.tipo_plan, p.jornada
            order by total_contrataciones desc;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    planes = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'planes': planes
    })


def membresias_por_vencer(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select
                c.id_cliente,
                c.nombre,
                c.telefono,
                p.tipo_plan,
                m.fecha_vencimiento,
                m.fecha_vencimiento - current_date as dias_restantes
            from membresias m
            join clientes c
                on c.id_cliente = m.id_cliente
            join planes p
                on p.id_plan = m.id_plan
            where m.estado = 'activa'
                and m.fecha_vencimiento between current_date and current_date + 7
            order by m.fecha_vencimiento;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    membresias = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'membresias': membresias
    })


def clientes_mayor_asistencia(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select
                c.id_cliente,
                c.nombre,
                count(*) filter (
                    where a.control_asistencia = 'presente'
                ) as asistencias,
                count(*) filter (
                    where a.control_asistencia = 'ausente'
                ) as ausencias
            from clientes c
            left join asistencia a
                on a.id_cliente = c.id_cliente
            group by c.id_cliente, c.nombre
            order by asistencias desc, c.nombre
            limit 10;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    clientes = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'clientes': clientes
    })

def entrenadores_mas_clientes(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select
                e.id_entrenador,
                e.nombre,
                count(c.id_cliente) as total_clientes
            from entrenadores e
            left join clientes c
                on c.id_entrenador = e.id_entrenador
            group by e.id_entrenador, e.nombre
            order by total_clientes desc, e.nombre;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    entrenadores = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'entrenadores': entrenadores
    })

def productos_mas_vendidos(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select
                p.id_producto,
                p.nombre,
                sum(vp.cantidad_articulos) as unidades_vendidas,
                sum(vp.total_por_articulo) as ingresos
            from productos p
            join ventas_productos vp
                on vp.id_producto = p.id_producto
            group by p.id_producto, p.nombre
            order by unidades_vendidas desc
            limit 10;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    productos = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'productos': productos
    })

def listar_ventas(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select * 
            from viewlistar_ventas
            order by fecha desc;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    ventas = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'ventas': ventas
    })

def listar_clientes(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select *
            from viewlistar_clientes
            order by nombre;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    clientes = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'clientes': clientes
    })

def listar_entrenadores(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select *
            from viewlistar_entrenadores
            order by nombre;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    entrenadores = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'entrenadores': entrenadores
    })

def listar_productos(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select *
            from viewlistar_productos
            order by nombre;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    productos = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'productos': productos
    })


def listar_planes(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select *
            from viewlistar_planes
            order by tipo_plan, jornada;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    planes = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'planes': planes
    })


def listar_rutinas(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select *
            from viewlistar_rutinas
            order by id_rutina;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    rutinas = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'rutinas': rutinas
    })

def listar_ejercicios(request):

    with connection.cursor() as cursor:
        cursor.execute("""
            select *
            from viewlistar_ejercicios
            order by nombre_ejercicio;
        """)

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    ejercicios = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'ejercicios': ejercicios
    })

#inserts
@csrf_exempt
def crear_entrenador(request):

    if request.method != 'POST':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        nombre = datos.get('nombre')
        dni = datos.get('dni')
        telefono = datos.get('telefono')

        if not nombre or not dni or not telefono:
            return JsonResponse(
                {'error': 'Todos los campos son obligatorios'},
                status=400
            )

        with connection.cursor() as cursor:
            cursor.execute("""
                insert into entrenadores
                    (nombre, dni, telefono)
                values (%s, %s, %s)
                returning id_entrenador;
            """, [nombre, dni, telefono])

            id_entrenador = cursor.fetchone()[0]

        return JsonResponse({
            'mensaje': 'Entrenador registrado correctamente',
            'id_entrenador': id_entrenador
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )

@csrf_exempt
def crear_cliente(request):

    if request.method != 'POST':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        nombre = datos.get('nombre')
        dni = datos.get('dni')
        rtn = datos.get('rtn')
        telefono = datos.get('telefono')
        id_entrenador = datos.get('id_entrenador')

        if not nombre or not dni or not telefono or not id_entrenador:
            return JsonResponse(
                {'error': 'Faltan campos obligatorios'},
                status=400
            )

        with connection.cursor() as cursor:
            cursor.execute("""
                insert into clientes
                    (nombre, dni, rtn, telefono, id_entrenador)
                values (%s, %s, %s, %s, %s)
                returning id_cliente;
            """, [nombre, dni, rtn, telefono, id_entrenador])

            id_cliente = cursor.fetchone()[0]

        return JsonResponse({
            'mensaje': 'Cliente registrado correctamente',
            'id_cliente': id_cliente
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )


@csrf_exempt
def crear_producto(request):

    if request.method != 'POST':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        nombre = datos.get('nombre')
        precio_unitario = datos.get('precio_unitario')
        descripcion = datos.get('descripcion')
        existencias = datos.get('existencias')

        if nombre is None or precio_unitario is None or descripcion is None or existencias is None:
            return JsonResponse(
                {'error': 'Todos los campos son obligatorios'},
                status=400
            )

        with connection.cursor() as cursor:
            cursor.execute("""
                insert into productos
                    (nombre, precio_unitario, descripcion, existencias)
                values (%s, %s, %s, %s)
                returning id_producto;
            """, [nombre, precio_unitario, descripcion, existencias])

            id_producto = cursor.fetchone()[0]

        return JsonResponse({
            'mensaje': 'Producto registrado correctamente',
            'id_producto': id_producto
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )

@csrf_exempt
def crear_ejercicio(request):

    if request.method != 'POST':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        nombre_ejercicio = datos.get('nombre_ejercicio')
        descripcion = datos.get('descripcion')
        duracion = datos.get('duracion')

        if nombre_ejercicio is None or descripcion is None or duracion is None:
            return JsonResponse(
                {'error': 'Todos los campos son obligatorios'},
                status=400
            )

        with connection.cursor() as cursor:
            cursor.execute("""
                insert into ejercicios
                    (nombre_ejercicio, descripcion, duracion)
                values (%s, %s, %s)
                returning id_ejercicio;
            """, [nombre_ejercicio, descripcion, duracion])

            id_ejercicio = cursor.fetchone()[0]

        return JsonResponse({
            'mensaje': 'Ejercicio registrado correctamente',
            'id_ejercicio': id_ejercicio
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )



@csrf_exempt
def crear_asistencia(request):

    if request.method != 'POST':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        control_asistencia = datos.get('control_asistencia', 'presente')
        fecha = datos.get('fecha')
        id_cliente = datos.get('id_cliente')

        if not fecha or not id_cliente:
            return JsonResponse(
                {'error': 'Fecha e ID del cliente son obligatorios'},
                status=400
            )

        with connection.cursor() as cursor:
            cursor.execute("""
                insert into asistencia
                    (control_asistencia, fecha, id_cliente)
                values (%s, %s, %s)
                returning id_asistencia;
            """, [control_asistencia, fecha, id_cliente])

            id_asistencia = cursor.fetchone()[0]

        return JsonResponse({
            'mensaje': 'Asistencia registrada correctamente',
            'id_asistencia': id_asistencia
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )

@csrf_exempt
def crear_rutina(request):

    if request.method != 'POST':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        tiempo = datos.get('tiempo')
        dias = datos.get('dias')
        id_entrenador = datos.get('id_entrenador')
        ejercicios = datos.get('ejercicios')

        if tiempo is None or dias is None or not id_entrenador or not ejercicios:
            return JsonResponse(
                {'error': 'Faltan campos obligatorios'},
                status=400
            )

        with connection.cursor() as cursor:

            cursor.execute("""
                insert into rutinas
                    (tiempo, dias, id_entrenador)
                values (%s, %s, %s)
                returning id_rutina;
            """, [tiempo, dias, id_entrenador])

            id_rutina = cursor.fetchone()[0]

            for ejercicio in ejercicios:
                cursor.execute("""
                    insert into detalle_rutina
                        (id_rutina, id_ejercicio, repeticiones)
                    values (%s, %s, %s);
                """, [
                    id_rutina,
                    ejercicio['id_ejercicio'],
                    ejercicio['repeticiones']
                ])

        return JsonResponse({
            'mensaje': 'Rutina creada correctamente',
            'id_rutina': id_rutina
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )

#update

@csrf_exempt
def actualizar_estado_membresia(request):

    if request.method != 'PUT':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        id_membresia = datos.get('id_membresia')
        estado = datos.get('estado')

        if not id_membresia or not estado:
            return JsonResponse(
                {'error': 'ID de membresía y estado son obligatorios'},
                status=400
            )

        if estado not in ['activa', 'vencida']:
            return JsonResponse(
                {'error': 'Estado no válido'},
                status=400
            )

        with connection.cursor() as cursor:
            cursor.execute("""
                update membresias
                set estado = %s
                where id_membresia = %s
                returning id_membresia;
            """, [estado, id_membresia])

            resultado = cursor.fetchone()

        if resultado is None:
            return JsonResponse(
                {'error': 'Membresía no encontrada'},
                status=404
            )

        return JsonResponse({
            'mensaje': 'Estado de membresía actualizado correctamente',
            'id_membresia': resultado[0],
            'nuevo_estado': estado
        }, status=200)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )

@csrf_exempt
def actualizar_precio_producto(request):

    if request.method != 'PUT':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        id_producto = datos.get('id_producto')
        precio_unitario = datos.get('precio_unitario')

        if not id_producto or precio_unitario is None:
            return JsonResponse(
                {'error': 'ID del producto y precio son obligatorios'},
                status=400
            )

        with connection.cursor() as cursor:
            cursor.execute("""
                update productos
                set precio_unitario = %s
                where id_producto = %s
                returning id_producto;
            """, [precio_unitario, id_producto])

            resultado = cursor.fetchone()

        if resultado is None:
            return JsonResponse(
                {'error': 'Producto no encontrado'},
                status=404
            )

        return JsonResponse({
            'mensaje': 'Precio del producto actualizado correctamente',
            'id_producto': resultado[0],
            'nuevo_precio': precio_unitario
        }, status=200)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )

@csrf_exempt
def actualizar_mensualidad_plan(request):

    if request.method != 'PUT':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        id_plan = datos.get('id_plan')
        mensualidad = datos.get('mensualidad')

        if not id_plan or mensualidad is None:
            return JsonResponse(
                {'error': 'ID del plan y mensualidad son obligatorios'},
                status=400
            )

        with connection.cursor() as cursor:
            cursor.execute("""
                update planes
                set mensualidad = %s
                where id_plan = %s
                returning id_plan;
            """, [mensualidad, id_plan])

            resultado = cursor.fetchone()

        if resultado is None:
            return JsonResponse(
                {'error': 'Plan no encontrado'},
                status=404
            )

        return JsonResponse({
            'mensaje': 'Mensualidad del plan actualizada correctamente',
            'id_plan': resultado[0],
            'nueva_mensualidad': mensualidad
        }, status=200)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )

@csrf_exempt
def actualizar_existencias_producto(request):

    if request.method != 'PUT':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        id_producto = datos.get('id_producto')
        existencias = datos.get('existencias')

        if id_producto is None or existencias is None:
            return JsonResponse(
                {'error': 'ID del producto y existencias son obligatorios'},
                status=400
            )

        with connection.cursor() as cursor:
            cursor.execute("""
                update productos
                set existencias = %s
                where id_producto = %s
                returning id_producto;
            """, [existencias, id_producto])

            resultado = cursor.fetchone()

        if resultado is None:
            return JsonResponse(
                {'error': 'Producto no encontrado'},
                status=404
            )

        return JsonResponse({
            'mensaje': 'Existencias actualizadas correctamente',
            'id_producto': resultado[0],
            'nuevas_existencias': existencias
        }, status=200)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )

@csrf_exempt
def actualizar_entrenador_cliente(request):

    if request.method != 'PUT':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        id_cliente = datos.get('id_cliente')
        id_entrenador = datos.get('id_entrenador')

        if id_cliente is None or id_entrenador is None:
            return JsonResponse(
                {'error': 'ID del cliente y del entrenador son obligatorios'},
                status=400
            )

        with connection.cursor() as cursor:
            cursor.execute("""
                update clientes
                set id_entrenador = %s
                where id_cliente = %s
                returning id_cliente, id_entrenador;
            """, [id_entrenador, id_cliente])

            resultado = cursor.fetchone()

        if resultado is None:
            return JsonResponse(
                {'error': 'Cliente no encontrado'},
                status=404
            )

        return JsonResponse({
            'mensaje': 'Entrenador del cliente actualizado correctamente',
            'id_cliente': resultado[0],
            'nuevo_id_entrenador': resultado[1]
        }, status=200)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )



def buscar_cliente_nombre(request):

    nombre = request.GET.get('nombre', '').strip()

    if not nombre:
        return JsonResponse({
            'error': 'Debe ingresar un nombre para buscar'
        }, status=400)

    with connection.cursor() as cursor:

        cursor.execute("""
            SELECT
                id_cliente,
                nombre,
                dni,
                rtn,
                telefono,
                id_entrenador
            FROM clientes
            WHERE nombre ILIKE %s
            ORDER BY nombre ASC;
        """, [f'%{nombre}%'])

        columnas = [columna[0] for columna in cursor.description]

        clientes = [
            dict(zip(columnas, fila))
            for fila in cursor.fetchall()
        ]

    return JsonResponse({
        'clientes': clientes
    })



def clienteperfil(request):
    id_cliente = request.GET.get('id_cliente')

    return render(request, 'clienteperfil.html', {
        'id_cliente': id_cliente
    })

def membresias_cliente(request):

    try:
        id_cliente = int(request.GET.get('id_cliente', ''))
    except ValueError:
        return JsonResponse(
            {'error': 'Debe proporcionar un ID de cliente válido'},
            status=400
        )

    with connection.cursor() as cursor:
        cursor.execute("""
            select
                m.id_membresia,
                m.fecha_inicio,
                m.fecha_vencimiento,
                m.estado,
                p.tipo_plan,
                p.jornada,
                p.mensualidad
            from membresias m
            join planes p
                on p.id_plan = m.id_plan
            where m.id_cliente = %s
            order by m.fecha_vencimiento desc;
        """, [id_cliente])

        columnas = [col[0] for col in cursor.description]
        resultados = cursor.fetchall()

    membresias = [
        dict(zip(columnas, fila))
        for fila in resultados
    ]

    return JsonResponse({
        'membresias': membresias
    })
def consultar_precio_membresia(request):

    if request.method != 'GET':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    id_membresia = request.GET.get('id_membresia')

    if not id_membresia:
        return JsonResponse(
            {'error': 'Debe proporcionar el ID de la membresía'},
            status=400
        )

    try:

        with connection.cursor() as cursor:

            cursor.execute("""
                SELECT
                    m.id_membresia,
                    m.id_cliente,
                    p.mensualidad
                FROM membresias m
                INNER JOIN planes p
                    ON m.id_plan = p.id_plan
                WHERE m.id_membresia = %s;
            """, [id_membresia])

            fila = cursor.fetchone()

            if fila is None:
                return JsonResponse(
                    {'error': 'Membresía no encontrada'},
                    status=404
                )

        return JsonResponse({
            'id_membresia': fila[0],
            'id_cliente': fila[1],
            'mensualidad': str(fila[2])
        })

    except Exception as error:
        return JsonResponse(
            {'error': str(error)},
            status=500
        )


@csrf_exempt
def crear_membresia(request):

    if request.method != 'POST':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        fecha_inicio = datos.get('fecha_inicio')
        fecha_vencimiento = datos.get('fecha_vencimiento')
        estado = datos.get('estado', 'activa')
        id_plan = datos.get('id_plan')
        id_cliente = datos.get('id_cliente')

        if not fecha_inicio or not fecha_vencimiento or not id_plan or not id_cliente:
            return JsonResponse(
                {'error': 'Faltan campos obligatorios'},
                status=400
            )

        with connection.cursor() as cursor:

            cursor.execute("""
                INSERT INTO membresias
                    (fecha_inicio, fecha_vencimiento, estado, id_plan, id_cliente)
                VALUES (%s, %s, %s, %s, %s)
                RETURNING id_membresia;
            """, [
                fecha_inicio,
                fecha_vencimiento,
                estado,
                id_plan,
                id_cliente
            ])

            id_membresia = cursor.fetchone()[0]

        return JsonResponse({
            'mensaje': 'Membresía registrada correctamente',
            'id_membresia': id_membresia
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )

@csrf_exempt
def crear_pago(request):

    if request.method != 'POST':
        return JsonResponse(
            {'error': 'Método no permitido'},
            status=405
        )

    try:
        datos = json.loads(request.body)

        id_membresia = datos.get('id_membresia')
        fecha = datos.get('fecha')
        cai = datos.get('cai')
        correlativo = datos.get('correlativo')

        if not id_membresia or not fecha or not cai or not correlativo:
            return JsonResponse(
                {'error': 'Todos los campos son obligatorios'},
                status=400
            )

        with transaction.atomic():

            with connection.cursor() as cursor:

                # Consultar membresía y precio del plan
                cursor.execute("""
                    SELECT
                        m.id_membresia,
                        p.mensualidad
                    FROM membresias m
                    INNER JOIN planes p
                        ON m.id_plan = p.id_plan
                    WHERE m.id_membresia = %s
                    FOR UPDATE OF m;
                """, [id_membresia])

                membresia = cursor.fetchone()

                if membresia is None:
                    return JsonResponse(
                        {'error': 'Membresía no encontrada'},
                        status=404
                    )

                subtotal = Decimal(str(membresia[1]))

                # Comprobar si ya existe un pago
                cursor.execute("""
                    SELECT EXISTS (
                        SELECT 1
                        FROM pagos
                        WHERE id_membresia = %s
                    );
                """, [id_membresia])

                if cursor.fetchone()[0]:
                    return JsonResponse(
                        {'error': 'Esta membresía ya tiene un pago registrado'},
                        status=400
                    )

                # Calcular ISV del 15%
                isv = (subtotal * Decimal('0.15')).quantize(
                    Decimal('0.01'),
                    rounding=ROUND_HALF_UP
                )

                total = subtotal + isv

                # Registrar pago
                cursor.execute("""
                    INSERT INTO pagos
                        (monto, fecha, id_membresia)
                    VALUES (%s, %s, %s)
                    RETURNING id_pago;
                """, [total, fecha, id_membresia])

                id_pago = cursor.fetchone()[0]

                # Registrar factura
                cursor.execute("""
                    INSERT INTO facturas (
                        id_pago,
                        cai,
                        isv,
                        subtotal_factura,
                        total_despues_isv,
                        correlativo,
                        fecha_de_emision
                    )
                    VALUES (%s, %s, %s, %s, %s, %s, %s)
                    RETURNING id_factura;
                """, [
                    id_pago,
                    cai,
                    isv,
                    subtotal,
                    total,
                    correlativo,
                    fecha
                ])

                id_factura = cursor.fetchone()[0]

        return JsonResponse({
            'mensaje': 'Pago y factura registrados correctamente',
            'id_pago': id_pago,
            'id_factura': id_factura,
            'subtotal': str(subtotal),
            'isv': str(isv),
            'total': str(total),
            'cai': cai,
            'correlativo': correlativo
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse(
            {'error': 'JSON inválido'},
            status=400
        )

    except (InvalidOperation, TypeError, ValueError):
        return JsonResponse(
            {'error': 'Datos inválidos'},
            status=400
        )

    except Exception as error:
        return JsonResponse(
            {'error': str(error)},
            status=500
        )




def inicio(request):
    return render(request, 'index.html')

def clientesfront(request):
    return render(request, 'clientes.html')

def ejerciciosfront(request):
    return render(request, 'ejercicios.html')

def entrenadoresfront(request):
    return render(request, 'entrenadores.html')

def planesfront(request):
    return render(request, 'planes.html')

def productosfront(request):
    return render(request, 'productos.html')

def rutinasfront(request):
    return render(request, 'rutinas.html')