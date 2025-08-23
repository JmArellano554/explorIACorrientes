import React from "react";
import { Brain, Map, Utensils, Calendar } from "lucide-react";

export const About: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: "Inteligencia Artificial",
      description:
        "Algoritmos avanzados que analizan tus preferencias para crear el itinerario perfecto",
    },
    {
      icon: Map,
      title: "Rutas Optimizadas",
      description:
        "Minimizamos tiempos de viaje y maximizamos experiencias únicas en cada destino",
    },
    {
      icon: Utensils,
      title: "Gastronomía Local",
      description:
        "Recomendaciones culinarias auténticas basadas en la tradición correntina",
    },
    {
      icon: Calendar,
      title: "Eventos en Tiempo Real",
      description:
        "Sincronización con festivales y eventos locales durante tu estadía",
    },
  ];

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Hero Section */}
      <div className="text-center bg-gradient-to-br from-blue-900 via-blue-700 to-green-600 text-white p-12 rounded-3xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Sobre ExplorIA Corrientes
        </h1>
        <p className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto leading-relaxed">
          La plataforma inteligente que revoluciona la forma de explorar
          Corrientes, combinando tecnología avanzada con el conocimiento local
          para crear experiencias únicas.
        </p>
      </div>

      {/* Mission */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Nuestra Misión
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed text-center max-w-4xl mx-auto">
          Hacer que cada visitante de Corrientes viva una experiencia auténtica
          y personalizada, conectando la rica cultura, naturaleza exuberante y
          tradiciones gastronómicas de la región con las necesidades específicas
          de cada turista a través de tecnología de vanguardia.
        </p>
      </div>

      {/* Features */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-gray-800 text-center">
          Características Principales
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-gradient-to-br from-blue-500 to-green-500 p-3 rounded-lg">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Technology */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Tecnología Avanzada
        </h2>
        <div className="max-w-4xl mx-auto space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed">
            ExplorIA Corrientes utiliza algoritmos de optimización e
            inteligencia artificial para procesar múltiples variables:
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h4 className="font-bold text-gray-800 mb-2">
                Análisis de Preferencias
              </h4>
              <p className="text-gray-600">
                Procesamiento de gustos personales para recomendaciones precisas
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h4 className="font-bold text-gray-800 mb-2">
                Optimización de Rutas
              </h4>
              <p className="text-gray-600">
                Cálculo de trayectorias eficientes entre destinos
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h4 className="font-bold text-gray-800 mb-2">
                Base de Datos Local
              </h4>
              <p className="text-gray-600">
                Información actualizada de eventos, lugares y servicios
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="text-center bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Nuestro Compromiso
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
          Trabajamos en colaboración con guías locales, emprendedores turísticos
          y autoridades de Corrientes para asegurar que cada recomendación sea
          auténtica, actualizada y contribuya al desarrollo sostenible del
          turismo en la región del NEA.
        </p>
      </div>
    </div>
  );
};
