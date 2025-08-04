// Carrito de Compras - Pastelería Dulce Sabor
// Autor: Sistema de Carrito
// Fecha: 2024

// Variables globales
let cart = [];
let cartTotal = 0;

// Elementos del DOM
const cartButton = document.getElementById('cart-button');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartItems = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
    setupEventListeners();
    loadCartFromStorage();
});

/**
 * Inicializa el carrito
 */
function initializeCart() {
    console.log('Inicializando carrito de compras...');
    updateCartDisplay();
}

/**
 * Configura los event listeners
 */
function setupEventListeners() {
    // Botones de añadir al carrito
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const name = this.getAttribute('data-name');
            const price = parseInt(this.getAttribute('data-price'));
            addToCart(name, price);
        });
    });

    // Event listeners del modal del carrito
    cartButton.addEventListener('click', openCartModal);
    closeCart.addEventListener('click', closeCartModal);
    closeCartBtn.addEventListener('click', closeCartModal);
    
    // Cerrar modal al hacer clic fuera de él
    cartModal.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            closeCartModal();
        }
    });

    // Botón de finalizar compra
    checkoutBtn.addEventListener('click', checkout);

    // Navegación suave para enlaces internos
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Manejo del formulario de contacto
    const contactForm = document.querySelector('#contacto form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
}

/**
 * Añade un producto al carrito
 * @param {string} name - Nombre del producto
 * @param {number} price - Precio del producto
 */
function addToCart(name, price) {
    console.log(`Añadiendo al carrito: ${name} - $${price}`);
    
    // Buscar si el producto ya existe en el carrito
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        // Incrementar cantidad si ya existe
        existingItem.quantity += 1;
        console.log(`Producto existente, cantidad actualizada: ${existingItem.quantity}`);
    } else {
        // Añadir nuevo producto
        const newItem = {
            name: name,
            price: price,
            quantity: 1
        };
        cart.push(newItem);
        console.log('Nuevo producto añadido al carrito');
    }
    
    // Actualizar total y guardar en localStorage
    updateCartTotal();
    saveCartToStorage();
    updateCartDisplay();
    
    // Mostrar notificación
    showNotification(`${name} añadido al carrito`);
}

/**
 * Actualiza el total del carrito
 */
function updateCartTotal() {
    cartTotal = cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
    console.log(`Total del carrito actualizado: $${cartTotal}`);
}

/**
 * Actualiza la visualización del carrito
 */
function updateCartDisplay() {
    // Actualizar contador
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Actualizar items del carrito en el modal
    renderCartItems();
    
    // Actualizar total
    cartTotalElement.textContent = formatPrice(cartTotal);
    
    console.log(`Carrito actualizado: ${totalItems} items, total: $${cartTotal}`);
}

/**
 * Renderiza los items del carrito en el modal
 */
function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-gray-500 text-center py-4">Tu carrito está vacío</p>';
        return;
    }
    
    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item bg-gray-50 rounded-lg p-4 flex items-center justify-between">
            <div class="flex-1">
                <h4 class="font-semibold text-gray-800">${item.name}</h4>
                <p class="text-sm text-gray-600">${formatPrice(item.price)} c/u</p>
            </div>
            <div class="flex items-center space-x-3">
                <div class="flex items-center space-x-2">
                    <button onclick="updateQuantity(${index}, -1)" class="w-6 h-6 bg-gray-300 text-gray-700 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                        </svg>
                    </button>
                    <span class="font-semibold text-gray-800 min-w-[20px] text-center">${item.quantity}</span>
                    <button onclick="updateQuantity(${index}, 1)" class="w-6 h-6 bg-accent-pink text-white rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                        </svg>
                    </button>
                </div>
                <div class="text-right">
                    <p class="font-semibold text-accent-pink">${formatPrice(item.price * item.quantity)}</p>
                    <button onclick="removeFromCart(${index})" class="text-red-500 hover:text-red-700 text-sm transition-colors">
                        Eliminar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Actualiza la cantidad de un item en el carrito
 * @param {number} index - Índice del item
 * @param {number} change - Cambio en la cantidad (+1 o -1)
 */
