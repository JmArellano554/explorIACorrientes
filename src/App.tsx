import React, { useState } from "react";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { Sidebar } from "./components/Sidebar";
import { PlannerForm } from "./components/PlannerForm";
import { ItineraryResults } from "./components/ItineraryResults";
import { ImageCarousel } from "./components/ImageCarousel";
import { About } from "./components/About";
import { Accessibility } from "./components/Accessibility";
import { Chatbot } from "./components/Chatbot";
import { ScrollAnimation } from "./components/ScrollAnimations";

interface FormData {
  days: string;
  budget: string;
  preferences: string[];
  additionalInfo?: string;
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState<{
    data: FormData;
    aiResponse?: any;
  } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleFormSubmit = async (data: FormData, aiResponse?: any) => {
    setFormData({ data, aiResponse });
  };

  const handleNewPlan = () => {
    setFormData(null);
  };

  const renderContent = () => {
    switch (activeSection) {
      case "about":
        return <About />;
      case "accessibility":
        return <Accessibility />;
      default:
        return (
          <motion.div
            className="space-y-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Hero Section */}
            <ScrollAnimation animation="fadeUp">
              <div className="text-center space-y-6">
                <img
                  src="https://i.imgur.com/x1xZ70y.png"
                  alt="ExplorIA Corrientes Logo"
                  className="mx-auto h-25 w-52"
                />
                <motion.h1
                  className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-green-600 to-blue-800 bg-clip-text text-transparent"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, type: "spring" }}
                >
                  ExplorIA Corrientes
                </motion.h1>
                <motion.p
                  className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  El Planificador Inteligente de Turismo para Corrientes
                </motion.p>
                <motion.p
                  className="text-lg text-gray-600 max-w-3xl mx-auto"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  Descubre la magia de Corrientes con itinerarios personalizados
                  creados por Inteligencia Artificial. Desde los místicos
                  Esteros del Iberá hasta la vibrante cultura chamarrense.
                </motion.p>
              </div>
            </ScrollAnimation>

            {/* Image Carousel */}
            <ScrollAnimation animation="scale" delay={0.6}>
              <ImageCarousel />
            </ScrollAnimation>

            {/* Main Content */}
            {!formData ? (
              <ScrollAnimation animation="fadeUp" delay={0.8}>
                <motion.div
                  className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-center mb-12">
                    <motion.h2
                      className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1, duration: 0.6 }}
                    >
                      Planifica tu Viaje Ideal
                    </motion.h2>
                    <motion.p
                      className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.2, duration: 0.6 }}
                    >
                      Ingresa tus preferencias y deja que nuestra IA cree el
                      itinerario perfecto para ti. Optimizamos rutas, sugerimos
                      experiencias auténticas y te conectamos con lo mejor de
                      Corrientes.
                    </motion.p>
                  </div>

                  <PlannerForm
                    onSubmit={handleFormSubmit}
                    isLoading={isGenerating}
                    setIsLoading={setIsGenerating}
                  />
                </motion.div>
              </ScrollAnimation>
            ) : (
              <div className="space-y-8">
                <ScrollAnimation animation="fadeUp">
                  <div className="text-center">
                    <motion.button
                      onClick={handleNewPlan}
                      className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-3 rounded-xl hover:shadow-lg transition-shadow font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Crear Nuevo Plan
                    </motion.button>
                  </div>
                </ScrollAnimation>
                <ScrollAnimation animation="fadeUp" delay={0.2}>
                  <motion.div
                    className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <ItineraryResults
                      days={formData.data.days}
                      budget={formData.data.budget}
                      preferences={formData.data.preferences}
                      aiResponse={formData.aiResponse}
                    />
                  </motion.div>
                </ScrollAnimation>
              </div>
            )}

            {/* Features Section */}
            <ScrollAnimation animation="fadeUp" delay={1}>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: "🧠",
                    title: "IA Avanzada",
                    description:
                      "Algoritmos inteligentes que aprenden de tus preferencias para crear experiencias únicas",
                    gradient: "from-blue-500 to-blue-600",
                  },
                  {
                    icon: "🗺️",
                    title: "Rutas Optimizadas",
                    description:
                      "Maximizamos tu tiempo con rutas eficientes entre los mejores destinos de Corrientes",
                    gradient: "from-green-500 to-green-600",
                  },
                  {
                    icon: "🍽️",
                    title: "Gastronomía Auténtica",
                    description:
                      "Descubre sabores únicos con recomendaciones de platos tradicionales y restaurantes locales",
                    gradient: "from-orange-500 to-orange-600",
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + index * 0.2, duration: 0.6 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-full flex items-center justify-center mx-auto mb-6`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <span className="text-2xl text-white">
                        {feature.icon}
                      </span>
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </ScrollAnimation>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Menu Button */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-6 left-6 z-30 bg-white shadow-lg hover:shadow-xl p-3 rounded-xl transition-shadow"
        aria-label="Abrir menú"
      >
        <Menu size={24} className="text-gray-700" />
      </button>

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />

      {/* Main Content */}
      <main className="pl-4 pr-4 md:pl-8 md:pr-8 pt-20 pb-12">
        <div className="max-w-7xl mx-auto">{renderContent()}</div>
      </main>

      {/* Footer */}
      <motion.footer
        className="bg-gradient-to-r from-blue-900 via-blue-800 to-green-800 text-white py-12"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">ExplorIA Corrientes</h3>
              <p className="text-blue-200 leading-relaxed">
                Revolucionando el turismo en Corrientes con tecnología
                inteligente y experiencias auténticas.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Destinos Populares</h4>
              <ul className="space-y-2 text-blue-200">
                <li>Esteros del Iberá</li>
                <li>Paso de la Patria</li>
                <li>Centro Histórico</li>
                <li>Ituzaingó</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contacto</h4>
              <div className="text-blue-200 space-y-2">
                <p>📧 info@ExplorIA Corrientes.com.ar</p>
                <p>📱 +54 379 123-4567</p>
                <p>📍 Corrientes, Argentina</p>
              </div>
            </div>
          </div>
          <div className="border-t border-blue-700 mt-8 pt-8 text-center text-blue-200">
            <p>
              &copy; 2025 ExplorIA Corrientes. Todos los derechos reservados.
              Hecho con ❤️ en Corrientes.
            </p>
          </div>
        </div>
      </motion.footer>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}

export default App;
