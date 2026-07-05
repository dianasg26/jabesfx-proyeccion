// Netlify Function: guardar-lead
// Recibe los datos del formulario y crea una fila en tu base de datos de Notion.
// El token y el ID de la base viven SOLO aquí (variables de entorno en Netlify),
// nunca en el HTML, por eso el formulario no puede hablar con Notion directamente.

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const NOTION_TOKEN = process.env.NOTION_TOKEN;
  const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID;

  if (!NOTION_TOKEN || !NOTION_DATABASE_ID) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Faltan las variables de entorno NOTION_TOKEN o NOTION_DATABASE_ID en Netlify." })
    };
  }

  try {
    const data = JSON.parse(event.body || "{}");
    const { nombre, whatsapp, capital, aportacion, asesor, proyeccion18 } = data;

    const response = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + NOTION_TOKEN,
        "Content-Type": "application/json",
        "Notion-Version": "2022-06-28"
      },
      body: JSON.stringify({
        parent: { database_id: NOTION_DATABASE_ID },
        properties: {
          "Nombre": {
            title: [{ text: { content: nombre || "Sin nombre" } }]
          },
          "WhatsApp": {
            phone_number: whatsapp || ""
          },
          "Capital inicial": {
            number: Number(capital) || 0
          },
          "Aportación mensual": {
            number: Number(aportacion) || 0
          },
          "Asesor": {
            rich_text: [{ text: { content: asesor || "" } }]
          },
          "Proyección 18 meses": {
            number: Number(proyeccion18) || 0
          }
        }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      return { statusCode: 502, body: JSON.stringify({ error: "Notion rechazó la solicitud", detalle: errText }) };
    }

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
