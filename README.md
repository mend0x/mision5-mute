# MUTE — M5 · Pixel Perfect

**Alumno:** @Mendo · Web Development I · U-tad

Landing page de un dispositivo de escritorio ficticio diseñado
para reducir las interrupciones durante el estudio o el trabajo.

MUTE representa tres estados de disponibilidad: Disponible,
Estudiando y No molestar.

Desarrollado con React, Vite y Tailwind CSS v4 mediante una
filosofía utility-first y mobile-first.

## Instalación y ejecución

Requisitos: Node.js y npm.

```bash
npm ci
npm run dev
```

La dirección habitual es `http://localhost:5173`, aunque el puerto
puede cambiar si está ocupado.

Para comprobar el proyecto:

```bash
npm run lint
npm run build
```

No necesita API, backend ni base de datos.

## Cómo utilizarlo

1. Consultar la presentación del producto.
2. Navegar mediante los enlaces de la cabecera.
3. Consultar los tres estados de disponibilidad.
4. Alternar entre el modo claro y oscuro.
5. Consultar el precio ficticio del dispositivo.

La preferencia del tema se conserva mediante localStorage.

## Estructura y responsabilidades

| Archivo | Responsabilidad | Contenido del temario |
| --- | --- | --- |
| `src/main.jsx` | Montaje de React e importación de estilos y tipografía | React |
| `src/App.jsx` | Composición y gestión del tema | useState, props |
| `src/components/Cabecera.jsx` | Navegación y selector de tema | Flexbox, variantes |
| `src/components/Contenido.jsx` | Producto, estados y precio | Grid, Flexbox, responsive |
| `src/components/Pie.jsx` | Información final | Flexbox |
| `src/index.css` | Sistema de diseño | @theme, @custom-variant, @keyframes |
| `vite.config.js` | Integración de Tailwind | CSS-first |
| `index.html` | Documento HTML y metadatos | HTML semántico |
| `public/favicon.svg` | Identidad visual del navegador | SVG |

Se mantienen tres componentes secundarios para separar las
responsabilidades sin complicar la estructura.

## Tailwind CSS v4 y utility-first

Tailwind se integra mediante el plugin oficial
`@tailwindcss/vite`.

La configuración se realiza directamente en CSS:

```css
@import "tailwindcss";
```

No se utiliza tailwind.config.js ni la configuración de Tailwind v3.

La interfaz se construye combinando utilidades como flex, grid,
p-6, gap-4, rounded-panel y font-bold directamente en JSX.

## Sistema de diseño

Los colores y valores reutilizables se definen mediante @theme.

| Token | Finalidad |
| --- | --- |
| `--color-mute-marca` | Color principal |
| `--color-mute-marca-hover` | Interacción con botones |
| `--color-mute-oscuro` | Texto sobre el color principal |
| `--color-mute-disponible` | Estado disponible |
| `--color-mute-estudiando` | Estado estudiando |
| `--color-mute-dnd` | Estado no molestar |
| `--color-fondo` | Fondo general |
| `--color-superficie` | Fondo de tarjetas y paneles |
| `--color-texto` | Texto principal |
| `--color-secundario` | Texto secundario |
| `--color-borde` | Bordes |
| `--color-escenario` | Fondo de la presentación del dispositivo |
| `--font-display` | Tipografía Space Grotesk |
| `--radius-panel` | Bordes redondeados de 1.5rem |
| `--spacing-seccion` | Espaciado de secciones de 4rem |

También se han definido tokens específicos para la carcasa,
pantalla e indicadores del dispositivo.

Tailwind genera utilidades a partir de estos tokens, como
bg-superficie, text-texto, border-borde y py-seccion.

## Diseño responsive

La aplicación sigue un enfoque mobile-first.

| Resolución | Presentación | Tarjetas |
| --- | --- | --- |
| 360px | Una columna | Una columna |
| 768px | Dos columnas | Dos columnas |
| 1280px | Dos columnas | Tres columnas |

La cabecera utiliza Flexbox y flex-wrap para mantener una
distribución compacta en pantallas pequeñas.

Las tarjetas utilizan:

```text
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
```

En tablet, la última tarjeta ocupa dos columnas mediante
md:last:col-span-2.

En escritorio recupera una única columna mediante
lg:last:col-span-1.

Los breakpoints se gestionan mediante CSS, sin calcular
el ancho de la pantalla con JavaScript.

## Flexbox y Grid

Flexbox se utiliza en la cabecera, navegación, dispositivo,
precio y pie de página.

Grid se utiliza en la presentación y las tarjetas de estados.

La elección depende de si se necesita organizar los elementos
principalmente en un eje o mediante filas y columnas.

## Modo oscuro y tokens semánticos

El modo oscuro se controla mediante un estado booleano de React.

La variante dark se configura mediante:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Cuando se activa la clase dark, se redefinen los tokens
semánticos de fondo, superficie, texto y bordes.

Por ejemplo:

```css
.dark {
    --color-superficie: #202320;
}
```

La utilidad bg-superficie utiliza el valor correspondiente
al tema activo sin duplicar clases en cada componente.

Se mantiene el uso explícito de dark: para adaptar los
indicadores de foco.

La preferencia seleccionada se guarda en localStorage
mediante la clave mute-tema.

Si no existe una preferencia guardada, se consulta
prefers-color-scheme mediante window.matchMedia() al
inicializar la aplicación.

