import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value }) => {


  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-5 border border-gray-100">
      <div className="text-gray-500 text-sm mb-1">{title}</div>
      <div className="text-3xl font-bold text-gray-900">{value.toLocaleString()}</div>

   
    </div>
  );
};

export default StatCard;
