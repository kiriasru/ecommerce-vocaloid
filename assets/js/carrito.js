let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

export function obtenerCarrito() {
    return carrito;
}

export function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

export function agregarAlCarrito(producto, cantidad) {
    const index = carrito.findIndex(item => item.id === producto.id);
    if (index === -1) {
        carrito.push({ ...producto, count: cantidad });
    } else {
        carrito[index].count += cantidad;
    }
    guardarCarrito();
}

export function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    guardarCarrito();
}

export function obtenerTotalItems() {
    return carrito.reduce((acc, item) => acc + item.count, 0);
}

export function obtenerSubtotal() {
    return carrito.reduce((acc, item) => acc + item.precio * item.count, 0);
}