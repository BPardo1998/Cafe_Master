// Variables globales
let carrito = [];
let currentImageIndex = 0;
let menuAbierto = false;
const heroImages = [
    'fotos/Mata de cafe.jpg',
    'fotos/Mata de cafe2.jpg',
    'fotos/Mata de cafe3.jpg',
    'fotos/Mata de cafe4.jpg',
    'fotos/Mata de cafe5.jpg',
    'fotos/Mata de cafe6.jpg',
    'fotos/Mata de cafe7jpg.jpg'
];

// Elementos del DOM
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const botonesAgregarCarrito = document.querySelectorAll('.agregar-carrito');
const formularioContacto = document.querySelector('.formulario-contacto');

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM cargado, iniciando funcionalidades...');
    inicializarNavegacion();
    inicializarAnimaciones();
    inicializarCarrito();
    inicializarFormulario();
    inicializarScrollSuave();
    inicializarEfectosHover();
    inicializarImagenesAleatorias();
    inicializarGaleria();
    inicializarProductosDestacados();
    crearParticulas();
    cargarTema();
    inicializarContadorProductos();
});

// Función para inicializar las imágenes aleatorias del hero
function inicializarImagenesAleatorias() {
    console.log('Inicializando imágenes del hero...');
    
    // Obtener todas las imágenes del hero
    const images = document.querySelectorAll('.hero-image');
    const indicators = document.querySelectorAll('.indicator');
    console.log('Imágenes encontradas:', images.length);
    console.log('Indicadores encontrados:', indicators.length);
    
    if (images.length === 0) {
        console.log('No se encontraron imágenes del hero');
        return;
    }
    
    // Asegurar que la primera imagen esté activa
    images.forEach((img, index) => {
        if (index === 0) {
            img.classList.add('active');
        } else {
            img.classList.remove('active');
        }
    });
    
    // Asegurar que el primer indicador esté activo
    indicators.forEach((indicator, index) => {
        if (index === 0) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
    
    // Función para cambiar imagen
    function cambiarImagen() {
        console.log('Cambiando imagen...');
        
        // Remover clase active de la imagen actual
        images[currentImageIndex].classList.remove('active');
        indicators[currentImageIndex].classList.remove('active');
        
        // Avanzar al siguiente índice
        currentImageIndex = (currentImageIndex + 1) % images.length;
        
        // Activar la nueva imagen
        images[currentImageIndex].classList.add('active');
        indicators[currentImageIndex].classList.add('active');
        
        console.log('Imagen activa:', currentImageIndex + 1);
    }
    
    // Agregar click a los indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            // Remover clase active de la imagen actual
            images[currentImageIndex].classList.remove('active');
            indicators[currentImageIndex].classList.remove('active');
            
            // Cambiar a la imagen seleccionada
            currentImageIndex = index;
            
            // Activar la nueva imagen
            images[currentImageIndex].classList.add('active');
            indicators[currentImageIndex].classList.add('active');
            
            console.log('Imagen seleccionada manualmente:', currentImageIndex + 1);
        });
    });
    
    // Cambiar imagen cada 5 segundos
    setInterval(cambiarImagen, 5000);
    console.log('Intervalo configurado cada 5 segundos');
    
    // Iniciar el primer cambio después de 5 segundos
    setTimeout(cambiarImagen, 5000);
}

// Navegación móvil mejorada
function inicializarNavegacion() {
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

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (menuAbierto && !navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            menuAbierto = false;
            const barras = navToggle.querySelectorAll('.bar');
            barras.forEach(barra => {
                barra.style.transform = 'none';
                barra.style.opacity = '1';
            });
        }
    });
}

// Animaciones al hacer scroll mejoradas
function inicializarAnimaciones() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animación especial para contadores
                if (entry.target.classList.contains('contador')) {
                    animarContadores(entry.target);
                }

                // Animación para productos destacados
                if (entry.target.classList.contains('producto-destacado')) {
                    entry.target.style.animationDelay = `${entry.target.dataset.delay || 0}s`;
                }
            }
        });
    }, observerOptions);

    // Observar elementos con animación
    const elementosAnimados = document.querySelectorAll('.fade-in-up, .scroll-visible, .producto-destacado, .paso-proceso, .foto-familia, .galeria-item');
    elementosAnimados.forEach((el, index) => {
        el.dataset.delay = (index * 0.1).toString();
        observer.observe(el);
    });
}

