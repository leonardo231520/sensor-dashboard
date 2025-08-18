import React from 'react';
import SensorGraph from './SensorGraph';
import SensorTable from './SensorTable';

// Datos de ejemplo (simulando historial de sensor)
const sensorData = [
  { id: 1, timestamp: '2023-10-01 10:00', value: 25.5, status: 'Normal', details: 'Temperatura ambiente' },
  { id: 2, timestamp: '2023-10-01 11:00', value: 26.0, status: 'Normal', details: 'Humedad baja' },
  { id: 3, timestamp: '2023-10-01 12:00', value: 24.8, status: 'Alerta', details: 'Posible anomalía' },
  { id: 4, timestamp: '2023-10-01 13:00', value: 27.2, status: 'Normal', details: 'Estable' },
  { id: 5, timestamp: '2023-10-01 14:00', value: 23.9, status: 'Normal', details: 'Bajo consumo' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Dashboard de Monitoreo de Sensor</h1>
      
      {/* Sección de Gráficos */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">Gráficos de Mediciones e Históricos</h2>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <SensorGraph data={sensorData} />
        </div>
      </div>
      
      {/* Sección de Tabla */}
      <div>
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">Tabla de Datos Registrados</h2>
        <div className="bg-white p-6 rounded-lg shadow-lg overflow-x-auto">
          <SensorTable data={sensorData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;