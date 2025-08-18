import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTheme } from '../ThemeContext';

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
  const { isDarkMode } = useTheme();

  const chartData = data.map(item => ({
    timestamp: item.timestamp,
    value: item.value,
  }));

  // Colores dinámicos según el tema
  const gridStroke = isDarkMode ? '#4b5563' : '#e5e7eb'; // gray-600 oscuro, gray-200 claro
  const axisStroke = isDarkMode ? '#d1d5db' : '#374151'; // gray-300 oscuro, gray-700 claro
  const lineStroke = isDarkMode ? '#60a5fa' : '#2563eb'; // blue-400 oscuro, blue-600 claro
  const tooltipBg = isDarkMode ? '#1f2937' : '#ffffff'; // gray-800 oscuro, white claro
  const tooltipText = isDarkMode ? '#d1d5db' : '#374151'; // gray-300 oscuro, gray-700 claro

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
        <XAxis dataKey="timestamp" stroke={axisStroke} />
        <YAxis stroke={axisStroke} />
        <Tooltip
          contentStyle={{
            backgroundColor: tooltipBg,
            border: 'none',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            color: tooltipText,
          }}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="value"
          stroke={lineStroke}
          strokeWidth={2}
          activeDot={{ r: 8 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default SensorGraph;