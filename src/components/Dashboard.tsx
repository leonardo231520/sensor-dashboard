import React from 'react';
import SensorGraph from './SensorGraph';
import SensorTable from './SensorTable';
import { useTheme } from '../ThemeContext';

// Datos de ejemplo
const sensorData = [
  { id: 1, timestamp: '2023-10-01 10:00', value: 25.5, status: 'Normal', details: 'Temperatura ambiente' },
  { id: 2, timestamp: '2023-10-01 11:00', value: 26.0, status: 'Normal', details: 'Humedad baja' },
  { id: 3, timestamp: '2023-10-01 12:00', value: 24.8, status: 'Alerta', details: 'Posible anomalía' },
  { id: 4, timestamp: '2023-10-01 13:00', value: 27.2, status: 'Normal', details: 'Estable' },
  { id: 5, timestamp: '2023-10-01 14:00', value: 23.9, status: 'Normal', details: 'Bajo consumo' },
];

const Dashboard: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="container mx-auto p-6 sm:p-8 lg:p-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-gray-100">
          Dashboard de Monitoreo
        </h1>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-primary-light dark:bg-primary-dark text-white hover:bg-opacity-90 transition duration-200"
        >
          {isDarkMode ? '☀️ Claro' : '🌙 Oscuro'}
        </button>
      </div>

      {/* Sección de Gráficos */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-200">
          Gráficos de Mediciones
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg transition-colors duration-300">
          <SensorGraph data={sensorData} />
        </div>
      </div>

      {/* Sección de Tabla */}
      <div>
        <h2 className="text-2xl font-semibold mb-4 text-gray-700 dark:text-gray-200">
          Datos Registrados
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg overflow-x-auto transition-colors duration-300">
          <SensorTable data={sensorData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;