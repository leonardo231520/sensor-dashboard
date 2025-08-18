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
    <table className="min-w-full bg-white border border-gray-300">
      <thead>
        <tr className="bg-gray-200 text-gray-700">
          <th className="py-3 px-4 border-b text-left">ID</th>
          <th className="py-3 px-4 border-b text-left">Timestamp</th>
          <th className="py-3 px-4 border-b text-left">Valor</th>
          <th className="py-3 px-4 border-b text-left">Estado</th>
          <th className="py-3 px-4 border-b text-left">Detalles</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id} className="hover:bg-gray-100">
            <td className="py-3 px-4 border-b">{item.id}</td>
            <td className="py-3 px-4 border-b">{item.timestamp}</td>
            <td className="py-3 px-4 border-b">{item.value}</td>
            <td className="py-3 px-4 border-b">
              <span className={`px-2 py-1 rounded ${item.status === 'Normal' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}`}>
                {item.status}
              </span>
            </td>
            <td className="py-3 px-4 border-b">{item.details}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SensorTable;