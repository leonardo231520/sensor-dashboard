import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface SensorData {
  id: number;
  timestamp: string;
  value: number;
  status: string;
  details: string;
}

interface SensorGraphProps {
  data: SensorData[];
}

const SensorGraph: React.FC<SensorGraphProps> = ({ data }) => {
  // Preparar datos para el gráfico (usamos timestamp y value)
  const chartData = data.map(item => ({
    timestamp: item.timestamp,
    value: item.value,
  }));

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="timestamp" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="value" stroke="#8884d8" activeDot={{ r: 8 }} />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default SensorGraph;