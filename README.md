# MUTE — M5 · Pixel Perfect

**Alumno:** @Mendo · Web Development I · U-tad

Landing page de un dispositivo de escritorio ficticio diseñado para
reducir las interrupciones durante el estudio o el trabajo.

MUTE permite comunicar tres estados de disponibilidad: Disponible,
Estudiando y No molestar.

El proyecto está desarrollado con React, Vite y Tailwind CSS v4,
siguiendo una filosofía utility-first y un diseño mobile-first.

La interfaz cuenta con un sistema de diseño personalizado, modo
oscuro manual y una animación de entrada.

## Instalación y ejecución

Requisitos: Node.js y npm.

Desde la carpeta del proyecto:

```bash
npm ci
```

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

Dirección habitual:

- Frontend: `http://localhost:5173`

El puerto de Vite puede cambiar si el predeterminado está ocupado.
Utiliza la dirección que aparezca en la terminal.

Para comprobar la compilación:

```bash
npm run build
```

Para comprobar el código con ESLint:

```bash
npm run lint
```

El proyecto no necesita ningún servidor adicional, API ni base de datos.

## Cómo utilizarlo

1. Acceder a la landing page.
2. Consultar la presentación del dispositivo MUTE.
3. Navegar entre las secciones mediante los enlaces de la cabecera.
4. Consultar los tres estados de disponibilidad.
5. Alternar entre el modo claro y oscuro mediante el botón de la cabecera.
6. Consultar el precio ficticio del producto.

La página se adapta al tamaño de la pantalla sin necesidad de recargarla.

## Estructura y responsabilidades

| Archivo | Responsabilidad | Contenido del temario |
| --- | --- | --- |
| `src/main.jsx` | Montaje de React e importación del CSS | React, importaciones |
| `src/App.jsx` | Composición de la página y gestión del tema | React, useState, dark: |
| `src/components/Cabecera.jsx` | Logotipo, navegación y cambio de tema | Flexbox, responsive, variantes |
| `src/components/Contenido.jsx` | Presentación, dispositivo, tarjetas y precio | Grid, Flexbox, utilidades, responsive |
| `src/components/Pie.jsx` | Información final de la página | Flexbox, responsive |
| `src/index.css` | Configuración y sistema de diseño | @import, @theme, @custom-variant, @keyframes |
| `vite.config.js` | Integración de Tailwind CSS con Vite | Configuración de Tailwind v4 |

Se ha dividido la interfaz en tres componentes principales para
mantener una estructura organizada sin fragmentar excesivamente
una aplicación de tamaño reducido.

## Configuración de Tailwind CSS v4

Se utiliza la configuración CSS-first de Tailwind CSS v4.

Tailwind se integra con Vite mediante el plugin oficial
`@tailwindcss/vite`.

En `index.css` se importa Tailwind mediante:

```css
@import "tailwindcss";
```

No se utiliza `tailwind.config.js` ni las antiguas directivas
`@tailwind base`, `@tailwind components` y `@tailwind utilities`
de Tailwind v3.

La personalización se realiza directamente desde el archivo CSS
mediante `@theme`.

## Filosofía utility-first

La presentación se construye principalmente mediante clases de
utilidad aplicadas directamente a los elementos JSX.

Algunos ejemplos utilizados son:

| Clase | Función |
| --- | --- |
| `flex` | Activa Flexbox |
| `grid` | Activa CSS Grid |
| `p-6` | Aplica padding |
| `mt-8` | Aplica margen superior |
| `gap-4` | Separa elementos |
| `font-bold` | Aplica negrita |
| `text-center` | Centra el texto |
| `shadow-xl` | Aplica una sombra exterior |
| `w-full` | Ocupa todo el ancho disponible |

Se ha evitado crear hojas de estilos tradicionales para cada
componente, utilizando las utilidades de Tailwind como principal
herramienta de maquetación.

## Sistema de diseño con @theme

