# 🍰 Pastelería Dulce Sabor - Tienda Web

Una tienda web profesional para pastelería desarrollada con HTML, Tailwind CSS y JavaScript vanilla. Incluye un carrito de compras funcional, diseño responsivo y una experiencia de usuario moderna.

## ✨ Características

- **Diseño Moderno y Responsivo**: Adaptable a todos los dispositivos
- **Carrito de Compras Funcional**: Añadir, eliminar y modificar productos
- **Persistencia de Datos**: El carrito se guarda en localStorage
- **Navegación Suave**: Scroll suave entre secciones
- **Formulario de Contacto**: Con validación de campos
- **Notificaciones Interactivas**: Feedback visual para el usuario
- **Precios en Pesos Colombianos**: Formato de moneda local

## 🚀 Instalación y Uso

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional, pero recomendado)

### Pasos de Instalación

1. **Clonar o descargar el proyecto**
   ```bash
   git clone [URL-del-repositorio]
   cd Pasteleria
   ```

2. **Abrir el proyecto**
   - Opción 1: Abrir `index.html` directamente en el navegador
   - Opción 2: Usar un servidor local (recomendado)

3. **Servidor Local (Recomendado)**
   ```bash
   # Con Python 3
   python -m http.server 8000
   
   # Con Node.js (si tienes http-server instalado)
   npx http-server
   
   # Con PHP
   php -S localhost:8000
   ```

4. **Acceder a la aplicación**
   - Abrir el navegador
   - Ir a `http://localhost:8000`

## 📁 Estructura del Proyecto

```
Pasteleria/
├── index.html          # Página principal
├── script.js           # Lógica del carrito y funcionalidades
└── README.md           # Este archivo
```

## 🎨 Personalización

### Cambiar Colores

Los colores están definidos en la configuración de Tailwind en `index.html`:

```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'pastel-pink': '#FFE5E5',    // Rosa claro
                'pastel-cream': '#FFF8E1',   // Crema
                'pastel-brown': '#D7CCC8',   // Marrón suave
                'accent-pink': '#FF69B4',    // Rosa acento
                'accent-brown': '#8D6E63',   // Marrón acento
            }
        }
    }
}
```

### Cambiar Imágenes

1. **Imágenes de Productos**: Reemplazar las URLs de placeholder en las tarjetas de productos
2. **Imagen del Hero**: Modificar la URL en la clase `.hero-bg`
3. **Imagen "Sobre Nosotros"**: Cambiar la URL en la sección correspondiente

### Añadir Nuevos Productos

1. Copiar la estructura de una tarjeta de producto existente
2. Modificar:
   - `src` de la imagen
   - `alt` de la imagen
   - Nombre del producto
   - Descripción
   - Precio (en `data-price`)
   - Nombre en `data-name`

Ejemplo:
```html
<div class="product-card bg-white rounded-lg shadow-lg overflow-hidden">
    <img src="tu-imagen.jpg" alt="Nuevo Producto" class="w-full h-48 object-cover">
    <div class="p-6">
        <h3 class="text-xl font-semibold text-accent-brown mb-2">Nuevo Producto</h3>
        <p class="text-gray-600 mb-4">Descripción del producto</p>
        <div class="flex items-center justify-between">
            <span class="text-2xl font-bold text-accent-pink">$25.000</span>
            <button class="add-to-cart btn-primary text-white px-4 py-2 rounded-lg text-sm font-medium" 
                    data-name="Nuevo Producto" 
                    data-price="25000">
                Añadir al Carrito
            </button>
        </div>
    </div>
</div>
```

### Modificar Información de Contacto

Editar la sección de contacto en `index.html`:
- Teléfono
- Email
- Dirección
- Horarios de atención

### Cambiar Textos y Contenido

1. **Título de la página**: Modificar el `<title>` en el `<head>`
2. **Logo**: Cambiar el texto "Pastelería Dulce Sabor"
3. **Descripción "Sobre Nosotros"**: Editar los párrafos en la sección correspondiente
4. **Footer**: Modificar información de copyright y enlaces

