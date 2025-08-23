import React, { useState } from "react";
import { Type, Contrast, Volume2, Eye, MousePointer } from "lucide-react";

export const Accessibility: React.FC = () => {
  const [settings, setSettings] = useState({
    fontSize: "normal",
    contrast: "normal",
    screenReader: false,
    reduceMotion: false,
    highContrast: false,
  });

  const updateSetting = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));

    // Apply settings to document
    if (key === "fontSize") {
      document.documentElement.style.fontSize =
        value === "large" ? "120%" : value === "xlarge" ? "150%" : "100%";
    }
    if (key === "highContrast") {
      document.documentElement.classList.toggle("high-contrast", value);
    }
    if (key === "reduceMotion") {
      document.documentElement.style.setProperty(
        "--motion-reduce",
        value ? "reduce" : "auto"
      );
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center bg-gradient-to-r from-purple-600 to-blue-600 text-white p-8 rounded-2xl">
        <h1 className="text-4xl font-bold mb-4">Opciones de Accesibilidad</h1>
        <p className="text-xl opacity-90">
          Personaliza ExplorIA Corrientes para una mejor experiencia de usuario
        </p>
      </div>

      {/* Font Size */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Type className="text-blue-600" size={28} />
          <h2 className="text-2xl font-bold text-gray-800">Tamaño de Texto</h2>
        </div>
        <div className="space-y-4">
          <p className="text-gray-600">
            Ajusta el tamaño del texto para mejorar la legibilidad
          </p>
          <div className="flex space-x-4">
            {[
              { value: "normal", label: "Normal" },
              { value: "large", label: "Grande" },
              { value: "xlarge", label: "Muy Grande" },
            ].map((size) => (
              <button
                key={size.value}
                onClick={() => updateSetting("fontSize", size.value)}
                className={`px-6 py-3 rounded-lg transition-colors ${
                  settings.fontSize === size.value
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {size.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* High Contrast */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Contrast className="text-purple-600" size={28} />
          <h2 className="text-2xl font-bold text-gray-800">Alto Contraste</h2>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 mb-2">
              Aumenta el contraste para mejor visibilidad
            </p>
            <p className="text-sm text-gray-500">
              Mejora la legibilidad del contenido
            </p>
          </div>
          <button
            onClick={() =>
              updateSetting("highContrast", !settings.highContrast)
            }
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.highContrast ? "bg-purple-600" : "bg-gray-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.highContrast ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Screen Reader Support */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Volume2 className="text-green-600" size={28} />
          <h2 className="text-2xl font-bold text-gray-800">
            Lector de Pantalla
          </h2>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 mb-2">
              Optimización para lectores de pantalla
            </p>
            <p className="text-sm text-gray-500">
              Mejora la navegación con tecnología asistiva
            </p>
          </div>
          <button
            onClick={() =>
              updateSetting("screenReader", !settings.screenReader)
            }
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.screenReader ? "bg-green-600" : "bg-gray-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.screenReader ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Reduce Motion */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <MousePointer className="text-red-600" size={28} />
          <h2 className="text-2xl font-bold text-gray-800">
            Reducir Movimiento
          </h2>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 mb-2">
              Minimiza animaciones y efectos de movimiento
            </p>
            <p className="text-sm text-gray-500">
              Ideal para usuarios sensibles al movimiento
            </p>
          </div>
          <button
            onClick={() =>
              updateSetting("reduceMotion", !settings.reduceMotion)
            }
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.reduceMotion ? "bg-red-600" : "bg-gray-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.reduceMotion ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Keyboard Navigation */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Eye className="text-indigo-600" size={28} />
          <h2 className="text-2xl font-bold text-gray-800">
            Navegación por Teclado
          </h2>
        </div>
        <div className="space-y-4">
          <p className="text-gray-600">
            ExplorIA Corrientes es completamente navegable usando solo el
            teclado:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-800 mb-2">Tab / Shift+Tab</h4>
              <p className="text-sm text-gray-600">Navegar entre elementos</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-800 mb-2">Enter / Espacio</h4>
              <p className="text-sm text-gray-600">Activar botones y enlaces</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-800 mb-2">Esc</h4>
              <p className="text-sm text-gray-600">Cerrar menús y diálogos</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-bold text-gray-800 mb-2">Flechas</h4>
              <p className="text-sm text-gray-600">
                Navegar en carruseles y listas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact for Support */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 text-center">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          ¿Necesitas más ayuda?
        </h3>
        <p className="text-gray-600 mb-4">
          Estamos comprometidos con hacer ExplorIA Corrientes accesible para
          todos. Si tienes sugerencias o necesitas asistencia adicional,
          contáctanos.
        </p>
        <button className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-shadow">
          Contactar Soporte
        </button>
      </div>
    </div>
  );
};
