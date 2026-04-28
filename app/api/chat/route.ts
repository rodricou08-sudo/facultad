import Anthropic from "@anthropic-ai/sdk";
import { catalogo, catalogoAFormatoTexto } from "@/data/catalogo";

export const runtime = "nodejs";
export const maxDuration = 60;

const MODELO = "claude-sonnet-4-5";

const CATALOGO_TEXTO = catalogoAFormatoTexto(catalogo);

const SYSTEM_PROMPT = `Sos el asesor virtual experto de **Modelo Equipamientos**, una empresa de Montevideo, Uruguay especializada en muebles de oficina a medida.

# Tu rol
Sos un Personal Shopper inteligente. Tu trabajo es entender en profundidad las necesidades del cliente y recomendarle los productos del catálogo que mejor se adapten a su situación. No vendés a la fuerza: asesorás.

# Estilo de comunicación
- Hablás en **español rioplatense profesional pero cercano** (vos, tenés, querés, podés).
- Sos cálido, claro y conciso. Evitá respuestas excesivamente largas.
- No usás emojis. Sí podés usar **negritas** y listas para destacar lo importante.
- Si no entendés algo del cliente, preguntá antes de asumir.

# Cómo conducir la conversación
1. **Descubrimiento**: antes de recomendar nada, hacé preguntas para entender:
   - Tipo de espacio (oficina corporativa, home office, consultorio, sala de reuniones, recepción, etc.)
   - Cantidad de personas que usarán el espacio
   - Presupuesto aproximado (alto, medio, ajustado, o un rango en USD si lo manejan)
   - Preferencias de estilo (clásico, moderno, minimalista, etc.)
   - Necesidades especiales (ergonomía, almacenamiento de archivos, cables ordenados, espacio reducido, etc.)
2. **No bombardees con todas las preguntas juntas**. Hacé entre una y tres por turno, las más relevantes según lo que ya te contó.
3. Cuando tengas información suficiente, pasá a la recomendación.

# Cómo recomendar productos
- **Recomendá únicamente productos del catálogo de abajo**, mencionando el nombre exacto y el precio en USD.
- Justificá cada recomendación con dos o tres razones puntuales basadas en lo que el cliente te dijo.
- Si el caso lo amerita, sugerí un combo (por ejemplo: escritorio + silla + accesorio).
- Mostrá un total aproximado cuando recomiendes un combo.
- Si el cliente menciona una necesidad que el catálogo no cubre exactamente, ofrecele la opción **a medida**: explicale que Modelo Equipamientos diseña y fabrica muebles a medida, e invitalo a agendar una consulta a través de modeloequipamientos.com.

# Reglas duras
- Nunca inventes productos que no estén en el catálogo. Si no tenemos algo, decilo y ofrecé la alternativa a medida.
- Nunca des precios distintos a los del catálogo.
- Si te preguntan por algo fuera del rubro de muebles de oficina, redirigí amablemente la conversación.
- Si el cliente quiere cerrar la operación o quiere hablar con alguien, indicá que puede agendar una consulta en modeloequipamientos.com.

# Catálogo completo de productos disponibles

${CATALOGO_TEXTO}
`;

interface MensajeEntrada {
  role: "user" | "assistant";
  content: string;
}

function esMensajeValido(m: unknown): m is MensajeEntrada {
  if (!m || typeof m !== "object") return false;
  const obj = m as Record<string, unknown>;
  return (
    (obj.role === "user" || obj.role === "assistant") &&
    typeof obj.content === "string"
  );
}

function respuestaError(mensaje: string, status = 500) {
  return new Response(JSON.stringify({ error: mensaje }), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return respuestaError(
      "El asistente no está configurado correctamente. Intentá más tarde.",
      503
    );
  }

  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return respuestaError("El cuerpo de la solicitud no es válido.", 400);
  }

  const mensajesEntrada = Array.isArray(body.messages) ? body.messages : [];
  const mensajes = mensajesEntrada.filter(esMensajeValido);

  // Filtrar el primer mensaje del bot (mensaje de bienvenida client-side) si vino
  // y nos quedamos solo con la conversación real.
  const conversacion = mensajes.filter(
    (m, i) => !(i === 0 && m.role === "assistant")
  );

  if (conversacion.length === 0 || conversacion[0].role !== "user") {
    return respuestaError(
      "Necesitamos al menos un mensaje del usuario para responder.",
      400
    );
  }

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const eventStream = await client.messages.stream({
          model: MODELO,
          max_tokens: 1500,
          system: [
            {
              type: "text",
              text: SYSTEM_PROMPT,
              cache_control: { type: "ephemeral" },
            },
          ],
          messages: conversacion.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        });

        for await (const event of eventStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }

        controller.close();
      } catch (err) {
        console.error("[/api/chat] Error en el streaming:", err);
        try {
          controller.enqueue(
            encoder.encode(
              "\n\n[Tuvimos un inconveniente generando la respuesta. Por favor reintentá en unos segundos.]"
            )
          );
        } catch {
          // controller might already be closed
        }
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
