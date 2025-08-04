# 📸 Guía para Añadir Imágenes Reales

## 🎯 Solución Actual

He reemplazado las imágenes que no cargaban con **placeholders atractivos** que incluyen:
- Gradientes de colores pastel
- Íconos SVG de pasteles
- Texto descriptivo
- Colores que coinciden con el tema de la pastelería

## 🖼️ Para Añadir Imágenes Reales

### Opción 1: Imágenes Locales (Recomendado)

1. **Coloca tus imágenes** en la carpeta `images/` que ya creé
2. **Nombra las imágenes** de forma descriptiva:
   ```
   images/
   ├── tarta-chocolate.jpg
   ├── cupcakes-vainilla.jpg
   ├── cheesecake-frutos.jpg
   ├── galletas-decoradas.jpg
   ├── tiramisu.jpg
   └── pastel-3-leches.jpg
   ```

3. **Reemplaza los placeholders** en `index.html`:

```html
<!-- En lugar de: -->
<div class="w-full h-48 bg-gradient-to-br from-pink-200 to-orange-200 flex items-center justify-center">
    <!-- contenido del placeholder -->
</div>

<!-- Usa: -->
<img src="images/tarta-chocolate.jpg" alt="Tarta de Chocolate" class="w-full h-48 object-cover">
```

### Opción 2: URLs de Imágenes en Línea

Si tienes URLs de imágenes confiables, puedes usarlas directamente:

```html
<img src="https://tu-servidor.com/imagenes/tarta-chocolate.jpg" alt="Tarta de Chocolate" class="w-full h-48 object-cover">
```

### Opción 3: Servicios de Imágenes Confiables

- **Cloudinary**: `https://res.cloudinary.com/tu-usuario/image/upload/v1/pasteleria/tarta-chocolate.jpg`
- **ImgBB**: `https://i.ibb.co/tu-imagen/tarta-chocolate.jpg`
- **Firebase Storage**: `https://firebasestorage.googleapis.com/...`

## 🎨 Especificaciones Recomendadas

- **Tamaño**: 400x300 píxeles (o proporción 4:3)
- **Formato**: JPG o PNG
- **Peso**: Máximo 200KB por imagen
- **Calidad**: Alta resolución, bien iluminadas
- **Estilo**: Fondo limpio, pasteles bien presentados

## 🔧 Código para Reemplazar

### Producto 1 - Tarta de Chocolate
```html
<img src="images/tarta-chocolate.jpg" alt="Tarta de Chocolate" class="w-full h-48 object-cover">
```

### Producto 2 - Cupcakes de Vainilla
```html
<img src="images/cupcakes-vainilla.jpg" alt="Cupcakes de Vainilla" class="w-full h-48 object-cover">
```

### Producto 3 - Cheesecake de Frutos Rojos
```html
<img src="images/cheesecake-frutos.jpg" alt="Cheesecake de Frutos Rojos" class="w-full h-48 object-cover">
```

### Producto 4 - Galletas Decoradas
```html
<img src="images/galletas-decoradas.jpg" alt="Galletas Decoradas" class="w-full h-48 object-cover">
```

### Producto 5 - Tiramisú
```html
<img src="images/tiramisu.jpg" alt="Tiramisú" class="w-full h-48 object-cover">
```

### Producto 6 - Pastel de 3 Leches
```html
<img src="images/pastel-3-leches.jpg" alt="Pastel de 3 Leches" class="w-full h-48 object-cover">
```

## 🎯 Ventajas de la Solución Actual

✅ **No depende de servicios externos**
✅ **Carga instantáneamente**
✅ **Diseño consistente**
✅ **Colores temáticos**
✅ **Funciona sin internet**
✅ **Fácil de personalizar**

## 📱 Responsive

Los placeholders actuales son completamente responsivos y se adaptan a todos los dispositivos.

---

**¡Tu tienda está lista para usar! Los placeholders se ven profesionales y mantienen la estética de la pastelería.** 🍰✨ 