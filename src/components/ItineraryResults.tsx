import React from "react";
import {
  MapPin,
  Clock,
  Utensils,
  Calendar,
  Star,
  Download,
  DollarSign,
} from "lucide-react";
import { motion } from "framer-motion";
import { ScrollAnimation, StaggerAnimation } from "./ScrollAnimations";
import { pdfService } from "../services/pdfService";

interface ItineraryResultsProps {
  days: string;
  budget: string;
  preferences: string[];
  aiResponse?: any;
}

const generateItinerary = (
  days: string,
  budget: string,
  preferences: string[]
) => {
  const locations = [
    "Esteros del Iberá",
    "Centro Histórico de Corrientes",
    "Paso de la Patria",
    "Ituzaingó",
    "Colonia Pellegrini",
    "Plaza 25 de Mayo",
    "Costanera de Corrientes",
  ];

  const activities = {
    aventura: [
      "Safari fotográfico",
      "Navegación en kayak",
      "Pesca deportiva",
      "Senderismo",
    ],
    relajacion: [
      "Spa termal",
      "Contemplación de fauna",
      "Paseos en lancha",
      "Atardeceres",
    ],
    cultura: [
      "Museos locales",
      "Arquitectura colonial",
      "Talleres de artesanías",
      "Centros culturales",
    ],
    gastronomia: [
      "Degustación de pacu",
      "Chipá cuerito",
      "Sopa paraguaya",
      "Asado tradicional",
    ],
  };

  const events = [
    "Festival de Chamamé",
    "Carnaval de Corrientes",
    "Festival del Surubí",
    "Fiesta del Chipá",
  ];

  const daysNum = parseInt(days);
  const itinerary = [];

  for (let i = 1; i <= daysNum; i++) {
    const dayActivities = preferences.flatMap((pref) => activities[pref] || []);
    const selectedActivities = dayActivities.slice(0, 3);
    const location = locations[Math.floor(Math.random() * locations.length)];

    itinerary.push({
      day: i,
      location,
      activities: selectedActivities,
      highlight:
        i === 1
          ? "Llegada y orientación"
          : i === daysNum
          ? "Día de despedida"
          : "Exploración completa",
    });
  }

  return {
    itinerary,
    culinary: preferences.includes("gastronomia")
      ? [
          "Pacu grillado con mandioca",
          "Chipá cuerito tradicional",
          "Sopa paraguaya casera",
          "Asado con achuras",
        ]
      : ["Pacu grillado", "Chipá cuerito", "Empanadas criollas"],
    events: events.slice(0, 2),
    budget:
      budget === "economico"
        ? "Plan optimizado para presupuesto económico"
        : budget === "medio"
        ? "Plan balanceado calidad-precio"
        : "Plan premium con experiencias exclusivas",
  };
};