// Animación de contadores
function animarContadores(elemento) {
    const target = parseInt(elemento.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        elemento.textContent = Math.floor(current);
    }, 16);
}

// Funcionalidad del carrito mejorada
function inicializarCarrito() {
    botonesAgregarCarrito.forEach(boton => {
        boton.addEventListener('click', function(e) {
            e.preventDefault();
            
            const tarjeta = boton.closest('.tarjeta-producto, .producto-destacado');
            const nombre = tarjeta.querySelector('h3').textContent;
            const precio = tarjeta.querySelector('.precio, .precio-destacado').textContent;
            
            agregarAlCarrito(nombre, precio);
            mostrarNotificacion(`${nombre} agregado al carrito`);
            
            // Animación del botón
            boton.style.transform = 'scale(0.95)';
            setTimeout(() => {
                boton.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

function agregarAlCarrito(nombre, precio) {
    const producto = {
        id: Date.now(),
        nombre: nombre,
        precio: precio,
        cantidad: 1
    };

    const productoExistente = carrito.find(item => item.nombre === nombre);
    
    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push(producto);
    }

    actualizarCarrito();
    guardarCarritoEnLocalStorage();
    actualizarContadorCarrito();
}

function actualizarCarrito() {
    const total = carrito.reduce((sum, item) => {
        const precio = parseInt(item.precio.replace(/[^0-9]/g, ''));
        return sum + (precio * item.cantidad);
    }, 0);

    console.log('Carrito actualizado:', carrito);
    console.log('Total:', total);
}

function actualizarContadorCarrito() {
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    
    // Actualizar contador en la navegación
    const contadorNav = document.querySelector('.carrito-contador-nav');
    if (contadorNav) {
        contadorNav.textContent = totalItems;
        contadorNav.style.display = totalItems > 0 ? 'flex' : 'none';
    }
    
    // Crear o actualizar contador visual flotante
    let contador = document.querySelector('.carrito-contador');
    if (!contador) {
        contador = document.createElement('div');
        contador.className = 'carrito-contador';
        contador.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: var(--color-secondary);
            color: white;
            border-radius: 50%;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            z-index: 1001;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        `;
        document.body.appendChild(contador);
    }
    
    contador.textContent = totalItems;
    contador.style.display = totalItems > 0 ? 'flex' : 'none';
}

function guardarCarritoEnLocalStorage() {
    localStorage.setItem('carritoCafeMaster', JSON.stringify(carrito));
}

function cargarCarritoDesdeLocalStorage() {
    const carritoGuardado = localStorage.getItem('carritoCafeMaster');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        actualizarCarrito();
        actualizarContadorCarrito();
    }
}

// Formulario de contacto mejorado
function inicializarFormulario() {
    if (formularioContacto) {
        formularioContacto.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validarFormulario(this)) {
                const formData = new FormData(this);
                const datos = {
                    nombre: formData.get('nombre'),
                    email: formData.get('email'),
                    telefono: formData.get('telefono'),
                    mensaje: formData.get('mensaje')
                };

                enviarMensaje(datos);
            }
        });

        // Validación en tiempo real
        const campos = formularioContacto.querySelectorAll('input, textarea');
        campos.forEach(campo => {
            campo.addEventListener('blur', function() {
                validarCampo(this);
            });
            
            campo.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validarCampo(this);
                }
            });
        });
    }
}

function validarCampo(campo) {
    const valor = campo.value.trim();
    let valido = true;
    let mensaje = '';

    switch (campo.type) {
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            valido = emailRegex.test(valor);
            mensaje = 'Por favor ingresa un email válido';
            break;
        case 'tel':
            const telefonoRegex = /^[\d\s\-\+\(\)]+$/;
            valido = telefonoRegex.test(valor) && valor.length >= 7;
            mensaje = 'Por favor ingresa un teléfono válido';
            break;
        default:
            valido = valor.length >= 2;
            mensaje = 'Este campo es requerido';
    }

    if (!valido && valor !== '') {
        campo.classList.add('error');
        mostrarErrorCampo(campo, mensaje);
    } else {
        campo.classList.remove('error');
        removerErrorCampo(campo);
    }

    return valido;
}

function mostrarErrorCampo(campo, mensaje) {
    let errorDiv = campo.parentNode.querySelector('.error-mensaje');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'error-mensaje';
        errorDiv.style.cssText = `
            color: #dc3545;
            font-size: 0.8rem;
            margin-top: 0.25rem;
        `;
        campo.parentNode.appendChild(errorDiv);
    }
    errorDiv.textContent = mensaje;
}

function removerErrorCampo(campo) {
    const errorDiv = campo.parentNode.querySelector('.error-mensaje');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function validarFormulario(formulario) {
    const campos = formulario.querySelectorAll('input[required], textarea[required]');
    let valido = true;
    
    campos.forEach(campo => {
        if (!validarCampo(campo)) {
            valido = false;
        }
    });
    
    return valido;
}

function enviarMensaje(datos) {
    // Mostrar loading
    const boton = formularioContacto.querySelector('button[type="submit"]');
    const textoOriginal = boton.textContent;
    boton.innerHTML = '<span class="loading"></span> Enviando...';
    boton.disabled = true;

    // Simulación de envío
    setTimeout(() => {
        mostrarNotificacion('Mensaje enviado correctamente. Te contactaremos pronto.');
        formularioContacto.reset();
        
        // Restaurar botón
        boton.innerHTML = textoOriginal;
        boton.disabled = false;
        
        console.log('Datos del mensaje:', datos);
    }, 2000);
}

// Scroll suave mejorado
function inicializarScrollSuave() {
    const enlacesInternos = document.querySelectorAll('a[href^="#"]');
    
    enlacesInternos.forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            e.preventDefault();
            
            const objetivo = document.querySelector(this.getAttribute('href'));
            if (objetivo) {
                const offsetTop = objetivo.offsetTop - 80; // Ajuste para el header fijo
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Efectos hover mejorados
function inicializarEfectosHover() {
    const elementosHover = document.querySelectorAll('.tarjeta-producto, .paso-proceso, .foto-familia, .galeria-item, .producto-destacado');
    
    elementosHover.forEach(elemento => {
        elemento.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        elemento.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Inicializar galería interactiva
function inicializarGaleria() {
    const galeriaItems = document.querySelectorAll('.galeria-item');
    
    galeriaItems.forEach(item => {
        item.addEventListener('click', function() {
            const imagen = this.querySelector('img');
            const titulo = this.querySelector('h3').textContent;
            const descripcion = this.querySelector('p').textContent;
            
            mostrarModalGaleria(imagen.src, titulo, descripcion);
        });
    });
}

function mostrarModalGaleria(src, titulo, descripcion) {
    const modal = document.createElement('div');
    modal.className = 'modal-galeria';
    modal.innerHTML = `
        <div class="modal-contenido">
            <span class="cerrar-modal">&times;</span>
            <img src="${src}" alt="${titulo}">
            <h3>${titulo}</h3>
            <p>${descripcion}</p>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const contenido = modal.querySelector('.modal-contenido');
    contenido.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 15px;
        max-width: 90%;
        max-height: 90%;
        position: relative;
        transform: scale(0.7);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(modal);
    
    // Animar entrada
    setTimeout(() => {
        modal.style.opacity = '1';
        contenido.style.transform = 'scale(1)';
    }, 10);
    
    // Cerrar modal
    const cerrar = modal.querySelector('.cerrar-modal');
    cerrar.addEventListener('click', () => cerrarModal(modal));
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            cerrarModal(modal);
        }
    });
}

function cerrarModal(modal) {
    const contenido = modal.querySelector('.modal-contenido');
    modal.style.opacity = '0';
    contenido.style.transform = 'scale(0.7)';
    
    setTimeout(() => {
        document.body.removeChild(modal);
    }, 300);
}

// Inicializar productos destacados
function inicializarProductosDestacados() {
    const productosDestacados = document.querySelectorAll('.producto-destacado');
    
    productosDestacados.forEach(producto => {
        const imagen = producto.querySelector('img');
        const badge = producto.querySelector('[class*="badge-"]');
        
        // Efecto parallax en imagen
        producto.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const moveX = (x - centerX) / 20;
            const moveY = (y - centerY) / 20;
            
            imagen.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
        });
        
        producto.addEventListener('mouseleave', function() {
            imagen.style.transform = 'scale(1.1) translate(0, 0)';
        });
    });
}

// Contador de productos
function inicializarContadorProductos() {
    const productos = document.querySelectorAll('.tarjeta-producto, .producto-destacado');
    const contador = document.createElement('div');
    contador.className = 'contador-productos';
    contador.innerHTML = `
        <div class="contador-info">
            <i class="fas fa-coffee"></i>
            <span>${productos.length} Productos Disponibles</span>
        </div>
    `;
    
    contador.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: var(--color-primary);
        color: white;
        padding: 10px 15px;
        border-radius: 25px;
        font-size: 0.9rem;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(contador);
    
    // Mostrar después de 2 segundos
    setTimeout(() => {
        contador.style.opacity = '1';
        contador.style.transform = 'translateY(0)';
    }, 2000);
}

// Notificaciones mejoradas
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
        background: ${tipo === 'success' ? 'var(--color-green)' : '#dc3545'};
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

// Efectos de partículas mejorados
function crearParticulas() {
    const particulasContainer = document.createElement('div');
    particulasContainer.className = 'particulas-fondo';
    particulasContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    
    document.body.appendChild(particulasContainer);
    
    for (let i = 0; i < 30; i++) {
        const particula = document.createElement('div');
        particula.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(139, 69, 19, ${Math.random() * 0.3 + 0.1});
            border-radius: 50%;
            animation: flotar ${Math.random() * 10 + 10}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        
        particulasContainer.appendChild(particula);
    }
}

// Función para manejar el cambio de tema
function cambiarTema() {
    const body = document.body;
    const temaActual = body.getAttribute('data-tema') || 'claro';
    const nuevoTema = temaActual === 'claro' ? 'oscuro' : 'claro';
    
    body.setAttribute('data-tema', nuevoTema);
    localStorage.setItem('temaCafeMaster', nuevoTema);
}

// Cargar tema guardado
function cargarTema() {
    const temaGuardado = localStorage.getItem('temaCafeMaster');
    if (temaGuardado) {
        document.body.setAttribute('data-tema', temaGuardado);
    }
}

// Manejar visibilidad en scroll
function manejarVisibilidadScroll() {
    const elementos = document.querySelectorAll('.elemento-scroll');
    
    const observador = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            } else {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(50px)';
            }
        });
    });
    
    elementos.forEach(elemento => {
        observador.observe(elemento);
    });
}