Se han definido tokens personalizados para mantener una identidad
visual coherente en toda la aplicación.

| Token | Valor | Finalidad |
| --- | --- | --- |
| `--color-mute-marca` | `#a3e635` | Color principal |
| `--color-mute-claro` | `#f5f5f5` | Fondo claro |
| `--color-mute-oscuro` | `#111211` | Fondo oscuro |
| `--color-mute-panel` | `#ffffff` | Paneles en modo claro |
| `--color-mute-panel-oscuro` | `#202320` | Paneles en modo oscuro |
| `--color-mute-borde` | `#d4d4d4` | Bordes en modo claro |
| `--color-mute-borde-oscuro` | `#404540` | Bordes en modo oscuro |
| `--radius-panel` | `1.5rem` | Radio de las esquinas |
| `--spacing-seccion` | `4rem` | Separación de secciones |

Tailwind genera utilidades a partir de estos tokens.

Por ejemplo:

```css
--color-mute-marca: #a3e635;
```

Permite utilizar clases como:

- `bg-mute-marca`
- `text-mute-marca`
- `border-mute-marca`

Esto permite modificar la identidad visual de la página desde
un único archivo sin cambiar individualmente cada componente.

También se mantiene la escala de espaciado predeterminada de
Tailwind, basada en unidades de 0.25rem.

## Diseño responsive

La aplicación sigue un enfoque mobile-first.

Las clases sin prefijo definen el diseño inicial para dispositivos
móviles. Los prefijos `md:` y `lg:` modifican la distribución
a medida que aumenta el ancho de la pantalla.

| Resolución | Presentación | Tarjetas | Cabecera |
| --- | --- | --- | --- |
| 360px | Una columna | Una columna | Vertical |
| 768px | Dos columnas | Dos columnas | Horizontal |
| 1280px | Dos columnas | Tres columnas | Horizontal |

La cuadrícula de estados utiliza:

```jsx
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
```

Esto significa que inicialmente existe una columna, desde
768px existen dos y desde 1024px existen tres.

También se adapta el tamaño de los títulos mediante:

```jsx
text-4xl md:text-5xl lg:text-6xl
```

No se utilizan eventos de JavaScript para calcular el tamaño
de la pantalla ni modificar manualmente la distribución.

## Flexbox y Grid

Se utilizan ambos sistemas de maquetación según las necesidades
de cada sección.

**Flexbox**

Se utiliza en:

- La cabecera.
- Los enlaces de navegación.
- La representación del dispositivo.
- La sección del precio.
- El pie de página.

Flexbox permite distribuir y alinear elementos principalmente
sobre un eje.

Algunas de las utilidades empleadas son `flex`, `flex-col`,
`items-center`, `justify-between` y `gap`.

**Grid**

Se utiliza en:

- La presentación principal del producto.
- La cuadrícula de tarjetas de disponibilidad.

Grid permite organizar los elementos mediante filas y columnas,
adaptando su distribución a diferentes resoluciones.

Se ha evitado recurrir a posicionamientos absolutos para
construir la distribución principal de la página.

## Modo oscuro

El modo oscuro se controla mediante un estado de React:

```jsx
const [oscuro, setOscuro] = useState(false)
```

Al pulsar el botón de la cabecera, se modifica dicho estado
y se añade o elimina la clase `dark` del contenedor principal.

Para permitir este comportamiento manual se configura la
variante `dark` en `index.css`:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Los componentes utilizan pares de utilidades para adaptar
sus colores:

```jsx
bg-mute-claro dark:bg-mute-oscuro
```

```jsx
text-mute-oscuro dark:text-mute-claro
```

El diseño mantiene el color verde principal de MUTE en ambos
temas, modificando principalmente los fondos, textos y bordes.

No se necesita mantener dos versiones independientes de la página.

## Estados y variantes

Se utilizan variantes de Tailwind para aplicar estilos bajo
diferentes condiciones.

