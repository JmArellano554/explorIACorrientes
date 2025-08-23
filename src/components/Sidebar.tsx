import React from "react";
import { X, Home, Info, Accessibility } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onNavigate: (section: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  activeSection,
  onNavigate,
}) => {
  const menuItems = [
    { id: "home", label: "Inicio", icon: Home },
    { id: "about", label: "Acerca de", icon: Info },
    {
      id: "accessibility",
      label: "Opciones de Accesibilidad",
      icon: Accessibility,
    },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full w-80 bg-gradient-to-b from-blue-900 via-blue-800 to-green-800 text-white transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">ExplorIA Corrientes</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <nav>
            <ul className="space-y-4">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        onNavigate(item.id);
                        onClose();
                      }}
                      className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors text-left ${
                        activeSection === item.id
                          ? "bg-white bg-opacity-20 text-white"
                          : "hover:bg-white hover:bg-opacity-10"
                      }`}
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="text-sm text-blue-200">
            <p>© 2025 ExplorIA Corrientes</p>
            <p>Planificador Inteligente de Turismo</p>
          </div>
        </div>
      </div>
    </>
  );
};