## Bonus — Animación personalizada

La animación de entrada se registra dentro de @theme:

```css
--animate-entrada: entrada 0.8s ease-out;

@keyframes entrada {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
```

Se aplica al dispositivo mediante motion-safe:animate-entrada.

La variante motion-safe respeta las preferencias de reducción
de movimiento del sistema operativo.

## Experiencia de usuario y diseño

La identidad visual utiliza una estética tecnológica
minimalista con colores neutros y verde como color principal.

Se utiliza Space Grotesk para los títulos, el logotipo y
los elementos destacados.

El dispositivo se representa mediante HTML y Tailwind,
incluyendo carcasa, pantalla, indicadores y detalles del modelo.

Los indicadores de disponibilidad se acompañan de textos
para no transmitir información exclusivamente mediante color.

La interfaz incorpora HTML semántico, objetivos táctiles
y estilos de foco visible.

## Uso de IA

**Herramienta:** ChatGPT (OpenAI).

Se ha utilizado ChatGPT como apoyo durante el desarrollo
y revisión de la misión, siguiendo la rúbrica y el documento
de la Unidad 5 de Tailwind CSS.

**Metodología inicial**

Se solicitó una estructura de código con marcadores TODO
para completar de forma guiada los apartados relacionados
con los conceptos principales del temario.

ChatGPT proporcionó la estructura base, las propuestas
concretas de utilidades y las explicaciones correspondientes.

**Correcciones posteriores**

Tras recibir las observaciones del profesor, se solicitó
a ChatGPT una versión revisada de los archivos que incorporase
las correcciones indicadas.

La IA proporcionó directamente el código de las modificaciones.

**Qué se delegó a la IA**

- Propuesta inicial del producto.
- Organización de componentes.
- Estructura base de React y JSX.
- Propuestas de clases de Tailwind y tokens.
- Lógica del modo oscuro.
- Animación personalizada.
- Revisión de errores de espaciado.
- Reorganización de la cabecera móvil.
- Implementación de tokens semánticos.
- Persistencia mediante localStorage.
- Detección de la preferencia del sistema.
- Propuesta de tipografía y mejoras visuales.
- Redacción y actualización del README.

**Prompts reales utilizados**

> «desarrolla una idea MUY sencilla de programar, MUY sencilla de entender y original que cumpla esta rubrica»

> «Explicame el funcionamiento de motion-safe:animate-entrada»

> «Ayudame a organizar el proyecto de manera profesional»

La asistencia incluye generación directa de código,
explicaciones y revisión de la implementación.

## Autopsia

### 1. Configuración CSS-first

Se eligió Tailwind CSS v4 con @import y @theme,
evitando configuraciones correspondientes a versiones anteriores.

### 2. Organización de componentes

Se mantuvieron Cabecera, Contenido y Pie para separar
responsabilidades sin crear archivos innecesarios.

Como contrapartida, Contenido concentra varias secciones.

### 3. Flexbox y Grid

Se utiliza Flexbox en distribuciones principalmente
unidimensionales y Grid en las cuadrículas.

### 4. Sistema de diseño semántico

Inicialmente se duplicaban las utilidades de color para
los dos temas.

Tras la revisión del profesor, se introdujeron tokens
semánticos cuyos valores se redefinen mediante la clase dark.

Esto reduce la repetición y centraliza los colores.

### 5. Persistencia del tema

Se utiliza localStorage para conservar la elección del usuario.

Cuando no existe una elección guardada, se utiliza la
preferencia inicial del sistema operativo.

### 6. Dirección visual

Se ha incorporado Space Grotesk y se ha mejorado el dispositivo
mediante detalles visuales construidos con Tailwind.

La tipografía se instala como una dependencia local mediante
Fontsource.

### 7. Animación y accesibilidad

Se ha registrado una animación mediante @theme y @keyframes.

Se utiliza motion-safe para respetar la preferencia
de reducción de movimiento.

### 8. Historial de Git

El desarrollo inicial se realizó localmente antes de
publicar el proyecto.

El historial incluye commits vacíos que no representan
modificaciones funcionales del código.

## Verificación

Comprobaciones manuales antes de entregar:

1. Ejecutar npm run lint.
2. Ejecutar npm run build.
3. Revisar la interfaz a 360px, 768px y 1280px.
4. Comprobar la distribución de la cabecera móvil.
5. Alternar entre modo claro y oscuro.
6. Recargar la página y comprobar que conserva el tema.
7. Eliminar la clave mute-tema de localStorage y comprobar
   la preferencia del sistema.
8. Revisar el contraste de ambos temas.
9. Navegar utilizando Tab.
10. Comprobar la animación de entrada.
11. Verificar la reducción de movimiento.
12. Comprobar que no quedan archivos de plantilla innecesarios.

No se incluyen pruebas automatizadas propias.

## Limitaciones conocidas

- MUTE es un producto ficticio.
- No se realizan compras reales.
- No existe comunicación con dispositivos físicos.
- Los estados son informativos.
- La preferencia del sistema se consulta al iniciar la página.
- El tema guardado pertenece al navegador utilizado.
- No existen API ni bases de datos.
- La representación del producto es conceptual.

**Proyecto académico desarrollado por Sergio Mendo para
M5 · Pixel Perfect — Web Development I, U-tad.**