## 🔧 Funcionalidades del Carrito

### Características Implementadas

- ✅ Añadir productos al carrito
- ✅ Incrementar cantidad de productos existentes
- ✅ Eliminar productos individuales
- ✅ Modificar cantidades con botones +/-
- ✅ Cálculo automático del total
- ✅ Persistencia en localStorage
- ✅ Contador dinámico en el ícono del carrito
- ✅ Modal responsivo
- ✅ Notificaciones de acciones
- ✅ Finalización de compra (simulada)

### Estructura de Datos del Carrito

```javascript
cart = [
    {
        name: "Nombre del Producto",
        price: 25000,  // Precio en pesos colombianos
        quantity: 2    // Cantidad seleccionada
    }
]
```

## 🌐 Integración con Backend

### Para Conectar con un Backend Real

1. **API de Productos**
   ```javascript
   // En script.js, reemplazar productos estáticos
   async function loadProducts() {
       const response = await fetch('/api/products');
       const products = await response.json();
       renderProducts(products);
   }
   ```

2. **API de Carrito**
   ```javascript
   // Guardar carrito en servidor
   async function saveCartToServer() {
       await fetch('/api/cart', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(cart)
       });
   }
   ```

3. **Sistema de Pagos**
   ```javascript
   // Integrar con pasarela de pagos
   async function processPayment() {
       // Integración con Stripe, PayPal, etc.
   }
   ```

4. **Formulario de Contacto**
   ```javascript
   // Enviar email real
   async function sendContactForm(formData) {
       await fetch('/api/contact', {
           method: 'POST',
           body: formData
       });
   }
   ```

## 📱 Responsividad

El sitio está optimizado para:
- **Móviles**: 1 columna de productos
- **Tablets**: 2 columnas de productos
- **Desktop**: 3 columnas de productos

### Breakpoints de Tailwind Utilizados

- `sm:` 640px y superior
- `md:` 768px y superior
- `lg:` 1024px y superior
- `xl:` 1280px y superior

## 🎯 Mejoras Futuras

### Funcionalidades Sugeridas

1. **Sistema de Usuarios**
   - Registro e inicio de sesión
   - Historial de pedidos
   - Direcciones guardadas

2. **Catálogo Avanzado**
   - Filtros por categoría
   - Búsqueda de productos
   - Ordenamiento por precio/popularidad

3. **Sistema de Reseñas**
   - Calificaciones de productos
   - Comentarios de clientes
   - Fotos de clientes

4. **Notificaciones Push**
   - Ofertas especiales
   - Estado de pedidos
   - Recordatorios

5. **Integración con Redes Sociales**
   - Compartir productos
   - Login con redes sociales
   - Feed de Instagram

## 🐛 Solución de Problemas

### Problemas Comunes

1. **El carrito no se guarda**
   - Verificar que localStorage esté habilitado
   - Revisar la consola del navegador para errores

2. **Imágenes no se cargan**
   - Verificar URLs de las imágenes
   - Asegurar conexión a internet para placeholders

3. **Estilos no se aplican**
   - Verificar conexión a internet (Tailwind CDN)
   - Limpiar caché del navegador

4. **Modal no funciona**
   - Verificar que script.js esté cargado correctamente
   - Revisar IDs de elementos en el HTML

### Debugging

Abrir las herramientas de desarrollador (F12) y revisar:
- **Console**: Para errores de JavaScript
- **Network**: Para problemas de carga de recursos
- **Application**: Para verificar localStorage

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Puedes usarlo libremente para proyectos personales y comerciales.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Si tienes preguntas o necesitas ayuda:

- Revisa la sección de solución de problemas
- Abre un issue en el repositorio
- Contacta al desarrollador

---

**¡Disfruta creando tu tienda de pastelería! 🍰✨** 