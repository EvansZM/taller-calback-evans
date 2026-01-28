

---

# 🧪 Laboratorio: El "Motor de Procesos" Asíncrono

**Tema:** Programación Asíncrona con Callbacks
**Entregable:** Repositorio en GitHub y Link de GitHub Pages

---

## 🎯 Objetivo de la Misión

Desarrollar una aplicación web interactiva que simule un proceso complejo paso a paso (como preparar una poción mágica, lanzar un cohete o hackear un sistema de seguridad) utilizando **exclusivamente Callbacks** para manejar la asincronía y los tiempos de espera.

El objetivo pedagógico es comprender la naturaleza "No Bloqueante" de JavaScript, dominar el paso de funciones como argumentos y gestionar errores sin utilizar Promesas ni Async/Await.

---

## 🛠️ Pre-requisitos

* Editor de Código VS Code recomendado.
* Cuenta de GitHub activa.
* Conocimientos básicos de HTML/CSS (pueden usar Bootstrap).
* Ganas de sufrir un poco con el "Callback Hell" (¡es parte del aprendizaje!).

---

## 📝 Instrucciones Paso a Paso

### 1. Configuración del Proyecto (Git & GitHub)

Antes de escribir una sola línea de código, prepara tu entorno de trabajo profesional:

1. Crea una carpeta local llamada `taller-callbacks-tuNombre`.
2. Inicializa un repositorio Git local (`git init`).
3. Crea un archivo `index.html` básico y un archivo `script.js`.
4. Ve a GitHub, crea un **repositorio público** nuevo.
5. Conecta tu repositorio local con el remoto y haz tu primer push (Initial Commit).

### 2. Diseño de la Interfaz (El "Frontend")

Necesitas una interfaz limpia para controlar tu simulación. No pierdas mucho tiempo en estilos, usa Bootstrap si prefieres rapidez.

**Requerimientos Visuales:**

* **Título:** Un nombre creativo para tu simulador.
* **Botón de Inicio:** Para detonar la secuencia de eventos.
* **Contenedor de Estado:** Un área donde se muestren los mensajes de progreso (logs) de lo que está ocurriendo (ej: una lista `<ul>` o un `div` tipo consola).
* **Indicador de "Cargando":** Un elemento visual (spinner, barra de progreso o un gif) que esté oculto por defecto y solo aparezca cuando el sistema esté "trabajando".

### 3. El Núcleo Lógico (Backend Simulado)

Aquí es donde aplicarás tus conocimientos. Debes crear **mínimo 4 funciones** que representen los pasos de tu proceso.

**Reglas de Oro:**

1. Cada función debe aceptar un argumento `callback`.
2. Cada función debe usar `setTimeout` para simular que la tarea tarda entre 2 y 5 segundos.
3. Al terminar el tiempo, la función debe ejecutar el `callback`.

> **Ejemplo de estructura (pseudo-código):**
> Función `paso1(callback)` -> Espera 3 seg -> Muestra mensaje -> Ejecuta `callback()`.

### 4. Orquestación: El Desafío del "Callback Hell"

Ahora debes conectar todo. Al hacer clic en el botón de "Inicio":

1. Muestra el indicador de "Cargando".
2. Ejecuta la **Función 1**.
3. Cuando termine la 1, ejecuta inmediatamente la **Función 2**.
4. Cuando termine la 2, ejecuta la **Función 3**, y así sucesivamente.
5. Al finalizar la última función:
* Oculta el indicador de "Cargando".
* Muestra un mensaje final de "Misión Cumplida" (puede ser una alerta o un modal).



**Reto:** Debes lograr que los mensajes aparezcan en orden secuencial en tu consola visual.

### 5. Manejo de Errores (El Factor Caos)

En la vida real, las cosas fallan. Vamos a implementar el patrón *Error-First Callback*.

1. Elige uno de tus pasos (ej: el paso 2) y haz que tenga una probabilidad de fallar (ej: `Math.random()`).
2. Modifica tus callbacks para que acepten dos parámetros: `(error, dato)`.
3. Si ocurre un error, detén toda la cadena de ejecución, oculta el spinner y muestra un mensaje de error en rojo en la pantalla.
4. Si no hay error, continúa con el siguiente paso.

### 6. Personalización Creativa (¡Hazlo tuyo!)

El código base es igual para todos, pero la historia no. Elige **UNO** de los siguientes escenarios (o inventa uno propio) y adapta los textos y funciones a esa temática:

* **Opción A: Chef de Pizza Intergaláctica** 🍕
* Pasos: Amasar masa cuántica -> Añadir ingredientes alienígenas -> Hornear en sol artificial -> Entregar con dron.
* Fallo posible: "El horno explotó" o "El dron cobró conciencia propia".


* **Opción B: Desactivación de Bomba de Película** 💣
* Pasos: Cortar cable rojo -> Hackear mainframe -> Ingresar código de seguridad -> Detener temporizador.
* Fallo posible: "Cortaste el cable equivocado" (¡BOOM!).


* **Opción C: Invocación de Hechizo RPG** 🧙‍♂️
* Pasos: Reunir maná -> Dibujar círculo mágico -> Recitar palabras antiguas -> Lanzar bola de fuego.
* Fallo posible: "Te quedaste sin maná" o "Invocaste un pato por error".



### 7. Despliegue (Showtime)

1. Asegúrate de que tu código final esté guardado y probado.
2. Haz un `commit` final con un mensaje descriptivo.
3. Haz `push` a tu repositorio en GitHub.
4. Ve a la pestaña **Settings** > **Pages** de tu repositorio.
5. Activa GitHub Pages desde la rama `main` (o `master`).
6. Copia el link generado.

---

## 🚀 Entrega

Para dar por finalizado el laboratorio, deberás presentar:

1. El **enlace a tu repositorio** de GitHub (para revisar el código).
2. El **enlace a tu GitHub Page** (para probar la aplicación en vivo).

**Indicadores de Logro:**

* El indicador de carga se muestra y oculta correctamente (no se queda pegado).
* Los mensajes aparecen en el orden correcto (1, 2, 3, 4...).
* El manejo de errores detiene la ejecución si algo falla.
* El código utiliza estrictamente Callbacks anidados.

¡Buena suerte, desarrolladores! A dominar el asincronismo.