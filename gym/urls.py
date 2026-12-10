from django.urls import path
from . import views

urlpatterns = [
    path('membresias/', views.listar_membresias),
    path('ingresos-planes/', views.ingresos_por_plan),
    path('planes-contratados/', views.planes_mas_contratados),
    path('membresias-por-vencer/', views.membresias_por_vencer),
    path('clientes-asistencia/', views.clientes_mayor_asistencia),
    path('entrenadores-clientes/', views.entrenadores_mas_clientes),
    path('productos-vendidos/', views.productos_mas_vendidos),

    path('ventas/', views.listar_ventas, name='ventas'),
    path('clientes/', views.listar_clientes, name='clientes'),
    path('entrenadores/', views.listar_entrenadores, name='entrenadores'),
    path('productos/', views.listar_productos,name='productos'),
    path('planes/', views.listar_planes, name='planes'),
    path('rutinas/', views.listar_rutinas, name='rutinas'),
    path('ejercicios/', views.listar_ejercicios, name='ejercicios'),

    path('entrenadores/crear/', views.crear_entrenador, name='registrar_entrenador'),
    path('clientes/crear/', views.crear_cliente, name='registrar_cliente'),
    path('productos/crear/', views.crear_producto, name='registrar_producto'),
    path('ejercicios/crear/', views.crear_ejercicio, name='registrar_ejercicio'),
    path('asistencia/crear/', views.crear_asistencia),
    path('rutinas/crear/', views.crear_rutina, name='registrar_rutina'),
    path('membresias/crear/',views.crear_membresia,name='crear_membresia'
),
    
    path('membresias/actualizar-estado/', views.actualizar_estado_membresia, name='actualizar_estado'),
    path('productos/actualizar-precio/', views.actualizar_precio_producto,name='actualizar_producto'),
    path('planes/actualizar-mensualidad/', views.actualizar_mensualidad_plan),
    path('productos/actualizar-existencias/', views.actualizar_existencias_producto),
    path('clientes/actualizar-entrenador/', views.actualizar_entrenador_cliente, name='cambiar_entrenador'),

    path('clientesfront/', views.clientesfront, name='clientesfront'),
    path('ejerciciosfront/', views.ejerciciosfront, name='ejerciciosfront'),
    path('entrenadoresfront/', views.entrenadoresfront, name='entrenadoresfront'),
    path('planesfront/', views.planesfront, name='planesfront'),
    path('productosfront/', views.productosfront, name='productosfront'),
    path('rutinasfront/', views.rutinasfront, name='rutinasfront'),
    path('inicio/', views.inicio, name='inicio'),
    path('clientes/buscar-nombre/',views.buscar_cliente_nombre,name='buscar_cliente_nombre'),
    path('clienteperfil/', views.clienteperfil, name='clienteperfil'),
    path('membresias/crear/',views.crear_membresia,name='crear_membresia'),
    path('membresias/consultar-precio/',views.consultar_precio_membresia,name='consultar_precio_membresia'),
    path('pagos/crear/',views.crear_pago,name='crear_pago'),
   


]