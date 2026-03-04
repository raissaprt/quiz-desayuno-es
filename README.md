# Quiz – La Revolución del Desayuno (Español LATAM)

Clon del quiz "A Revolução do Café da Manhã" en español latinoamericano, listo para desplegar en **Vercel**.

## Contenido

- **index.html** – Estructura del quiz (pantallas: inicio, preguntas, resultados, captación de email, gracias).
- **styles.css** – Estilos (misma línea visual que el original: verde, barra de progreso, tarjetas).
- **data.js** – Textos y opciones del quiz en español LATAM.
- **app.js** – Lógica de navegación, progreso y respuestas.

## Desplegar en Vercel

1. Sube el proyecto a un repositorio en GitHub (o usa la carpeta local).
2. Entra en [vercel.com](https://vercel.com), inicia sesión y haz clic en **Add New** → **Project**.
3. Importa el repositorio (o arrastra la carpeta `quiz-desayuno-es` si usas **Vercel CLI**).
4. Vercel detectará que no hay comando de build y desplegará los archivos estáticos.
5. El sitio quedará en una URL tipo: `https://tu-proyecto.vercel.app`.

### Con Vercel CLI

```bash
cd quiz-desayuno-es
npx vercel
```

Sigue las preguntas (link con GitHub o deploy directo). La primera vez puede crear el proyecto; en los siguientes despliegues usa `npx vercel --prod` para producción.

## Estructura del quiz

1. **Inicio**: título + selección de edad (4 opciones).
2. **7 preguntas**: una con opción múltiple (dulces) y botón "Continuar"; el resto de una sola opción.
3. **2 pantallas de resultado**: mensaje sobre el desayuno y comparación Café común vs Café anti-hambre.
4. **Captación**: nombre y email (el envío queda en el front; puedes conectar un backend o servicio después).
5. **Gracias**: confirmación tras enviar el formulario.

## Personalización

- **Textos**: edita `data.js` (título, preguntas, opciones, slides de resultado).
- **Estilos**: colores y tipografía en `styles.css` (variables CSS al inicio).
- **Envío del formulario**: en `app.js`, dentro del `leadForm.addEventListener('submit', ...)`, añade tu API o servicio de email (p. ej. Formspree, Resend, tu backend).

## Idioma

Todo el contenido está en **español latinoamericano** (LATAM).
