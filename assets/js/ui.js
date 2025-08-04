import { obtenerCarrito, agregarAlCarrito, eliminarDelCarrito, obtenerTotalItems, obtenerSubtotal } from './carrito.js';

export function renderProductos(productos, paginaActual, ITEMS_PER_PAGE, agregarCallback) {
    const contenedorProductos = document.getElementById('contenedor-productos');
    if (productos.length === 0) {
        contenedorProductos.innerHTML = `<p class="text-center">No se encontraron productos.</p>`;
        document.getElementById('paginacion').innerHTML = '';
        return;
    }

    const inicio = (paginaActual - 1) * ITEMS_PER_PAGE;
    const fin = inicio + ITEMS_PER_PAGE;
    const productosPagina = productos.slice(inicio, fin);

    let html = '';
    productosPagina.forEach(producto => {
        html += `
            <div class="col-sm-12 col-md-4 mb-4">
                <div class="card h-100">
                    <img src="${producto.imagen}" alt="${producto.nombre}" class="card-img-top img-product" />
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${producto.nombre}</h5>
                        <p class="card-text flex-grow-1">${producto.descripcion}</p>
                        <p class="card-text fw-bold">L. ${producto.precio.toFixed(2)}</p>
                        <div class="input-group mb-3">
                            <input type="number" class="form-control" min="1" value="1" aria-label="Cantidad" id="cantidad-${producto.id}" />
                            <button class="btn btn-dark btn-agregar" data-id="${producto.id}">Agregar al carrito</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    contenedorProductos.innerHTML = html;

    document.querySelectorAll('.btn-agregar').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const inputCantidad = document.getElementById(`cantidad-${id}`);
            const cantidad = parseInt(inputCantidad.value);
            agregarCallback(id, cantidad);
            inputCantidad.value = 1;
        });
    });
} // Fin de renderProductos

export function renderPaginacion(productos, paginaActual, ITEMS_PER_PAGE, cambiarPaginaCallback) {
    const totalPaginas = Math.ceil(productos.length / ITEMS_PER_PAGE);
    const paginacion = document.getElementById('paginacion');
    if (totalPaginas <= 1) {
        paginacion.innerHTML = '';
        return;
    }

    let html = '';
    for (let i = 1; i <= totalPaginas; i++) {
        html += `
            <li class="page-item ${i === paginaActual ? 'active' : ''}">
                <a class="page-link" href="#" data-page="${i}">${i}</a>
            </li>
        `;
    }
    paginacion.innerHTML = html;

    paginacion.querySelectorAll('a.page-link').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const nuevaPagina = parseInt(link.dataset.page);
            cambiarPaginaCallback(nuevaPagina);
        });
    });
} // Fin de renderPaginacion

export function actualizarContadorCarrito() {
    const carCount = document.getElementById('car-count');
    if (!carCount) return;
    const totalItems = obtenerTotalItems();

    if (totalItems > 0) {
        carCount.textContent = totalItems;
        carCount.style.display = 'inline-block';
    } else {
        carCount.style.display = 'none';
    }
} // Fin de actualizarContadorCarrito

export function mostrarMensajeProductoAgregado(nombreProducto, cantidad) {
    const mensaje = `${cantidad} x "${nombreProducto}" agregado${cantidad > 1 ? 's' : ''} al carrito.`;
    const modalMensaje = document.getElementById('addedProductMessage');
    modalMensaje.textContent = mensaje;

    const addedProductModal = new bootstrap.Modal(document.getElementById('addedProductModal'));
    addedProductModal.show();
} // Fin de mostrarMensajeProductoAgregado

export function mostrarCarrito() {
    const carrito = obtenerCarrito();
    const tableContainer = document.querySelector('.validate-car');
    const messageEmpty = document.querySelector('.message-car');
    const tableP = document.getElementById('list-products');
    const tableDetailP = document.getElementById('detail-products');

    if (carrito.length === 0) {
        tableContainer.setAttribute('hidden', true);
        messageEmpty.removeAttribute('hidden');
        tableP.innerHTML = '';
        tableDetailP.innerHTML = '';
        return;
    }

    messageEmpty.setAttribute('hidden', true);
    tableContainer.removeAttribute('hidden');

    let html = '';
    let subtotal = 0;

    carrito.forEach((item, i) => {
        html += `
            <tr>
                <td>${i + 1}</td>
                <td style="width:120px"><img src="${item.imagen}" alt="${item.nombre}" class="img-list-products"></td>
                <td>${item.nombre}</td>
                <td>${item.count}</td>
                <td>L. ${item.precio.toFixed(2)}</td>
                <td><button class="btn btn-danger btn-sm btn-eliminar" data-index="${i}">X</button></td>
            </tr>
        `;
        subtotal += item.precio * item.count;
    });

    tableP.innerHTML = html;

    const impuesto = subtotal * 0.15;
    const total = subtotal + impuesto;

    tableDetailP.innerHTML = `
        <tr>
            <td>L. ${subtotal.toFixed(2)}</td>
            <td>L. ${impuesto.toFixed(2)}</td>
            <td>L. ${total.toFixed(2)}</td>
        </tr>
    `;

    document.querySelectorAll('.btn-eliminar').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.index);
            eliminarDelCarrito(idx);
            mostrarCarrito();
            actualizarContadorCarrito();
        });
    });
} // Fin de mostrarCarrito