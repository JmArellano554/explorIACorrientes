import React, { useState } from "react";
import Swal from "sweetalert2";
import { Calendar, DollarSign, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollAnimation } from "./ScrollAnimations";
import { pdfService, ItineraryData } from "../services/pdfService";

interface FormData {
  days: string;
  budget: string;
  preferences: string[];
  travelType: string;
  peopleCount?: number;
  transport: string;
  lodging: string;
  additionalInfo?: string;
}

interface PlannerFormProps {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const preferences = [
  { id: "aventura", label: "Aventura", icon: "🏃‍♂️" },
  { id: "relajacion", label: "Relajación", icon: "🧘‍♀️" },
  { id: "cultura", label: "Cultura", icon: "🏛️" },
  { id: "gastronomia", label: "Gastronomía", icon: "🍽️" },
];

const initialFormData: FormData = {
  days: "",
  budget: "",
  preferences: [],
  travelType: "",
  peopleCount: undefined,
  transport: "",
  lodging: "",
  additionalInfo: "",
};

export const PlannerForm: React.FC<PlannerFormProps> = ({
  isLoading,
  setIsLoading,
}) => {
  const [formData, setFormData] = useState<FormData>(initialFormData);

  const handlePreferenceToggle = (prefId: string) => {
    setFormData((prev) => ({
      ...prev,
      preferences: prev.preferences.includes(prefId)
        ? prev.preferences.filter((p) => p !== prefId)
        : [...prev.preferences, prefId],
    }));
  };

  const isFormValid =
    formData.days &&
    formData.budget &&
    formData.preferences.length > 0 &&
    formData.travelType &&
    formData.transport &&
    formData.lodging &&
    (formData.travelType !== "familia" ||
      (formData.peopleCount && formData.peopleCount >= 2));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsLoading(true);

    try {
      const promptText = `
      Genera un itinerario de viaje detallado para Corrientes, Argentina, y adáptalo a las siguientes preferencias. La respuesta debe ser únicamente el JSON.

      - Duración: ${formData.days} días.
      - Presupuesto: ${formData.budget}.
      - Preferencias de actividades: ${formData.preferences.join(", ")}.
      - Tipo de viaje: ${formData.travelType} ${
        formData.peopleCount ? `con ${formData.peopleCount} personas` : ""
      }.
      - Transporte: ${formData.transport}.
      - Alojamiento: ${formData.lodging}.
      - Información adicional: ${
        formData.additionalInfo || "No hay información adicional."
      }.

      El JSON debe tener la siguiente estructura y todos los campos deben estar completos con datos relevantes para el itinerario:
      {
        "itinerary": [
          {
            "day": 1,
            "location": "Nombre de la ciudad o zona",
            "activities": ["Actividad 1", "Actividad 2", "etc"],
            "restaurants": ["Restaurante 1", "Restaurante 2"],
            "timeSchedule": ["Mañana: Descripción", "Tarde: Descripción"],
            "highlights": "Un resumen breve y atractivo del día.",
            "estimatedCost": "Costo en ARS (ej: $15.000 ARS)"
          },
          ...para cada día
        ],
        "culinaryRecommendations": ["Plato 1", "Plato 2"],
        "localEvents": ["Evento 1"],
        "budgetBreakdown": {
          "accommodation": "Costo estimado en ARS",
          "food": "Costo estimado en ARS",
          "activities": "Costo estimado en ARS",
          "transport": "Costo estimado en ARS",
          "total": "Costo total estimado en ARS"
        },
        "specialTips": ["Consejo 1", "Consejo 2"],
        "userPreferences": {
          "days": "${formData.days}",
          "budget": "${formData.budget}",
          "preferences": ${JSON.stringify(formData.preferences)}
        }
      }
      Asegúrate de que la respuesta sea un JSON válido, sin ningún texto antes o después, y sin bloques de código markdown como \`\`\`json.
    `;

      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: promptText }),
      });

      if (!response.ok) {
        throw new Error("Error en la respuesta de la API de IA.");
      }

      const responseData = await response.json();

      // CORRECCIÓN: Limpiar la respuesta de la IA
      const rawText = responseData.candidates[0].content.parts[0].text;
      const cleanedText = rawText.replace(/```json\s*|```/g, "").trim();

      // Ahora el texto es un JSON válido y puede ser analizado
      const itineraryData: ItineraryData = JSON.parse(cleanedText);

      await pdfService.generatePDF(itineraryData);

      setFormData(initialFormData);
      Swal.fire({
        icon: "success",
        title: "¡PDF Generado!",
        text: "Tu itinerario se ha descargado correctamente. 🎉",
        confirmButtonColor: "#3B82F6",
      });
    } catch (error) {
      console.error("Error en el proceso:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Hubo un problema al generar tu itinerario. Por favor, inténtalo de nuevo.",
        confirmButtonColor: "#EF4444",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 sm:p-8">
      <ScrollAnimation animation="fadeUp">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* ... (El resto del formulario JSX permanece igual) ... */}
          {/* Preferences */}
          <div className="space-y-3 text-center">
            <h3 className="text-xl font-semibold text-gray-800">
              ¿Qué tipo de viaje buscas?
            </h3>
            <p className="text-gray-500">Selecciona una o más opciones</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {preferences.map((pref, index) => (
                <motion.button
                  type="button"
                  key={pref.id}
                  onClick={() => handlePreferenceToggle(pref.id)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-center cursor-pointer ${
                    formData.preferences.includes(pref.id)
                      ? "bg-blue-100 border-blue-500 text-blue-700 ring-2 ring-blue-300"
                      : "bg-white border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="text-3xl mb-2">{pref.icon}</div>
                  <div className="font-medium text-sm">{pref.label}</div>
                </motion.button>
              ))}
            </div>
          </div>
          {/* Main Form Fields in a Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-gray-700 font-medium">
                <Calendar className="text-blue-600" size={20} />
                <span>Días de estadía</span>
              </label>
              <select
                value={formData.days}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, days: e.target.value }))
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:border-blue-300"
                required
              >
                <option value="">Selecciona los días</option>
                {[...Array(14)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} {i + 1 === 1 ? "día" : "días"}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-gray-700 font-medium">
                <DollarSign className="text-green-600" size={20} />
                <span>Presupuesto disponible</span>
              </label>
              <select
                value={formData.budget}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, budget: e.target.value }))
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all hover:border-green-300"
                required
              >
                <option value="">Selecciona tu presupuesto</option>
                <option value="economico">Económico (hasta $500.000)</option>
                <option value="medio">Medio ($500.000 - $1.500.000)</option>
                <option value="premium">Premium ($1.500.000+)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-gray-700 font-medium">¿Cómo viajas?</label>
              <select
                value={formData.travelType}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    travelType: e.target.value,
                    peopleCount: e.target.value === "familia" ? 2 : undefined,
                  }))
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:border-blue-300"
                required
              >
                <option value="">Selecciona una opción</option>
                <option value="solo">Solo/a</option>
                <option value="pareja">En pareja</option>
                <option value="familia">En familia</option>
              </select>
              {formData.travelType === "familia" && (
                <div className="mt-2">
                  <label className="text-sm text-gray-600">
                    Cantidad de integrantes:
                  </label>
                  <input
                    type="number"
                    min={2}
                    max={20}
                    value={formData.peopleCount || ""}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        peopleCount: Number(e.target.value),
                      }))
                    }
                    className="w-full p-2 border border-gray-300 rounded-xl mt-1"
                    required
                  />
                </div>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-gray-700 font-medium">
                ¿En qué viajas?
              </label>
              <select
                value={formData.transport}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    transport: e.target.value,
                  }))
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:border-blue-300"
                required
              >
                <option value="">Selecciona el transporte</option>
                <option value="auto">Auto</option>
                <option value="bus">Colectivo</option>
                <option value="avion">Avión</option>
                <option value="otro">Otro</option>
              </select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-gray-700 font-medium">
                ¿Dónde te hospedas?
              </label>
              <select
                value={formData.lodging}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    lodging: e.target.value,
                  }))
                }
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:border-blue-300"
                required
              >
                <option value="">Selecciona el hospedaje</option>
                <option value="hotel">Hotel</option>
                <option value="hostel">Hostel</option>
                <option value="departamento">Departamento</option>
                <option value="cabaña">Cabaña</option>
                <option value="camping">Camping</option>
                <option value="otro">Otro</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-gray-700 font-medium">
              <Sparkles className="text-purple-600" size={20} />
              <span>Información adicional (opcional)</span>
            </label>
            <textarea
              value={formData.additionalInfo}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  additionalInfo: e.target.value,
                }))
              }
              placeholder="¿Restricciones alimentarias? ¿Viajas con niños? ¿Algo que quieras evitar?"
              className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all hover:border-purple-300 resize-none"
              rows={3}
            />
          </div>
          {/* Submit Button */}
          <ScrollAnimation animation="scale" delay={0.2}>
            <motion.button
              type="submit"
              disabled={!isFormValid || isLoading}
              className={`w-full py-4 px-8 rounded-xl font-bold text-lg transition-all duration-200 transform
${
  isFormValid && !isLoading
    ? "bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white hover:scale-105 shadow-lg"
    : "bg-gray-300 text-gray-500 cursor-not-allowed"
}`}
              whileHover={isFormValid && !isLoading ? { scale: 1.02 } : {}}
              whileTap={isFormValid && !isLoading ? { scale: 0.98 } : {}}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <motion.div
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <span>Generando PDF...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Sparkles size={20} />
                  <span>Generar PDF de Itinerario</span>
                </div>
              )}
            </motion.button>
          </ScrollAnimation>
        </form>
      </ScrollAnimation>
    </div>
  );
};