function updateQuantity(index, change) {
    const item = cart[index];
    const newQuantity = item.quantity + change;
    
    if (newQuantity <= 0) {
        removeFromCart(index);
    } else {
        item.quantity = newQuantity;
        updateCartTotal();
        saveCartToStorage();
        updateCartDisplay();
        console.log(`Cantidad actualizada para ${item.name}: ${newQuantity}`);
    }
}

/**
 * Elimina un item del carrito
 * @param {number} index - Índice del item a eliminar
 */
function removeFromCart(index) {
    const removedItem = cart[index];
    cart.splice(index, 1);
    updateCartTotal();
    saveCartToStorage();
    updateCartDisplay();
    console.log(`Item eliminado del carrito: ${removedItem.name}`);
    showNotification(`${removedItem.name} eliminado del carrito`);
}

/**
 * Abre el modal del carrito
 */
function openCartModal() {
    cartModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    console.log('Modal del carrito abierto');
}

/**
 * Cierra el modal del carrito
 */
function closeCartModal() {
    cartModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    console.log('Modal del carrito cerrado');
}

/**
 * Procesa la finalización de la compra
 */
function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío. Añade algunos productos antes de finalizar la compra.');
        return;
    }
    
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const message = `¡Gracias por tu compra!\n\nResumen:\n- Total de items: ${totalItems}\n- Total a pagar: ${formatPrice(cartTotal)}\n\nEn un futuro, aquí se integraría un sistema de pago real.`;
    
    alert(message);
    
    // Limpiar carrito después de la compra
    cart = [];
    updateCartTotal();
    saveCartToStorage();
    updateCartDisplay();
    closeCartModal();
    
    console.log('Compra finalizada, carrito limpiado');
}

/**
 * Formatea el precio en formato colombiano
 * @param {number} price - Precio a formatear
 * @returns {string} Precio formateado
 */
function formatPrice(price) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(price);
}

/**
 * Muestra una notificación temporal
 * @param {string} message - Mensaje a mostrar
 */
function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-accent-pink text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.textContent = message;
    
    // Añadir al DOM
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

/**
 * Guarda el carrito en localStorage
 */
function saveCartToStorage() {
    try {
        localStorage.setItem('pasteleriaCart', JSON.stringify(cart));
        console.log('Carrito guardado en localStorage');
    } catch (error) {
        console.error('Error al guardar el carrito:', error);
    }
}

/**
 * Carga el carrito desde localStorage
 */
function loadCartFromStorage() {
    try {
        const savedCart = localStorage.getItem('pasteleriaCart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
            updateCartTotal();
            updateCartDisplay();
            console.log('Carrito cargado desde localStorage');
        }
    } catch (error) {
        console.error('Error al cargar el carrito:', error);
        cart = [];
    }
}

/**
 * Maneja el envío del formulario de contacto
 * @param {Event} e - Evento del formulario
 */
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const nombre = formData.get('nombre');
    const email = formData.get('email');
    const mensaje = formData.get('mensaje');
    
    // Validación básica
    if (!nombre || !email || !mensaje) {
        alert('Por favor, completa todos los campos del formulario.');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Por favor, ingresa un correo electrónico válido.');
        return;
    }
    
    // Simular envío (en un caso real, aquí se enviaría al servidor)
    const message = `¡Gracias por contactarnos, ${nombre}!\n\nHemos recibido tu mensaje y nos pondremos en contacto contigo pronto en ${email}.\n\nEn un futuro, aquí se integraría un sistema de envío de emails real.`;
    
    alert(message);
    
    // Limpiar formulario
    e.target.reset();
    console.log('Formulario de contacto enviado');
}

/**
 * Valida formato de email
 * @param {string} email - Email a validar
 * @returns {boolean} True si es válido
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Funciones globales para acceso desde HTML
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;

console.log('Script del carrito cargado correctamente'); 