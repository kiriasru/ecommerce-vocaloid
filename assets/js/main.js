import { productosData } from './productos.js';
import { agregarAlCarrito } from './carrito.js';
import { renderProductos, renderPaginacion, actualizarContadorCarrito, mostrarMensajeProductoAgregado, mostrarCarrito } from './ui.js';

const ITEMS_PER_PAGE = 9;
let productos = productosData;
let paginaActual = 1;

document.addEventListener('DOMContentLoaded', () => {
    renderProductos(productos, paginaActual, ITEMS_PER_PAGE, agregarProductoAlCarrito);
    renderPaginacion(productos, paginaActual, ITEMS_PER_PAGE, cambiarPagina);
    actualizarContadorCarrito();

    document.getElementById('buscador').addEventListener('input', filtrarProductos);
});

function filtrarProductos() {
    const filtro = document.getElementById('buscador').value.trim().toLowerCase();
    paginaActual = 1;
    if (filtro === '') {
        productos = productosData;
    } else {
        productos = productosData.filter(p => p.nombre.toLowerCase().includes(filtro));
    }
    renderProductos(productos, paginaActual, ITEMS_PER_PAGE, agregarProductoAlCarrito);
    renderPaginacion(productos, paginaActual, ITEMS_PER_PAGE, cambiarPagina);
}

function cambiarPagina(nuevaPagina) {
    paginaActual = nuevaPagina;
    renderProductos(productos, paginaActual, ITEMS_PER_PAGE, agregarProductoAlCarrito);
    renderPaginacion(productos, paginaActual, ITEMS_PER_PAGE, cambiarPagina);
}

function agregarProductoAlCarrito(id, cantidad) {
    const producto = productosData.find(p => p.id === id);
    if (!producto) return;

    if (isNaN(cantidad) || cantidad < 1) {
        alert('Por favor ingresa una cantidad válida');
        return;
    }

    agregarAlCarrito(producto, cantidad);
    actualizarContadorCarrito();
    mostrarMensajeProductoAgregado(producto.nombre, cantidad);
}

window.mostrarCarrito = mostrarCarrito;