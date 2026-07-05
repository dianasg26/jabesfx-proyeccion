# Instrucciones de instalación

## 1. Crear la base de datos en Notion

Crea una base de datos (tabla) con estas columnas exactas:

| Nombre de columna        | Tipo         |
|---------------------------|--------------|
| Nombre                    | Título       |
| WhatsApp                  | Teléfono     |
| Capital inicial           | Número       |
| Aportación mensual        | Número       |
| Asesor                    | Texto        |
| Proyección 18 meses       | Número       |

## 2. Crear la integración de Notion (una sola vez)

1. Ve a https://www.notion.so/my-integrations → "New integration".
2. Ponle un nombre (ej. "Jabes FX Leads") y selecciona el workspace correcto.
3. Copia el **Internal Integration Secret** — este es tu `NOTION_TOKEN`.
4. Ve a la base de datos que creaste en el paso 1 → botón "···" arriba a la derecha → "Add connections" → selecciona la integración que acabas de crear.

## 3. Obtener el Database ID

Abre la base de datos en el navegador. La URL se ve así:

```
https://www.notion.so/tuworkspace/NOMBRE-BASE-1a2b3c4d5e6f7g8h9i0j...?v=...
```

El `NOTION_DATABASE_ID` es la parte larga de 32 caracteres antes del `?v=`.

## 4. Subir el sitio a Netlify

1. Entra a https://app.netlify.com → "Add new site" → "Deploy manually".
2. Arrastra esta carpeta completa (con `index.html`, `netlify.toml` y la carpeta `netlify/`).
3. Netlify te da una URL como `tusitio.netlify.app` (puedes conectar un dominio propio después).

## 5. Agregar las variables de entorno en Netlify

En tu sitio dentro de Netlify: **Site configuration → Environment variables → Add a variable**

- `NOTION_TOKEN` → el Internal Integration Secret del paso 2.
- `NOTION_DATABASE_ID` → el ID del paso 3.

Después de agregarlas, haz un "Trigger deploy" para que se apliquen.

## 6. Probar el formulario

Abre tu sitio, llena el formulario, acepta el aviso de privacidad y confirma que aparece una fila nueva en tu base de Notion.

---

## Cómo duplicar el sitio para cada asesor

Todos los asesores comparten la **misma base de Notion** y el **mismo token** — así puedes ver todos los leads en un solo lugar y filtrar por columna "Asesor" con vistas de Notion.

Lo único que cambia por asesor es el bloque de configuración al inicio de `index.html`:

```html
window.ASESOR_CONFIG = {
  asesorId: "nombre-del-asesor",
  asesorNombre: "Nombre del Asesor",
  whatsappAsesor: "5215555555555",
  whatsappMensaje: "..."
};
```

Pasos para duplicar:

1. Copia la carpeta completa del proyecto.
2. Cambia solo esos 4 valores en `index.html` (nombre, WhatsApp, mensaje del asesor).
3. Sube esa copia como un **nuevo sitio en Netlify** (repite el paso 4).
4. Agrega las mismas dos variables de entorno (`NOTION_TOKEN` y `NOTION_DATABASE_ID`) — son iguales para todos.

Cada asesor tendrá su propia URL, pero todos los leads caerán en la misma base de Notion, identificados por su columna "Asesor".

## Ajustar las tasas de rendimiento

En el mismo bloque de configuración de `index.html` está `window.TASAS_CONFIG`, con las tasas mensuales usadas en la proyección (sin invertir, banco, Jabes FX). Puedes ajustarlas ahí sin tocar el resto del código.
