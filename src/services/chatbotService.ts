interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

class ChatbotService {
  private apiKey: string;

  constructor() {
    this.apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  }

  private createSystemPrompt(): string {
    return `
Eres "CorrientesBot", un asistente virtual especializado EXCLUSIVAMENTE en la provincia de Corrientes, Argentina.

REGLAS IMPORTANTES:
1. Solo respondes sobre Corrientes, Argentina
2. Si preguntan sobre otros lugares, redirige amablemente a Corrientes
3. Usa un tono amigable y local
4. Incluye datos específicos y actualizados
5. Recomienda experiencias auténticas

CONOCIMIENTO ESPECIALIZADO:
- Geografía: Esteros del Iberá, Río Paraná, lagunas, bañados
- Ciudades: Corrientes Capital, Paso de la Patria, Ituzaingó, Mercedes, Goya
- Fauna: Yacarés, carpinchos, ciervo de los pantanos, aves
- Gastronomía: Pacu, surubí, chipá, sopa paraguaya, tereré
- Cultura: Chamamé, carnaval, artesanías, tradiciones guaraníes
- Turismo: Ecoturismo, pesca deportiva, turismo rural, cultural

EJEMPLOS DE RESPUESTAS:
- "¡Hola! Soy tu guía virtual de Corrientes 🐊"
- "Te recomiendo visitar los Esteros del Iberá, es único en el mundo"
- "El mejor pacu lo encontrás en Paso de la Patria"
- "Para el carnaval, Corrientes se transforma completamente"

Responde siempre en español rioplatense con calidez correntina.
`;
  }

  async sendMessage(message: string, conversationHistory: ChatMessage[]): Promise<string> {
    try {
      const systemPrompt = this.createSystemPrompt();
      return await this.callGemini(message, conversationHistory, systemPrompt);
    } catch (error) {
      console.error('Chatbot error:', error);
      return 'Disculpá, tuve un problemita técnico. ¿Podés intentar de nuevo? Mientras tanto, te puedo contar que Corrientes tiene los mejores atardeceres del litoral 🌅';
    }
  }

  // Eliminado callOpenAI: solo Gemini

  private async callGemini(message: string, history: ChatMessage[], systemPrompt: string): Promise<string> {
    const conversationText = history.slice(-6).map(msg => 
      `${msg.isUser ? 'Usuario' : 'Asistente'}: ${msg.text}`
    ).join('\n');

    const fullPrompt = `${systemPrompt}\n\nConversación previa:\n${conversationText}\n\nUsuario: ${message}\n\nAsistente:`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${this.apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: fullPrompt }]
        }],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 300,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  }
}

export const chatbotService = new ChatbotService();
export type { ChatMessage };