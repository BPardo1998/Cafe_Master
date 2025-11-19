// Variables globales
let carrito = [];
let metodoPagoSeleccionado = null;

// Elementos del DOM
const productosResumen = document.getElementById('productos-resumen');
const subtotalResumen = document.getElementById('subtotal-resumen');
const totalResumen = document.getElementById('total-resumen');
const metodosPago = document.querySelectorAll('.metodo-pago');
const formulariosMetodo = document.querySelectorAll('.formulario-metodo');

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('Pasarela de pagos: DOM cargado');
    inicializarNavegacion();
    cargarCarritoDesdeLocalStorage();
    mostrarResumenCompra();
    inicializarMetodosPago();
    inicializarFormularios();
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
        console.log('Carrito cargado en pasarela:', carrito);
    }
    
    // Si no hay productos, redirigir al carrito
    if (carrito.length === 0) {
        window.location.href = '../carrito/index.html';
    }
}

// Mostrar resumen de compra
function mostrarResumenCompra() {
    if (carrito.length === 0) return;

    // Limpiar resumen
    productosResumen.innerHTML = '';

    // Agregar cada producto al resumen
    carrito.forEach(producto => {
        const productoElement = document.createElement('div');
        productoElement.className = 'producto-resumen';
        productoElement.innerHTML = `
            <div class="producto-info-resumen">
                <div class="producto-nombre-resumen">${producto.nombre}</div>
                <div class="producto-cantidad-resumen">Cantidad: ${producto.cantidad}</div>
            </div>
            <div class="producto-precio-resumen">${producto.precio}</div>
        `;
        productosResumen.appendChild(productoElement);
    });

    // Calcular totales
    const subtotal = carrito.reduce((sum, item) => {
        const precio = parseInt(item.precio.replace(/[^0-9]/g, ''));
        return sum + (precio * item.cantidad);
    }, 0);

    const envio = 5000;
    const total = subtotal + envio;

    subtotalResumen.textContent = `$${subtotal.toLocaleString()}`;
    totalResumen.textContent = `$${total.toLocaleString()}`;

    // Actualizar contador del carrito en la navegación
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    const contadorNav = document.querySelector('.carrito-contador-nav');
    if (contadorNav) {
        contadorNav.textContent = totalItems;
        contadorNav.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Inicializar métodos de pago
function inicializarMetodosPago() {
    metodosPago.forEach(metodo => {
        metodo.addEventListener('click', function() {
            const metodoValue = this.getAttribute('data-metodo');
            seleccionarMetodoPago(metodoValue);
        });
    });
}

// Seleccionar método de pago
function seleccionarMetodoPago(metodo) {
    // Remover selección anterior
    metodosPago.forEach(m => m.classList.remove('seleccionado'));
    formulariosMetodo.forEach(f => f.style.display = 'none');

    // Seleccionar nuevo método
    const metodoElement = document.querySelector(`[data-metodo="${metodo}"]`);
    if (metodoElement) {
        metodoElement.classList.add('seleccionado');
        metodoPagoSeleccionado = metodo;
    }

    // Mostrar formulario correspondiente
    const formulario = document.getElementById(`formulario-${metodo}`);
    if (formulario) {
        formulario.style.display = 'block';
    }
}

// Inicializar formularios
function inicializarFormularios() {
    // Formulario Nequi
    const formNequi = document.querySelector('#formulario-nequi .form-pago');
    if (formNequi) {
        formNequi.addEventListener('submit', function(e) {
            e.preventDefault();
            procesarPagoNequi();
        });
    }

    // Formulario Tarjeta
    const formTarjeta = document.querySelector('#formulario-tarjeta .form-pago');
    if (formTarjeta) {
        formTarjeta.addEventListener('submit', function(e) {
            e.preventDefault();
            procesarPagoTarjeta();
        });
    }

    // Validación de campos de tarjeta
    const tarjetaNumero = document.getElementById('tarjeta-numero');
    if (tarjetaNumero) {
        tarjetaNumero.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim();
        });
    }

    const tarjetaFecha = document.getElementById('tarjeta-fecha');
    if (tarjetaFecha) {
        tarjetaFecha.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
        });
    }

    const tarjetaCvv = document.getElementById('tarjeta-cvv');
    if (tarjetaCvv) {
        tarjetaCvv.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '').substring(0, 4);
        });
    }
}

// Procesar pago con Nequi
function procesarPagoNequi() {
    const celular = document.getElementById('nequi-celular').value;
    const codigo = document.getElementById('nequi-codigo').value;

    if (!celular || !codigo) {
        mostrarNotificacion('Por favor completa todos los campos', 'error');
        return;
    }

    // Simulación de procesamiento
    mostrarNotificacion('Procesando pago con Nequi...', 'success');
    
    setTimeout(() => {
        mostrarNotificacion('¡Pago exitoso! Tu pedido ha sido confirmado', 'success');
        limpiarCarrito();
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 2000);
    }, 3000);
}

// Procesar pago con tarjeta
function procesarPagoTarjeta() {
    const numero = document.getElementById('tarjeta-numero').value;
    const fecha = document.getElementById('tarjeta-fecha').value;
    const cvv = document.getElementById('tarjeta-cvv').value;
    const nombre = document.getElementById('tarjeta-nombre').value;

    if (!numero || !fecha || !cvv || !nombre) {
        mostrarNotificacion('Por favor completa todos los campos', 'error');
        return;
    }

    // Validaciones básicas
    if (numero.replace(/\s/g, '').length < 13) {
        mostrarNotificacion('Número de tarjeta inválido', 'error');
        return;
    }

    if (!/^\d{2}\/\d{2}$/.test(fecha)) {
        mostrarNotificacion('Fecha de vencimiento inválida', 'error');
        return;
    }

    if (cvv.length < 3) {
        mostrarNotificacion('CVV inválido', 'error');
        return;
    }

    // Simulación de procesamiento
    mostrarNotificacion('Procesando pago con tarjeta...', 'success');
    
    setTimeout(() => {
        mostrarNotificacion('¡Pago exitoso! Tu pedido ha sido confirmado', 'success');
        limpiarCarrito();
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 2000);
    }, 3000);
}

// Confirmar transferencia
function confirmarTransferencia() {
    mostrarNotificacion('Transferencia confirmada. Envía el comprobante por WhatsApp al +57 300 123 4567', 'success');
    limpiarCarrito();
    setTimeout(() => {
        window.location.href = '../index.html';
    }, 3000);
}

// Confirmar contra entrega
function confirmarContraEntrega() {
    mostrarNotificacion('¡Pedido confirmado! Te contactaremos para coordinar la entrega', 'success');
    limpiarCarrito();
    setTimeout(() => {
        window.location.href = '../index.html';
    }, 3000);
}

// Limpiar carrito
function limpiarCarrito() {
    localStorage.removeItem('carritoCafeMaster');
    carrito = [];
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
window.confirmarTransferencia = confirmarTransferencia;
window.confirmarContraEntrega = confirmarContraEntrega; 