| Variante | Finalidad |
| --- | --- |
| `hover:` | Modificar la apariencia al pasar el ratón |
| `focus-visible:` | Mostrar un indicador de foco visible |
| `dark:` | Aplicar estilos en modo oscuro |
| `md:` | Aplicar estilos desde 768px |
| `lg:` | Aplicar estilos desde 1024px |
| `motion-safe:` | Respetar la preferencia de reducción de movimiento |

Estas variantes permiten controlar la presentación sin añadir
lógica de JavaScript innecesaria.

## Bonus — Animación de entrada personalizada

Se ha incorporado una animación de entrada para la representación
visual del dispositivo.

La animación se registra como una utilidad personalizada dentro
de `@theme`:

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

La animación comienza con el dispositivo invisible y desplazado
20 píxeles hacia abajo.

Durante 0.8 segundos recupera su posición original y aumenta
progresivamente su opacidad.

Se aplica mediante:

```jsx
motion-safe:animate-entrada
```

La variante `motion-safe:` permite evitar la animación cuando
el usuario ha activado la reducción de movimiento en su sistema.

No se utilizan librerías externas de animación.

## Experiencia de usuario y diseño

Se ha elegido una estética minimalista inspirada en los productos
tecnológicos de escritorio.

La identidad visual utiliza fondos neutros, esquinas redondeadas,
sombras y un verde intenso como color principal.

El dispositivo se representa mediante elementos HTML y utilidades
de Tailwind, sin necesidad de utilizar imágenes externas.

Los tres estados de disponibilidad se representan mediante
indicadores de color acompañados de títulos y descripciones.

De esta manera, la información no depende exclusivamente del color.

También se utilizan elementos HTML semánticos como `header`,
`nav`, `main`, `section`, `article` y `footer`.

Se han incorporado indicadores de foco visible en los controles
principales y se ha tenido en cuenta la preferencia de reducción
de movimiento.

## Uso de IA

**Herramienta:** ChatGPT (OpenAI).

Se ha utilizado ChatGPT como apoyo durante el desarrollo de
la misión, tomando como referencia la rúbrica y el documento
de la Unidad 5 — Tailwind CSS.

**Metodología de desarrollo**

Se solicitó una estructura inicial de código que dejase
incompletas las partes directamente relacionadas con los
conceptos principales de la misión.

Estas partes se identificaron mediante marcadores `TODO`.

Posteriormente, se completaron de forma guiada, escribiendo
las utilidades de Tailwind y revisando su funcionamiento y
su equivalencia con CSS tradicional.

La IA proporcionó las propuestas concretas de clases, tokens
y animaciones, además de explicaciones sobre su funcionamiento.

Durante el desarrollo se realizaron comprobaciones visuales
en el navegador y se corrigieron problemas de maquetación,
como la falta de separación entre las tarjetas y la sección
del precio.

**Qué se delegó a la IA**

ChatGPT proporcionó explicaciones y propuestas de código para:

- Proponer el concepto inicial del producto MUTE.
- Definir la organización de los componentes.
- Proporcionar la estructura base de React y JSX.
- Implementar la lógica de cambio de tema.
- Proponer los tokens personalizados de `@theme`.
- Proponer las clases de Flexbox y Grid.
- Orientar la implementación del diseño responsive.
- Configurar las variantes de modo oscuro.
- Proponer la animación personalizada.
- Identificar y corregir problemas de maquetación.
- Redactar y organizar el presente README.

La asistencia no se limitó a explicaciones teóricas. La IA
proporcionó código base y fragmentos concretos de implementación,
que se incorporaron al proyecto durante el proceso de aprendizaje.

**Prompts reales utilizados**

> «desarrolla una idea MUY sencilla de programar, MUY sencilla de entender y original que cumpla la rubrica de la mision rubrica»

> «a menor numero de componentes mejor»

> «ayudame a establecer un orden profesional»

