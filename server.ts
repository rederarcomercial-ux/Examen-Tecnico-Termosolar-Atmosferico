import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini SDK with User-Agent header as required
const getGeminiAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY no está configurada. Por favor, asegúrate de que la clave API esté configurada en Secrets.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// API: Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// API: Generate full exam
app.post("/api/generate-exam", async (req, res) => {
  try {
    const { textoFuente, config } = req.body;

    if (!textoFuente || typeof textoFuente !== "string" || textoFuente.trim().length < 30) {
      return res.status(400).json({ error: "El texto fuente ingresado es demasiado corto para generar un examen. Por favor ingresa al menos un párrafo de contenido." });
    }

    const cantidad = Math.min(Math.max(config?.cantidadPreguntas || 5, 1), 25);
    const opcionesPorPregunta = Math.min(Math.max(config?.opcionesPorPregunta || 4, 3), 5);
    const nivelEducativo = config?.nivelEducativo || "Terciario / Universitario";
    const enfoqueBloom = config?.enfoqueBloom || "Equilibrado";
    const estiloPreguntas = config?.estiloPreguntas || "Directas";

    const ai = getGeminiAI();

    const systemInstruction = `Eres un docente universitario experto en Didáctica de la Educación, Evaluación Psicométrica y Psicología Cognitiva. 
Tu tarea es diseñar un examen múltiple opción (Multiple Choice) impecable, riguroso y profesional.

REGLAS PEDAGÓGICAS Y DIDÁCTICAS OBLIGATORIAS:
1. BASADO NETAMENTE EN EL TEXTO: Cada pregunta, la opción correcta, la cita y los distractores DEBEN derivarse EXCLUSIVAMENTE de la información provista en el texto fuente. Está estrictamente PROHIBIDO inventar o asumir datos no presentes en el texto.
2. DISTRACTORES PLAUSIBLES: Las opciones incorrectas no deben ser absurdas; deben representar errores conceptuales o interpretaciones imprecisas plausibles descritas o deducibles del texto.
3. NO USAR OPCIONES CLICHÉ: Prohibido usar "Todas las anteriores", "Ninguna de las anteriores", "A y B son correctas" o similares. Cada opción debe ser un contenido conceptual concreto.
4. EQUILIBRIO DE LONGITUD: Todas las opciones de una misma pregunta deben tener una longitud y gramática similar para no delatar la respuesta por pistas sintácticas.
5. CITA DE VERIFICACIÓN: Debes extraer una cita textual literal directa ("fuenteCita") tomada del texto que demuestre de forma irrefutable la respuesta correcta.
6. JUSTIFICACIÓN Y ANÁLISIS: Explicar pedagógicamente por qué la opción correcta es acertada y por qué cada distractor es incorrecto.

Parámetros de configuración:
- Nivel educativo objetivo: ${nivelEducativo}
- Cantidad de preguntas a generar: ${cantidad}
- Cantidad de opciones por pregunta: ${opcionesPorPregunta}
- Enfoque de Taxonomía de Bloom: ${enfoqueBloom}
- Estilo de formulación: ${estiloPreguntas}`;

    const prompt = `TEXTO DE ESTUDIO BASE:
"""
${textoFuente}
"""

Por favor, analiza minuciosamente el texto anterior y genera exactamente ${cantidad} preguntas de opción múltiple (${opcionesPorPregunta} opciones por pregunta).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tituloSugerido: {
              type: Type.STRING,
              description: "Un título descriptivo y académico para el examen basado en el tema del texto."
            },
            preguntas: {
              type: Type.ARRAY,
              description: `Lista de exactamente ${cantidad} preguntas de opción múltiple.`,
              items: {
                type: Type.OBJECT,
                properties: {
                  pregunta: {
                    type: Type.STRING,
                    description: "Enunciado claro, sin ambigüedades y formal de la pregunta."
                  },
                  opciones: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: `Exactamente ${opcionesPorPregunta} opciones conceptuales claras.`
                  },
                  respuestaCorrecta: {
                    type: Type.INTEGER,
                    description: "Índice (0-based) de la opción correcta en la lista de opciones."
                  },
                  fuenteCita: {
                    type: Type.STRING,
                    description: "Cita o fragmento textual literal extraído del texto que respalda esta respuesta."
                  },
                  justificacion: {
                    type: Type.STRING,
                    description: "Explicación pedagógica clara de por qué esta es la respuesta correcta según el texto."
                  },
                  analisisDistractores: {
                    type: Type.ARRAY,
                    description: "Explicación de por qué cada opción incorrecta es errónea.",
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        opcionIndex: { type: Type.INTEGER, description: "Índice de la opción (0-based)" },
                        explicacion: { type: Type.STRING, description: "Motivo por el cual esta opción es incorrecta o confusa" }
                      },
                      required: ["opcionIndex", "explicacion"]
                    }
                  },
                  nivelBloom: {
                    type: Type.STRING,
                    description: "Nivel de la Taxonomía de Bloom: Recordar, Comprender, Aplicar, Analizar, o Evaluar."
                  },
                  dificultad: {
                    type: Type.STRING,
                    description: "Nivel de dificultad: Fácil, Intermedio, o Avanzado."
                  }
                },
                required: [
                  "pregunta",
                  "opciones",
                  "respuestaCorrecta",
                  "fuenteCita",
                  "justificacion",
                  "analisisDistractores",
                  "nivelBloom",
                  "dificultad"
                ]
              }
            }
          },
          required: ["tituloSugerido", "preguntas"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No se recibió respuesta válida del modelo de IA.");
    }

    const parsedData = JSON.parse(jsonText);

    // Format output to match client models
    const questionsWithIds = (parsedData.preguntas || []).map((q: any, idx: number) => {
      const distractorMap: Record<number, string> = {};
      if (Array.isArray(q.analisisDistractores)) {
        q.analisisDistractores.forEach((d: any) => {
          distractorMap[d.opcionIndex] = d.explicacion;
        });
      }

      return {
        id: `q-${Date.now()}-${idx + 1}`,
        pregunta: q.pregunta,
        opciones: q.opciones || [],
        respuestaCorrecta: typeof q.respuestaCorrecta === "number" ? q.respuestaCorrecta : 0,
        fuenteCita: q.fuenteCita || "",
        justificacion: q.justificacion || "",
        analisisDistractores: distractorMap,
        nivelBloom: ["Recordar", "Comprender", "Aplicar", "Analizar", "Evaluar"].includes(q.nivelBloom) ? q.nivelBloom : "Comprender",
        dificultad: ["Fácil", "Intermedio", "Avanzado"].includes(q.dificultad) ? q.dificultad : "Intermedio",
        puntos: 10
      };
    });

    res.json({
      success: true,
      titulo: parsedData.tituloSugerido || "Examen de Evaluación",
      preguntas: questionsWithIds
    });
  } catch (error: any) {
    console.error("Error en /api/generate-exam:", error);
    res.status(500).json({
      error: error.message || "Ocurrió un error al procesar el texto e invocar la IA."
    });
  }
});

// API: Regenerate a single question with fine-tuning prompt
app.post("/api/regenerate-question", async (req, res) => {
  try {
    const { textoFuente, preguntaActual, indicacionAdicional, config } = req.body;

    if (!textoFuente) {
      return res.status(400).json({ error: "Falta el texto fuente." });
    }

    const ai = getGeminiAI();

    const systemInstruction = `Eres un especialista en Evaluación Educativa y Didáctica.
Debes volver a generar una pregunta de opción múltiple basándote estrictamente en el texto fuente y atendiendo a las indicaciones pedagógicas del docente.
No uses "Todas las anteriores" ni "Ninguna de las anteriores". Ofrece cita textual y análisis de distractores.`;

    const prompt = `TEXTO FUENTE DE ESTUDIO:
"""
${textoFuente}
"""

PREGUNTA ACTUAL A REEMPLAZAR O MEJORAR:
"""
${JSON.stringify(preguntaActual, null, 2)}
"""

INSTRUCCIÓN / SOLICITUD DE MEJORA DEL DOCENTE:
"${indicacionAdicional || "Genera una versión diferente y más desafiante de esta pregunta, manteniendo la rigurosidad con el texto."}"

Por favor genera 1 nueva pregunta reemplazante.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            pregunta: { type: Type.STRING },
            opciones: { type: Type.ARRAY, items: { type: Type.STRING } },
            respuestaCorrecta: { type: Type.INTEGER },
            fuenteCita: { type: Type.STRING },
            justificacion: { type: Type.STRING },
            analisisDistractores: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  opcionIndex: { type: Type.INTEGER },
                  explicacion: { type: Type.STRING }
                },
                required: ["opcionIndex", "explicacion"]
              }
            },
            nivelBloom: { type: Type.STRING },
            dificultad: { type: Type.STRING }
          },
          required: [
            "pregunta",
            "opciones",
            "respuestaCorrecta",
            "fuenteCita",
            "justificacion",
            "analisisDistractores",
            "nivelBloom",
            "dificultad"
          ]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    const distractorMap: Record<number, string> = {};
    if (Array.isArray(parsed.analisisDistractores)) {
      parsed.analisisDistractores.forEach((d: any) => {
        distractorMap[d.opcionIndex] = d.explicacion;
      });
    }

    const newQuestion = {
      id: preguntaActual?.id || `q-${Date.now()}`,
      pregunta: parsed.pregunta,
      opciones: parsed.opciones || [],
      respuestaCorrecta: typeof parsed.respuestaCorrecta === "number" ? parsed.respuestaCorrecta : 0,
      fuenteCita: parsed.fuenteCita || "",
      justificacion: parsed.justificacion || "",
      analisisDistractores: distractorMap,
      nivelBloom: parsed.nivelBloom || "Comprender",
      dificultad: parsed.dificultad || "Intermedio",
      puntos: preguntaActual?.puntos || 10
    };

    res.json({ success: true, pregunta: newQuestion });
  } catch (error: any) {
    console.error("Error en /api/regenerate-question:", error);
    res.status(500).json({ error: error.message || "Error al regenerar la pregunta." });
  }
});

// Setup Vite Dev Middleware or Production Static Server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
