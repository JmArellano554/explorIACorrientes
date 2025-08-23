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
    return `
Eres un experto guía turístico especializado EXCLUSIVAMENTE en la provincia de Corrientes, Argentina. 
Tu conocimiento se limita únicamente a Corrientes y no debes mencionar otros destinos fuera de esta provincia.

INFORMACIÓN DEL VIAJE:
- Días de estadía: ${preferences.days}
- Presupuesto: ${preferences.budget}
- Preferencias: ${preferences.preferences.join(', ')}
- Información adicional: ${preferences.additionalInfo || 'Ninguna'}

DESTINOS PRINCIPALES DE CORRIENTES:
- Esteros del Iberá (Colonia Pellegrini, Portal Laguna Iberá, Portal Cambyretá)
- Ciudad de Corrientes (Centro Histórico, Costanera, Barrio San Benito)
- Paso de la Patria (Capital Nacional del Surubí)
- Ituzaingó (Represa de Yacyretá)
- Mercedes (Portal San Nicolás)
- Goya (Puerto, Centro Histórico)
- Esquina (Carnaval, Puerto)
- Santo Tomé (Frontera con Brasil)

GASTRONOMÍA TÍPICA:
- Pacu grillado, Surubí, Dorado
- Chipá cuerito, Chipá so'o
- Sopa paraguaya, Mbaipy
- Asado con achuras
- Tereré y mate cocido
- Dulce de mamón, Dulce de batata

EVENTOS Y FESTIVALES:
- Carnaval de Corrientes (febrero/marzo)
- Festival Nacional del Chamamé (enero)
- Festival del Surubí (octubre)
- Fiesta del Chipá (abril)
- Festival de la Naranja (agosto)

Genera un itinerario detallado en formato JSON con la siguiente estructura:
{
  "itinerary": [
    {
      "day": 1,
      "location": "nombre del lugar principal del día",
      "activities": ["actividad 1", "actividad 2", "actividad 3"],
      "restaurants": ["restaurante recomendado con plato típico"],
      "timeSchedule": ["9:00 - actividad", "12:00 - almuerzo", "15:00 - actividad"],
      "highlights": "lo más destacado del día",
      "estimatedCost": "costo estimado del día"
    }
  ],
  "culinaryRecommendations": ["platos típicos específicos"],
  "localEvents": ["eventos que coincidan con las fechas"],
  "optimizedRoutes": ["sugerencias de rutas optimizadas"],
  "budgetBreakdown": {
    "accommodation": "costo alojamiento",
    "food": "costo comida",
    "activities": "costo actividades", 
    "transport": "costo transporte",
    "total": "costo total estimado"
  },
  "specialTips": ["consejos especiales para Corrientes"]
}

IMPORTANTE: Solo incluye lugares, actividades y referencias de la provincia de Corrientes, Argentina.
`;
  }

  async generateItinerary(preferences: TripPreferences): Promise<AIResponse> {
    try {
      const prompt = this.createPrompt(preferences);
      return await this.callGemini(prompt);
    } catch (error) {
      console.error('Error generating itinerary:', error);
      throw new Error('No se pudo generar el itinerario. Verifica tu conexión y clave API.');
    }
  }

  // Eliminado callOpenAI: solo Gemini

  private async callGemini(prompt: string): Promise<AIResponse> {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt })
    });

    if (!response.ok) {
      throw new Error(`Gemini proxy error: ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.candidates[0].content.parts[0].text;
    return JSON.parse(content);
  }
}

export const aiTravelService = new AITravelService();