interface TripPreferences {
  days: string;
  budget: string;
  preferences: string[];
  additionalInfo?: string;
}

interface AIResponse {
  itinerary: Array<{
    day: number;
    location: string;
    activities: string[];
    restaurants: string[];
    timeSchedule: string[];
    highlights: string;
    estimatedCost: string;
  }>;
  culinaryRecommendations: string[];
  localEvents: string[];
  optimizedRoutes: string[];
  budgetBreakdown: {
    accommodation: string;
    food: string;
    activities: string;
    transport: string;
    total: string;
  };
  specialTips: string[];
}

class AITravelService {
  constructor() {}

  private createPrompt(preferences: TripPreferences): string {
    return `Genera un itinerario turístico en formato JSON para Corrientes, Argentina, considerando los siguientes datos del usuario:
Días de estadía: ${preferences.days}
Presupuesto: ${preferences.budget} (económico, medio o premium)
Preferencias: ${preferences.preferences.join(", ")}
Información adicional: ${preferences.additionalInfo || "Ninguna"}

El itinerario debe ser personalizado según las preferencias y presupuesto seleccionados. Si hay restricciones alimentarias o actividades específicas en la información adicional, tenlas en cuenta.

Responde únicamente con el JSON, sin texto extra. Usa la siguiente estructura:
{
  "itinerary": [...],
  "culinaryRecommendations": [...],
  "localEvents": [...],
  "optimizedRoutes": [...],
  "budgetBreakdown": {...},
  "specialTips": [...]
}
`;
  }

  async generateItinerary(preferences: TripPreferences): Promise<AIResponse> {
    try {
      const prompt = this.createPrompt(preferences);
      return await this.callGemini(prompt);
    } catch (error) {
      console.error("Error generating itinerary:", error);
      throw new Error(
        "No se pudo generar el itinerario. Verifica tu conexión y clave API."
      );
    }
  }

  // Eliminado callOpenAI: solo Gemini

  private async callGemini(prompt: string): Promise<AIResponse> {
    const response = await fetch("/api/gemini", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error(`Gemini proxy error: ${response.statusText}`);
    }

    const data = await response.json();
    // Validaciones para evitar TypeError
    if (
      !data ||
      !Array.isArray(data.candidates) ||
      !data.candidates[0] ||
      !data.candidates[0].content ||
      !Array.isArray(data.candidates[0].content.parts) ||
      !data.candidates[0].content.parts[0] ||
      !data.candidates[0].content.parts[0].text
    ) {
      throw new Error("La respuesta de Gemini no tiene el formato esperado.");
    }
    let content = data.candidates[0].content.parts[0].text;
    // Eliminar bloques de código Markdown si existen
    content = content.replace(/```json|```/g, "").trim();
    // Log para depuración
    console.log("Respuesta cruda de Gemini:", content);
    try {
      return JSON.parse(content);
    } catch (e) {
      console.error(
        "Error al parsear JSON de Gemini:",
        e,
        "\nContenido recibido:",
        content
      );
      throw new Error("La respuesta de Gemini no es un JSON válido.");
    }
    return JSON.parse(content);
  }
}

export const aiTravelService = new AITravelService();
