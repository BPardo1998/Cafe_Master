// Variables globales
let carrito = [];

// Elementos del DOM
const carritoVacio = document.getElementById('carrito-vacio');
const productosLista = document.getElementById('productos-lista');
const carritoResumen = document.getElementById('carrito-resumen');
const subtotalElement = document.getElementById('subtotal');
const totalElement = document.getElementById('total');
const btnPagar = document.getElementById('btn-pagar');

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('Carrito: DOM cargado');
    inicializarNavegacion();
    cargarCarritoDesdeLocalStorage();
    mostrarCarrito();
});

// Navegación móvil
function inicializarNavegacion() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    let menuAbierto = false;

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            menuAbierto = !menuAbierto;
            navMenu.classList.toggle('active');
            
            // Animación del botón hamburguesa
            const barras = navToggle.querySelectorAll('.bar');
            barras.forEach((barra, index) => {
                if (menuAbierto) {
                    if (index === 0) barra.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) barra.style.opacity = '0';
                    if (index === 2) barra.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    barra.style.transform = 'none';
                    barra.style.opacity = '1';
                }
            });
        });
    }

    // Cerrar menú al hacer clic en un enlace
    const enlacesNavegacion = document.querySelectorAll('.nav-link');
    enlacesNavegacion.forEach(enlace => {
        enlace.addEventListener('click', function() {
            if (menuAbierto) {
                navMenu.classList.remove('active');
                menuAbierto = false;
                const barras = navToggle.querySelectorAll('.bar');
                barras.forEach(barra => {
                    barra.style.transform = 'none';
                    barra.style.opacity = '1';
                });
            }
        });
    });
}

// Cargar carrito desde localStorage
function cargarCarritoDesdeLocalStorage() {
    const carritoGuardado = localStorage.getItem('carritoCafeMaster');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        console.log('Carrito cargado:', carrito);
    }
}

// Guardar carrito en localStorage
function guardarCarritoEnLocalStorage() {
    localStorage.setItem('carritoCafeMaster', JSON.stringify(carrito));
}

// Mostrar carrito
function mostrarCarrito() {
    if (carrito.length === 0) {
        carritoVacio.style.display = 'block';
        productosLista.style.display = 'none';
        carritoResumen.style.display = 'none';
        return;
    }

    carritoVacio.style.display = 'none';
    productosLista.style.display = 'block';
    carritoResumen.style.display = 'block';

    // Limpiar lista de productos
    productosLista.innerHTML = '';

    // Agregar cada producto al carrito
    carrito.forEach((producto, index) => {
        const productoElement = crearElementoProducto(producto, index);
        productosLista.appendChild(productoElement);
    });

    actualizarResumen();
}

// Crear elemento de producto
function crearElementoProducto(producto, index) {
    const div = document.createElement('div');
    div.className = 'producto-carrito';
    div.innerHTML = `
        <div class="producto-imagen">
            <img src="../fotos/Producto.jpg" alt="${producto.nombre}">
        </div>
        <div class="producto-info">
            <div class="producto-nombre">${producto.nombre}</div>
            <div class="producto-precio">${producto.precio}</div>
            <div class="producto-cantidad">
                <div class="cantidad-control">
                    <button class="btn-cantidad" onclick="cambiarCantidad(${index}, -1)">-</button>
                    <span class="cantidad-numero">${producto.cantidad}</span>
                    <button class="btn-cantidad" onclick="cambiarCantidad(${index}, 1)">+</button>
                </div>
                <button class="producto-eliminar" onclick="eliminarProducto(${index})">
                    <i class="fas fa-trash"></i> Eliminar
                </button>
            </div>
        </div>
    `;
    return div;
}

// Cambiar cantidad de producto
function cambiarCantidad(index, cambio) {
    const producto = carrito[index];
    const nuevaCantidad = producto.cantidad + cambio;
    
    if (nuevaCantidad <= 0) {
        eliminarProducto(index);
    } else {
        producto.cantidad = nuevaCantidad;
        guardarCarritoEnLocalStorage();
        mostrarCarrito();
    }
}

// Eliminar producto del carrito
function eliminarProducto(index) {
    carrito.splice(index, 1);
    guardarCarritoEnLocalStorage();
    mostrarCarrito();
    mostrarNotificacion('Producto eliminado del carrito');
}

// Actualizar resumen del carrito
function actualizarResumen() {
    const subtotal = carrito.reduce((sum, item) => {
        const precio = parseInt(item.precio.replace(/[^0-9]/g, ''));
        return sum + (precio * item.cantidad);
    }, 0);

    const envio = 5000;
    const total = subtotal + envio;

    subtotalElement.textContent = `$${subtotal.toLocaleString()}`;
    totalElement.textContent = `$${total.toLocaleString()}`;

    // Habilitar/deshabilitar botón de pago
    if (carrito.length > 0) {
        btnPagar.style.display = 'inline-flex';
    } else {
        btnPagar.style.display = 'none';
    }

    // Actualizar contador del carrito en la navegación
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    const contadorNav = document.querySelector('.carrito-contador-nav');
    if (contadorNav) {
        contadorNav.textContent = totalItems;
        contadorNav.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Limpiar carrito
function limpiarCarrito() {
    carrito = [];
    guardarCarritoEnLocalStorage();
    mostrarCarrito();
    mostrarNotificacion('Carrito limpiado');
}

// Mostrar notificación
function mostrarNotificacion(mensaje, tipo = 'success') {
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion notificacion-${tipo}`;
    notificacion.innerHTML = `
        <div class="notificacion-contenido">
            <i class="fas fa-${tipo === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${mensaje}</span>
        </div>
    `;
    
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${tipo === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    document.body.appendChild(notificacion);
    
    // Mostrar notificación
    setTimeout(() => {
        notificacion.style.transform = 'translateX(0)';
    }, 100);
    
    // Ocultar notificación después de 4 segundos
    setTimeout(() => {
        notificacion.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notificacion)) {
                document.body.removeChild(notificacion);
            }
        }, 300);
    }, 4000);
}

// Manejar el evento de redimensionamiento de ventana
window.addEventListener('resize', function() {
    const navMenu = document.querySelector('.nav-menu');
    const navToggle = document.querySelector('.nav-toggle');
    
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const barras = navToggle.querySelectorAll('.bar');
        barras.forEach(barra => {
            barra.style.transform = 'none';
            barra.style.opacity = '1';
        });
    }
});

// Exportar funciones para uso global
window.limpiarCarrito = limpiarCarrito; 