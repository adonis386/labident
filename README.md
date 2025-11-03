# Labident - Clínica Dental

Sitio web moderno y elegante para Clínica Labident, especializada en tratamientos dentales de vanguardia en Providencia, Santiago.

## 🎯 Características

- **Diseño Moderno y Elegante**: Interface limpia que transmite confianza y profesionalismo
- **Totalmente Responsive**: Optimizado para dispositivos móviles, tablets y desktop
- **Bilingüe**: Español e Inglés con cambio de idioma en tiempo real
- **SEO Optimizado**: Meta tags y estructura semántica para mejor indexación
- **Formulario de Contacto**: Sistema de captura de leads funcional
- **Secciones Completas**:
  - Hero con llamados a la acción
  - Sobre Nosotros con estadísticas
  - Servicios detallados
  - Casos de Éxito/Portafolio
  - Testimonios de pacientes
  - Blog/Artículos
  - FAQ interactivo
  - Formulario de contacto

## 🎨 Paleta de Colores

- **Morado Primario**: #512DA8 - Color corporativo principal
- **Morado Secundario**: #673AB7 - Gradientes y acentos
- **Amarillo Mostaza**: #FDD835 - Llamados a la acción y destacados
- **Amarillo Alternativo**: #FFB300 - Hovers y estados activos
- **Texto Oscuro**: #333333 - Contenido principal
- **Gris Claro**: #666666 - Texto secundario
- **Blanco**: #FFFFFF - Fondos y contrastes

## 🚀 Instalación y Uso

### Opción 1: Abrir directamente
Simplemente abre `index.html` en tu navegador web favorito.

### Opción 2: Con servidor local

**Python 3:**
```bash
python -m http.server 8000
```

**Node.js (http-server):**
```bash
npx http-server
```

Luego visita `http://localhost:8000` en tu navegador.

## 📁 Estructura del Proyecto

```
labident/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos y diseño responsive
├── script.js           # Funcionalidad JavaScript
└── README.md           # Documentación
```

## ✨ Funcionalidades JavaScript

- **Menú móvil**: Toggle hamburguesa funcional
- **FAQ Acordeón**: Preguntas expandibles
- **Cambio de idioma**: Switch entre ES/EN en tiempo real
- **Formulario**: Validación y envío
- **Smooth Scroll**: Navegación suave entre secciones
- **Animaciones**: Efectos de entrada al scrollear

## 📝 Customización

### Agregar Contenido de Blog
Edita las secciones en `index.html` bajo la clase `.blog-card`.

### Modificar Servicios
Actualiza el grid de servicios en la sección `#servicios`.

### Cambiar Colores
Modifica las variables CSS en `:root` dentro de `styles.css`:

```css
:root {
    --primary-purple: #512DA8;
    --accent-yellow: #FDD835;
    /* ... más variables */
}
```

### Actualizar Traducciones
Edita el objeto `translations` en `script.js` para agregar o modificar textos bilingües.

## 🌐 Integración con Backend

El formulario actualmente está configurado para uso local. Para producción, conecta el formulario a tu backend:

```javascript
// En script.js, reemplaza el console.log con:
fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
})
```

## 📊 Objetivos de Conversión

El sitio está diseñado para generar leads a través de:
1. Múltiples llamados a la acción (CTAs) prominentes
2. Formulario de contacto en sección destacada
3. Testimonios y casos de éxito para generar confianza
4. Información de contacto siempre visible
5. FAQ para resolver objeciones comunes

## 🔧 Próximas Mejoras Recomendadas

- [ ] Integración con calendario para reservas online
- [ ] Chat en vivo
- [ ] Galería de imágenes reales de casos
- [ ] Blog dinámico con CMS
- [ ] Google Maps integrado
- [ ] WhatsApp integration
- [ ] Analytics (Google Analytics)
- [ ] Pixel de Facebook para remarketing

## 📧 Información de Contacto

- **Clínica**: Labident
- **Dirección**: Padre Mariano 391, Providencia
- **Teléfono**: +56 9 4109 4659
- **Email**: clinicadental@gmail.com
- **Redes**: @clínica_labident

## 📄 Licencia

© 2024 Labident. Todos los derechos reservados.

---

**Desarrollado con ❤️ para Labident**

