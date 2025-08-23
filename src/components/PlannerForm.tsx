import React, { useState } from 'react';
import { Calendar, DollarSign, Heart, Utensils, Sparkles, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { aiTravelService } from '../services/aiService';
import { pdfService } from '../services/pdfService';
import { ScrollAnimation } from './ScrollAnimations';

interface FormData {
  days: string;
  budget: string;
  preferences: string[];
  additionalInfo?: string;
}

interface PlannerFormProps {
  onSubmit: (data: FormData, aiResponse?: any) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const preferences = [
  { id: 'aventura', label: 'Aventura', icon: '🏃‍♂️' },
  { id: 'relajacion', label: 'Relajación', icon: '🧘‍♀️' },
  { id: 'cultura', label: 'Cultura', icon: '🏛️' },
  { id: 'gastronomia', label: 'Gastronomía', icon: '🍽️' }
];

export const PlannerForm: React.FC<PlannerFormProps> = ({ onSubmit, isLoading, setIsLoading }) => {
  const [formData, setFormData] = useState<FormData>({
    days: '',
    budget: '',
    preferences: [],
    additionalInfo: ''
  });
  const [aiResponse, setAiResponse] = useState<any>(null);
  const [showResults, setShowResults] = useState(false);

  const handlePreferenceToggle = (prefId: string) => {
    setFormData(prev => ({
      ...prev,
      preferences: prev.preferences.includes(prefId)
        ? prev.preferences.filter(p => p !== prefId)
        : [...prev.preferences, prefId]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      generateAIItinerary();
    }
  };

  const generateAIItinerary = async () => {
    setIsLoading(true);
    try {
      const response = await aiTravelService.generateItinerary(formData);
      setAiResponse(response);
      setShowResults(true);
      onSubmit(formData, response);
    } catch (error) {
      console.error('Error generating itinerary:', error);
      alert('Error al generar el itinerario. Verifica tu clave API y conexión.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!aiResponse) return;
    
    try {
      await pdfService.generatePDF({
        ...aiResponse,
        userPreferences: formData
      });
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error al generar el PDF. Inténtalo de nuevo.');
    }
  };

  const isFormValid = formData.days && formData.budget && formData.preferences.length > 0;

  return (
    <div className="space-y-8">
      {!showResults ? (
        <ScrollAnimation animation="fadeUp">
          <form onSubmit={handleSubmit} className="space-y-8">
            <motion.div 
              className="grid md:grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Days Input */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-gray-700 font-medium">
                  <Calendar className="text-blue-600" size={20} />
                  <span>Días de estadía</span>
                </label>
                <select
                  value={formData.days}
                  onChange={(e) => setFormData(prev => ({ ...prev, days: e.target.value }))}
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:border-blue-300"
                  required
                >
                  <option value="">Selecciona los días</option>
                  {[...Array(14)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} {i + 1 === 1 ? 'día' : 'días'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Budget Input */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-gray-700 font-medium">
                  <DollarSign className="text-green-600" size={20} />
                  <span>Presupuesto disponible</span>
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all hover:border-green-300"
                  required
                >
                  <option value="">Selecciona tu presupuesto</option>
                  <option value="economico">Económico (hasta $50.000)</option>
                  <option value="medio">Medio ($50.000 - $150.000)</option>
                  <option value="premium">Premium ($150.000+)</option>
                </select>
              </div>
            </motion.div>

            {/* Preferences */}
            <ScrollAnimation animation="fadeUp" delay={0.2}>
              <div className="space-y-4">
                <label className="flex items-center space-x-2 text-gray-700 font-medium">
                  <Heart className="text-red-500" size={20} />
                  <span>Preferencias de viaje</span>
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {preferences.map((pref, index) => (
                    <motion.button
                      key={pref.id}
                      type="button"
                      onClick={() => handlePreferenceToggle(pref.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 text-center transform hover:scale-105 ${
                        formData.preferences.includes(pref.id)
                          ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-lg'
                          : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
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
            </ScrollAnimation>

            {/* Additional Info */}
            <ScrollAnimation animation="fadeUp" delay={0.4}>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-gray-700 font-medium">
                  <Sparkles className="text-purple-600" size={20} />
                  <span>Información adicional (opcional)</span>
                </label>
                <textarea
                  value={formData.additionalInfo}
                  onChange={(e) => setFormData(prev => ({ ...prev, additionalInfo: e.target.value }))}
                  placeholder="¿Hay algo específico que te gustaría hacer o evitar? ¿Tienes alguna restricción alimentaria? ¿Viajas con niños?"
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all hover:border-purple-300 resize-none"
                  rows={3}
                />
              </div>
            </ScrollAnimation>

            {/* Submit Button */}
            <ScrollAnimation animation="scale" delay={0.6}>
              <motion.button
                type="submit"
                disabled={!isFormValid || isLoading}
                className={`w-full py-4 px-8 rounded-xl font-bold text-lg transition-all duration-200 transform ${
                  isFormValid && !isLoading
                    ? 'bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white hover:scale-105 shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                whileHover={isFormValid && !isLoading ? { scale: 1.02 } : {}}
                whileTap={isFormValid && !isLoading ? { scale: 0.98 } : {}}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <motion.div 
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <span>Generando con IA...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <Sparkles size={20} />
                    <span>Generar Itinerario con IA</span>
                  </div>
                )}
              </motion.button>
            </ScrollAnimation>
          </form>
        </ScrollAnimation>
      ) : (
        <ScrollAnimation animation="fadeUp">
          <div className="text-center space-y-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto"
            >
              <Sparkles size={40} className="text-white" />
            </motion.div>
            
            <h3 className="text-2xl font-bold text-gray-800">¡Itinerario Generado!</h3>
            <p className="text-gray-600">Tu plan personalizado está listo. Puedes descargarlo en PDF.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={handleDownloadPDF}
                className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-shadow flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={20} />
                <span>Descargar PDF</span>
              </motion.button>
              
              <motion.button
                onClick={() => {
                  setShowResults(false);
                  setAiResponse(null);
                  setFormData({
                    days: '',
                    budget: '',
                    preferences: [],
                    additionalInfo: ''
                  });
                }}
                className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:border-blue-500 hover:text-blue-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Crear Nuevo Plan
              </motion.button>
            </div>
          </div>
        </ScrollAnimation>
      )}
    </div>
  );
};