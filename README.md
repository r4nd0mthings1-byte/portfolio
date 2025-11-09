# 🖥️ Portafolio Terminal Interactiva

Portafolio profesional estilo terminal interactiva con sistema de temas, idiomas y animaciones typewriter. Los visitantes pueden navegar usando comandos como en una terminal real.

## ✨ Características

- 🎨 **Interfaz tipo terminal** con tema oscuro minimalista
- ⌨️ **Comandos interactivos** (help, about, skills, projects, open, contact, theme, lang, clear)
- 🌍 **Sistema de idiomas** (Español / English) con cambio dinámico
- 🎨 **Sistema de temas** (dark, light, saturno) con efectos especiales
- ✍️ **Animación typewriter** en todos los outputs (como ChatGPT)
- 🎯 **ASCII Art** del nombre al inicio
- 📱 **Diseño responsive** y compatible con móviles
- 🖼️ **Modal** para mostrar detalles de proyectos
- 📝 **Fácil personalización** mediante archivo de configuración

## 🚀 Instalación

### Opción 1: Local (sin servidor)

1. Clona o descarga este repositorio
2. Abre `index.html` en tu navegador
3. ¡Listo! No necesitas servidor para desarrollo básico

### Opción 2: Con servidor local (recomendado)

Si usas XAMPP, WAMP, o similar:

1. Coloca los archivos en la carpeta `htdocs` (XAMPP) o `www` (WAMP)
2. Accede a `http://localhost/porflio` en tu navegador

### Opción 3: Live Server (VS Code)

1. Instala la extensión "Live Server" en VS Code
2. Haz clic derecho en `index.html` → "Open with Live Server"

## 📝 Personalización

### 1. Editar información personal

Abre `config.js` y modifica la sección correspondiente al idioma:

```javascript
es: {
    about: "Tu biografía en español...",
    // ...
},
en: {
    about: "Your biography in English...",
    // ...
}
```

### 2. Agregar/Editar habilidades

En `config.js`, modifica la sección `skills` dentro de cada idioma:

```javascript
skills: {
    "Frontend": ["HTML", "CSS", "JavaScript", "React"],
    "Backend": ["PHP", "Java", "Node.js"],
    "Bases de datos": ["MySQL", "PostgreSQL"],
    "Herramientas": ["Git", "Linux", "Docker"]
}
```

### 3. Agregar proyectos

En `config.js`, dentro del array `projects` de cada idioma:

```javascript
{
    id: "mi-proyecto-unico",  // ID único (sin espacios, usar guiones)
    name: "Mi Proyecto Genial",
    description: "Descripción detallada de tu proyecto...",
    technologies: "React + Node.js + MongoDB",
    image: "https://ejemplo.com/imagen.jpg",  // URL de la imagen o ruta local
    github: "https://github.com/tu-usuario/repo",  // Opcional
    demo: "https://mi-demo.com"  // Opcional
}
```

**Para ver un proyecto:** Usa el comando `open mi-proyecto-unico` (el ID sin espacios)

### 4. Actualizar información de contacto

En `config.js`, modifica la sección `contact` dentro de cada idioma:

```javascript
contact: {
    email: "tu-email@ejemplo.com",
    linkedin: "https://linkedin.com/in/tu-perfil",
    github: "https://github.com/tu-usuario"
}
```

### 5. Cambiar mensaje de bienvenida

En `config.js`, modifica `welcome` dentro de cada idioma:

```javascript
welcome: "Bienvenido a mi portafolio. Escribe 'help' para ver los comandos."
```

## 🎨 Sistema de Temas

El portafolio incluye tres temas:

- **dark** - Tema oscuro (por defecto)
- **light** - Tema claro
- **saturno** - Tema especial con efectos visuales y ASCII art

**Cambiar tema:**
```
theme dark
theme light
theme saturno
```

El tema se guarda automáticamente en el navegador.

## 🌍 Sistema de Idiomas

El portafolio soporta dos idiomas:

- **es** - Español
- **en** - English

**Cambiar idioma:**
```
lang es
lang en
```

El idioma se guarda automáticamente en el navegador. Todo el contenido cambia dinámicamente:
- Comandos y descripciones
- Información personal (about)
- Habilidades
- Proyectos
- Contacto
- Mensajes del sistema

## 📋 Comandos Disponibles

- `help` - Muestra la lista de comandos disponibles
- `about` - Muestra información personal
- `skills` - Lista habilidades técnicas organizadas por categoría
- `projects` - Muestra todos los proyectos
- `open {project-name}` - Abre los detalles de un proyecto específico
- `contact` - Muestra información de contacto
- `theme {dark|light|saturno}` - Cambia el tema visual
- `lang {es|en}` - Cambia el idioma
- `clear` - Limpia la terminal

## 🎯 Características Técnicas

### Animación Typewriter

