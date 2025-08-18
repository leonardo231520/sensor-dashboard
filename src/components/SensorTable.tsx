import React from 'react';

interface SensorData {
  id: number;
  timestamp: string;
  value: number;
  status: string;
  details: string;
}

interface SensorTableProps {
  data: SensorData[];
}

const SensorTable: React.FC<SensorTableProps> = ({ data }) => {
  return (
    <table className="min-w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
      <thead>
        <tr className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
          <th className="py-3 px-4 border-b dark:border-gray-600 text-left text-sm font-semibold">ID</th>
          <th className="py-3 px-4 border-b dark:border-gray-600 text-left text-sm font-semibold">Timestamp</th>
          <th className="py-3 px-4 border-b dark:border-gray-600 text-left text-sm font-semibold">Valor</th>
          <th className="py-3 px-4 border-b dark:border-gray-600 text-left text-sm font-semibold">Estado</th>
          <th className="py-3 px-4 border-b dark:border-gray-600 text-left text-sm font-semibold">Detalles</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
            <td className="py-3 px-4 border-b dark:border-gray-600 text-gray-800 dark:text-gray-200">{item.id}</td>
            <td className="py-3 px-4 border-b dark:border-gray-600 text-gray-800 dark:text-gray-200">{item.timestamp}</td>
            <td className="py-3 px-4 border-b dark:border-gray-600 text-gray-800 dark:text-gray-200">{item.value}</td>
            <td className="py-3 px-4 border-b dark:border-gray-600">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  item.status === 'Normal'
                    ? 'bg-accent-light text-white dark:bg-accent-dark'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-600 dark:text-yellow-100'
                }`}
              >
                {item.status}
              </span>
            </td>
            <td className="py-3 px-4 border-b dark:border-gray-600 text-gray-800 dark:text-gray-200">{item.details}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SensorTable;