Se mantuvo como criterio utilizar los conceptos explicados en
el temario de la asignatura y evitar funcionalidades y
dependencias innecesarias.

## Autopsia

### 1. Utilizar Tailwind CSS v4 con configuración CSS-first

Se eligió la configuración mediante `@import` y `@theme`
en lugar de utilizar el sistema de configuración de Tailwind v3.

Esto permite centralizar los tokens de diseño directamente
en el CSS y generar utilidades personalizadas.

La principal desventaja es que algunos tutoriales de versiones
anteriores no son directamente compatibles con este proyecto.

### 2. Mantener una estructura reducida de componentes

Se decidió dividir la página en Cabecera, Contenido y Pie,
organizados desde App.

Se descartó crear un componente independiente para cada
pequeña sección de la página.

Esto reduce la cantidad de archivos y facilita comprender
la estructura general del proyecto.

Como contrapartida, Contenido.jsx concentra varias secciones
de la landing page.

### 3. Utilizar Flexbox y Grid según su finalidad

Se eligió Flexbox para distribuir elementos principalmente
sobre un eje y Grid para las secciones que necesitan
organizarse mediante filas y columnas.

Esto facilita adaptar la interfaz a diferentes resoluciones
sin recurrir a posicionamientos manuales.

### 4. Diseñar primero para dispositivos móviles

Se decidió establecer la distribución móvil mediante
utilidades sin prefijo.

Posteriormente se añadieron los breakpoints `md:` y `lg:`
para adaptar la página a pantallas de mayor tamaño.

De esta forma se mantiene una única estructura JSX para
todos los dispositivos.

### 5. Controlar el modo oscuro mediante un estado

Se eligió utilizar `useState` para controlar la clase `dark`
del contenedor principal.

Se descartó utilizar librerías externas o sistemas de
gestión de estado más complejos.

La principal limitación es que el tema seleccionado no
se conserva al recargar la página.

### 6. Representar el dispositivo sin imágenes externas

Se decidió construir visualmente el dispositivo mediante
elementos HTML y utilidades de Tailwind.

Esto permite demostrar los conceptos de espaciado, tamaño,
color, bordes y sombras estudiados en la unidad.

La representación es conceptual y no corresponde a una
fotografía de un producto real.

### 7. Incorporar una animación personalizada

Se eligió registrar una animación mediante `@theme`
y `@keyframes`, en lugar de utilizar una librería externa.

Se añadió `motion-safe:` para respetar las preferencias
de accesibilidad del usuario.

## Verificación

**Comprobaciones realizadas durante el desarrollo:**

- Arranque de la aplicación en el navegador.
- Representación visual de las tarjetas de disponibilidad.
- Visualización de la interfaz en modo oscuro.
- Revisión de la separación entre las secciones.

**Comprobaciones manuales recomendadas antes de entregar:**

1. Ejecutar `npm ci`.
2. Ejecutar `npm run dev`.
3. Comprobar la página a 360px.
4. Comprobar la página a 768px.
5. Comprobar la página a 1280px.
6. Alternar entre modo claro y oscuro.
7. Comprobar el contraste de textos en ambos temas.
8. Navegar mediante los enlaces de la cabecera.
9. Recorrer los elementos interactivos mediante Tab.
10. Recargar la página y comprobar la animación de entrada.
11. Activar la reducción de movimiento y comprobar la animación.
12. Ejecutar `npm run lint`.
13. Ejecutar `npm run build`.

No se incluyen pruebas automatizadas propias en esta versión.

## Limitaciones conocidas

- MUTE es un producto ficticio.
- La página no permite realizar compras reales.
- No existe comunicación con ningún dispositivo físico.
- Los estados de disponibilidad son informativos.
- El tema seleccionado no se conserva al recargar la página.
- No se utilizan bases de datos ni servicios externos.
- La representación del dispositivo es una maqueta visual.

**Proyecto académico desarrollado por Sergio Mendo para
M5 · Pixel Perfect — Web Development I, U-tad.**