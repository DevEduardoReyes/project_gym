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

    path('ventas/', views.listar_ventas),
    path('clientes/', views.listar_clientes),
    path('entrenadores/', views.listar_entrenadores),
    path('productos/', views.listar_productos),
    path('planes/', views.listar_planes),
    path('rutinas/', views.listar_rutinas),
    path('ejercicios/', views.listar_ejercicios),

    path('entrenadores/crear/', views.crear_entrenador),
    path('clientes/crear/', views.crear_cliente),
    path('productos/crear/', views.crear_producto),
    path('ejercicios/crear/', views.crear_ejercicio),
    path('membresias/crear/', views.crear_membresia),
    path('pagos/crear/', views.crear_pago),
    path('asistencia/crear/', views.crear_asistencia),
    path('rutinas/crear/', views.crear_rutina),
    
    path('membresias/actualizar-estado/', views.actualizar_estado_membresia),
    path('productos/actualizar-precio/', views.actualizar_precio_producto),
    path('planes/actualizar-mensualidad/', views.actualizar_mensualidad_plan),
    path('productos/actualizar-existencias/', views.actualizar_existencias_producto),
    path('clientes/actualizar-entrenador/', views.actualizar_entrenador_cliente),

]