// Inicializar todas las funcionalidades adicionales
document.addEventListener('DOMContentLoaded', function() {
    cargarCarritoDesdeLocalStorage();
    cargarTema();
    manejarVisibilidadScroll();
});

// Manejar el evento de redimensionamiento de ventana
window.addEventListener('resize', function() {
    if (window.innerWidth > 768 && menuAbierto) {
        navMenu.classList.remove('active');
        menuAbierto = false;
        const barras = navToggle.querySelectorAll('.bar');
        barras.forEach(barra => {
            barra.style.transform = 'none';
            barra.style.opacity = '1';
        });
    }
});

// Función para exportar datos del carrito
function exportarCarrito() {
    const datosCarrito = {
        productos: carrito,
        total: carrito.reduce((sum, item) => {
            const precio = parseInt(item.precio.replace(/[^0-9]/g, ''));
            return sum + (precio * item.cantidad);
        }, 0),
        fecha: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(datosCarrito, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'carrito-cafe-master.json';
    a.click();
    URL.revokeObjectURL(url);
}

// Función para limpiar carrito
function limpiarCarrito() {
    carrito = [];
    localStorage.removeItem('carritoCafeMaster');
    actualizarCarrito();
    actualizarContadorCarrito();
    mostrarNotificacion('Carrito limpiado');
}

// Exportar funciones para uso global
window.CafeMaster = {
    agregarAlCarrito,
    limpiarCarrito,
    exportarCarrito,
    cambiarTema,
    mostrarNotificacion
}; 