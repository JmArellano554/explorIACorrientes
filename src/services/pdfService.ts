import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface ItineraryData {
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
  budgetBreakdown: {
    accommodation: string;
    food: string;
    activities: string;
    transport: string;
    total: string;
  };
  specialTips: string[];
  userPreferences: {
    days: string;
    budget: string;
    preferences: string[];
  };
}

class PDFService {
  private createPDFContent(data: ItineraryData): HTMLElement {
    const container = document.createElement("div");
    container.style.cssText = `
      width: 800px;
      padding: 40px;
      font-family: 'Arial', sans-serif;
      background: linear-gradient(135deg, #1e40af 0%, #059669 50%, #3b82f6 100%);
      color: white;
      min-height: 1000px;
    `;

    container.innerHTML = `
      <!-- Header -->
      <div style="text-align: center; margin-bottom: 40px; background: rgba(255,255,255,0.1); padding: 30px; border-radius: 20px;">
        <h1 style="font-size: 48px; margin: 0; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">
          🐊 ExplorIA Corrientes
        </h1>
        <h2 style="font-size: 24px; margin: 10px 0; opacity: 0.9;">
          Tu Itinerario Personalizado para Corrientes
        </h2>
        <p style="font-size: 16px; opacity: 0.8; margin: 0;">
          Generado con Inteligencia Artificial • ${new Date().toLocaleDateString(
            "es-AR"
          )}
        </p>
      </div>

      <!-- Trip Summary -->
      <div style="background: rgba(255,255,255,0.15); padding: 25px; border-radius: 15px; margin-bottom: 30px;">
        <h3 style="font-size: 22px; margin-bottom: 15px; color: #fbbf24;">📋 Resumen del Viaje</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
          <div>
            <p><strong>Duración:</strong> ${data.userPreferences.days} ${
      parseInt(data.userPreferences.days) === 1 ? "día" : "días"
    }</p>
            <p><strong>Presupuesto:</strong> ${data.userPreferences.budget}</p>
          </div>
          <div>
            <p><strong>Preferencias:</strong> ${data.userPreferences.preferences.join(
              ", "
            )}</p>
            <p><strong>Costo Total:</strong> ${data.budgetBreakdown.total}</p>
          </div>
        </div>
      </div>

      <!-- Daily Itinerary -->
      <div style="margin-bottom: 30px;">
        <h3 style="font-size: 22px; margin-bottom: 20px; color: #fbbf24;">🗓️ Itinerario Diario</h3>
        ${data.itinerary
          .map(
            (day) => `
          <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px; margin-bottom: 20px; border-left: 5px solid #fbbf24;">
            <h4 style="font-size: 18px; margin-bottom: 10px;">Día ${
              day.day
            } - ${day.location}</h4>
            <p style="font-style: italic; margin-bottom: 15px; color: #fbbf24;">${
              day.highlights
            }</p>
            
            <div style="margin-bottom: 15px;">
              <strong>🎯 Actividades:</strong>
              <ul style="margin: 5px 0; padding-left: 20px;">
                ${day.activities
                  .map(
                    (activity) => `<li style="margin: 3px 0;">${activity}</li>`
                  )
                  .join("")}
              </ul>
            </div>
            
            <div style="margin-bottom: 15px;">
              <strong>🍽️ Restaurantes:</strong>
              <ul style="margin: 5px 0; padding-left: 20px;">
                ${day.restaurants
                  .map(
                    (restaurant) =>
                      `<li style="margin: 3px 0;">${restaurant}</li>`
                  )
                  .join("")}
              </ul>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 15px;">
              <div>
                <strong>⏰ Horarios:</strong>
                <ul style="margin: 5px 0; padding-left: 20px; font-size: 14px;">
                  ${day.timeSchedule
                    .map((time) => `<li style="margin: 2px 0;">${time}</li>`)
                    .join("")}
                </ul>
              </div>
              <div>
                <strong>💰 Costo Estimado:</strong>
                <p style="margin: 5px 0; font-size: 16px; color: #fbbf24;">${
                  day.estimatedCost
                }</p>
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <!-- Culinary Recommendations -->
      <div style="background: rgba(255,255,255,0.1); padding: 25px; border-radius: 15px; margin-bottom: 30px;">
        <h3 style="font-size: 22px; margin-bottom: 15px; color: #fbbf24;">🍽️ Gastronomía Recomendada</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          ${data.culinaryRecommendations
            .map(
              (dish) => `
            <div style="background: rgba(255,255,255,0.1); padding: 10px; border-radius: 8px;">
              • ${dish}
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Local Events -->
      ${
        data.localEvents.length > 0
          ? `
        <div style="background: rgba(255,255,255,0.1); padding: 25px; border-radius: 15px; margin-bottom: 30px;">
          <h3 style="font-size: 22px; margin-bottom: 15px; color: #fbbf24;">🎉 Eventos Locales</h3>
          <ul style="margin: 0; padding-left: 20px;">
            ${data.localEvents
              .map((event) => `<li style="margin: 8px 0;">${event}</li>`)
              .join("")}
          </ul>
        </div>
      `
          : ""
      }

      <!-- Budget Breakdown -->
      <div style="background: rgba(255,255,255,0.1); padding: 25px; border-radius: 15px; margin-bottom: 30px;">
        <h3 style="font-size: 22px; margin-bottom: 15px; color: #fbbf24;">💰 Desglose de Presupuesto</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div>
            <p><strong>🏨 Alojamiento:</strong> ${
              data.budgetBreakdown.accommodation
            }</p>
            <p><strong>🍽️ Comida:</strong> ${data.budgetBreakdown.food}</p>
          </div>
          <div>
            <p><strong>🎯 Actividades:</strong> ${
              data.budgetBreakdown.activities
            }</p>
            <p><strong>🚗 Transporte:</strong> ${
              data.budgetBreakdown.transport
            }</p>
          </div>
        </div>
        <div style="border-top: 2px solid rgba(255,255,255,0.3); margin-top: 15px; padding-top: 15px;">
          <p style="font-size: 18px; font-weight: bold; color: #fbbf24;">
            <strong>💵 Total Estimado: ${data.budgetBreakdown.total}</strong>
          </p>
        </div>
      </div>

      <!-- Special Tips -->
      <div style="background: rgba(255,255,255,0.1); padding: 25px; border-radius: 15px; margin-bottom: 30px;">
        <h3 style="font-size: 22px; margin-bottom: 15px; color: #fbbf24;">💡 Consejos Especiales</h3>
        <ul style="margin: 0; padding-left: 20px;">
          ${data.specialTips
            .map((tip) => `<li style="margin: 8px 0;">${tip}</li>`)
            .join("")}
        </ul>
      </div>

      <!-- Footer -->
      <div style="text-align: center; margin-top: 40px; padding-top: 30px; border-top: 2px solid rgba(255,255,255,0.3);">
        <p style="font-size: 16px; opacity: 0.8; margin: 0;">
          🐊 Generado por ExplorIA Corrientes - Planificador Inteligente de Turismo
        </p>
        <p style="font-size: 14px; opacity: 0.6; margin: 5px 0;">
          Corrientes, Argentina • www.ExplorIA Corrientes.com.ar
        </p>
        <p style="font-size: 12px; opacity: 0.5; margin: 0;">
          © 2025 ExplorIA Corrientes. Hecho con ❤️ en Corrientes.
        </p>
      </div>
    `;

    return container;
  }

  async generatePDF(data: ItineraryData): Promise<void> {
    try {
      // Create the PDF content
      const pdfContent = this.createPDFContent(data);

      // Temporarily add to DOM for rendering
      pdfContent.style.position = "absolute";
      pdfContent.style.left = "-9999px";
      pdfContent.style.top = "0";
      document.body.appendChild(pdfContent);

      // Convert to canvas
      const canvas = await html2canvas(pdfContent, {
        width: 800,
        height: pdfContent.scrollHeight,
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
      });

      // Remove from DOM
      document.body.removeChild(pdfContent);

      // Create PDF
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // Add first page
      pdf.addImage(
        canvas.toDataURL("image/png"),
        "PNG",
        0,
        position,
        imgWidth,
        imgHeight
      );
      heightLeft -= pageHeight;

      // Add additional pages if needed
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(
          canvas.toDataURL("image/png"),
          "PNG",
          0,
          position,
          imgWidth,
          imgHeight
        );
        heightLeft -= pageHeight;
      }

      // Download the PDF
      const fileName = `ExplorIA Corrientes_Itinerario_${
        data.userPreferences.days
      }dias_${new Date().toISOString().split("T")[0]}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error("Error generating PDF:", error);
      throw new Error("No se pudo generar el PDF. Inténtalo de nuevo.");
    }
  }
}

export const pdfService = new PDFService();