export const ItineraryResults: React.FC<ItineraryResultsProps> = ({
  days,
  budget,
  preferences,
  aiResponse,
}) => {
  // Use AI response if available, otherwise fallback to generated data
  const results = aiResponse || generateItinerary(days, budget, preferences);

  const handleDownloadPDF = async () => {
    try {
      await pdfService.generatePDF({
        ...results,
        userPreferences: { days, budget, preferences },
      });
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Error al generar el PDF. Inténtalo de nuevo.");
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <ScrollAnimation animation="scale">
        <div className="text-center bg-gradient-to-r from-blue-600 to-green-600 text-white p-8 rounded-2xl relative overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-white opacity-10"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <div className="relative z-10">
            <motion.h2
              className="text-3xl font-bold mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Tu Itinerario Personalizado
            </motion.h2>
            <motion.p
              className="text-xl opacity-90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {days} {parseInt(days) === 1 ? "día" : "días"} de experiencias
              únicas en Corrientes
            </motion.p>

            {/* Download Button */}
            <motion.button
              onClick={handleDownloadPDF}
              className="mt-6 bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 py-3 rounded-xl transition-all duration-200 flex items-center space-x-2 mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Download size={20} />
              <span>Descargar PDF</span>
            </motion.button>
          </div>
        </div>
      </ScrollAnimation>

      {/* Daily Itinerary */}
      <ScrollAnimation animation="fadeUp" delay={0.2}>
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-gray-800 flex items-center space-x-2">
            <Calendar className="text-blue-600" size={28} />
            <span>Itinerario Diario</span>
          </h3>

          <StaggerAnimation staggerDelay={0.1}>
            {results.itinerary.map((day, index) => (
              <motion.div
                key={day.day}
                className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow duration-300"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl font-bold text-gray-800">
                    Día {day.day}
                  </h4>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {day.highlights || day.highlight}
                  </span>
                </div>

                <div className="flex items-center space-x-2 mb-4 text-gray-600">
                  <MapPin size={20} className="text-green-600" />
                  <span className="font-medium">{day.location}</span>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h5 className="font-medium text-gray-700 flex items-center space-x-2">
                      <Clock size={16} className="text-blue-500" />
                      <span>Actividades:</span>
                    </h5>
                    <ul className="space-y-1">
                      {day.activities.map((activity, actIndex) => (
                        <li
                          key={actIndex}
                          className="flex items-start space-x-2"
                        >
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          {typeof activity === "object" ? (
                            <span className="text-gray-600 text-sm">
                              <strong>{activity.time}:</strong>{" "}
                              {activity.description}
                              {activity.details && (
                                <span> — {activity.details}</span>
                              )}
                              {activity.budgetImpact && (
                                <span>
                                  {" "}
                                  (Presupuesto: {activity.budgetImpact})
                                </span>
                              )}
                            </span>
                          ) : (
                            <span className="text-gray-600 text-sm">
                              {activity}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {day.restaurants && (
                    <div className="space-y-2">
                      <h5 className="font-medium text-gray-700 flex items-center space-x-2">
                        <Utensils size={16} className="text-orange-500" />
                        <span>Restaurantes:</span>
                      </h5>
                      <ul className="space-y-1">
                        {day.restaurants.map((restaurant, restIndex) => (
                          <li
                            key={restIndex}
                            className="flex items-start space-x-2"
                          >
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-600 text-sm">
                              {restaurant}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {day.estimatedCost && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">
                        Costo estimado del día:
                      </span>
                      <span className="font-bold text-green-600 flex items-center space-x-1">
                        <DollarSign size={16} />
                        <span>{day.estimatedCost}</span>
                      </span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </StaggerAnimation>
        </div>
      </ScrollAnimation>

      {/* Culinary Recommendations */}
      <ScrollAnimation animation="fadeLeft" delay={0.4}>
        <motion.div
          className="bg-orange-50 rounded-xl p-6"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-gray-800 flex items-center space-x-2 mb-4">
            <Utensils className="text-orange-600" size={28} />
            <span>Gastronomía Local</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {(results.culinaryRecommendations || results.culinary).map(
              (dish: any, index: number) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3 bg-white p-4 rounded-lg hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  {typeof dish === "object" ? (
                    <span className="text-gray-700">
                      <strong>{dish.name}</strong> ({dish.type})<br />
                      {dish.description}
                      {dish.avoid_fish && (
                        <span>
                          {" "}
                          — <em>No recomendado para alérgicos al pescado</em>
                        </span>
                      )}
                    </span>
                  ) : (
                    <span className="text-gray-700">{dish}</span>
                  )}
                </motion.div>
              )
            )}
          </div>
        </motion.div>
      </ScrollAnimation>

      {/* Events and Festivals */}
      <ScrollAnimation animation="fadeRight" delay={0.6}>
        <motion.div
          className="bg-purple-50 rounded-xl p-6"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-gray-800 flex items-center space-x-2 mb-4">
            <Star className="text-purple-600" size={28} />
            <span>Eventos y Festivales</span>
          </h3>
          <div className="space-y-3">
            {(results.localEvents || results.events).map((event, index) => (
              <motion.div
                key={index}
                className="flex items-center space-x-3 bg-white p-4 rounded-lg hover:shadow-md transition-shadow"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Calendar size={20} className="text-purple-600" />
                <span className="text-gray-700 font-medium">{event}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </ScrollAnimation>

      {/* Budget Information */}
      <ScrollAnimation animation="scale" delay={0.8}>
        <motion.div
          className="bg-green-50 rounded-xl p-6"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          {results.budgetBreakdown ? (
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Desglose de Presupuesto
              </h3>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>🏨 Alojamiento:</span>
                    <span className="font-medium">
                      {results.budgetBreakdown.accommodation}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>🍽️ Comida:</span>
                    <span className="font-medium">
                      {results.budgetBreakdown.food}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>🎯 Actividades:</span>
                    <span className="font-medium">
                      {results.budgetBreakdown.activities}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>🚗 Transporte:</span>
                    <span className="font-medium">
                      {results.budgetBreakdown.transport}
                    </span>
                  </div>
                </div>
              </div>
              <div className="border-t pt-4 text-center">
                <div className="text-lg font-bold text-green-600">
                  💵 Total Estimado: {results.budgetBreakdown.total}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Optimización de Presupuesto
              </h3>
              <p className="text-gray-700">{results.budget}</p>
            </div>
          )}
        </motion.div>
      </ScrollAnimation>

      {/* Special Tips */}
      {results.specialTips && (
        <ScrollAnimation animation="fadeUp" delay={1}>
          <motion.div
            className="bg-blue-50 rounded-xl p-6"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <Star className="text-blue-600" size={24} />
              <span>Consejos Especiales</span>
            </h3>
            <ul className="space-y-2">
              {results.specialTips.map((tip, index) => (
                <motion.li
                  key={index}
                  className="flex items-start space-x-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{tip}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </ScrollAnimation>
      )}
    </div>
  );
};