Todos los outputs se muestran con animación typewriter (letra por letra), similar a ChatGPT. Esto incluye:
- Mensaje de bienvenida
- Respuestas de comandos (help, about, skills, projects, contact)
- Mensajes de error y éxito

### ASCII Art

- Al iniciar se muestra el ASCII art del nombre "JOSE"
- Al activar el tema "saturno" se muestra un ASCII art especial de Saturno

### Persistencia

- El tema seleccionado se guarda en `localStorage`
- El idioma seleccionado se guarda en `localStorage`
- Se restauran automáticamente al recargar la página

## 🚀 Deploy

### GitHub Pages

1. Crea un repositorio en GitHub
2. Sube todos los archivos del proyecto
3. Ve a **Settings** → **Pages**
4. En **Source**, selecciona la rama `main` (o `master`)
5. Guarda y espera unos minutos
6. Tu sitio estará disponible en `https://tu-usuario.github.io/nombre-repo`

**Nota:** Si tu repositorio se llama `username.github.io`, el sitio estará en la raíz. Si tiene otro nombre, estará en `/nombre-repo`.

### Vercel

1. Instala Vercel CLI: `npm i -g vercel`
2. En la carpeta del proyecto, ejecuta: `vercel`
3. Sigue las instrucciones en pantalla
4. ¡Listo! Tu sitio estará desplegado

**O usando la interfaz web:**

1. Ve a [vercel.com](https://vercel.com)
2. Conecta tu repositorio de GitHub
3. Vercel detectará automáticamente el proyecto
4. Haz clic en **Deploy**

### Netlify

1. Ve a [netlify.com](https://netlify.com)
2. Arrastra y suelta la carpeta del proyecto
3. O conecta tu repositorio de GitHub
4. ¡Listo! Tu sitio estará desplegado

## 🔧 Agregar Nuevos Comandos

Para agregar un nuevo comando:

1. **En `script.js`**, dentro del método `processCommand()`, agrega un nuevo `case`:

```javascript
case 'mi-comando':
    this.miNuevoMetodo(output);
    break;
```

2. **Crea el método** que maneja el comando:

```javascript
miNuevoMetodo(output) {
    output.className = 'output info';
    const text = getText('miTexto'); // O texto directo
    this.typeWriter(text, output);
}
```

3. **Agrega el comando a la lista de ayuda** en el método `showHelp()`:

```javascript
{ cmd: 'mi-comando', desc: getText('commands.miComando') }
```

4. **Agrega la descripción** en `config.js` dentro de `commands` en ambos idiomas:

```javascript
commands: {
    // ...
    miComando: "Descripción del comando"
}
```

## 📁 Estructura del Proyecto

```
porflio/
│
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos y temas visuales
├── script.js           # Lógica de la terminal
├── config.js           # Configuración (idiomas, contenido)
└── README.md           # Este archivo
```

## 🐛 Solución de Problemas

### Las imágenes no se muestran
- Verifica que las rutas de las imágenes sean correctas
- Si usas rutas relativas, asegúrate de que la estructura de carpetas sea correcta
- Para GitHub Pages, usa rutas absolutas desde la raíz: `/assets/images/foto.jpg`

### Los comandos no funcionan
- Abre la consola del navegador (F12) para ver errores
- Verifica que `config.js` esté cargado correctamente
- Asegúrate de que no haya errores de sintaxis en `config.js`

### El diseño se ve mal en móvil
- Verifica que la meta tag viewport esté presente en `index.html`
- Revisa la sección de media queries en `styles.css`

### El tema o idioma no se guarda
- Verifica que el navegador permita `localStorage`
- Abre las herramientas de desarrollador y revisa la consola

## 🎨 Personalización Visual Avanzada

### Cambiar colores de un tema

Abre `styles.css` y modifica las variables CSS del tema correspondiente:

```css
body.theme-dark {
    --bg-color: #0d1117;
    --terminal-bg: #161b22;
    --text-color: #c9d1d9;
    --green: #3fb950;
    /* ... más colores ... */
}
```

### Agregar un nuevo tema

1. Agrega las variables CSS en `styles.css`:

```css
body.theme-mi-tema {
    --bg-color: #color;
    --terminal-bg: #color;
    /* ... más variables ... */
}
```

2. Agrega el tema a la lista de temas válidos en `script.js`:

```javascript
const themes = ['dark', 'light', 'saturno', 'mi-tema'];
```

3. Actualiza la ayuda en `config.js`:

```javascript
commands: {
    theme: "Cambia el tema (dark, light, saturno, mi-tema)"
}
```

## 📄 Licencia

Este proyecto es de código abierto. Siéntete libre de usarlo y modificarlo para tu portafolio.

## 🙏 Créditos

Inspirado en el repositorio [m4tt72/terminal](https://github.com/m4tt72/terminal) de GitHub.

---

**¡Disfruta creando tu portafolio! 🚀**
