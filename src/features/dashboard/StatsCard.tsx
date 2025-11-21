// src/features/dashboard/StatsCard.tsx

export const StatsCard = ({ 
  title, 
  value, 
  change 
}: { 
  title: string; 
  value: string; 
  change?: string   // ← Made optional
}) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition">
    <p className="text-sm text-gray-600">{title}</p>
    <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
    {change && (
      <p className={`text-sm mt-2 ${change.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
        {change} from last month
      </p>
    )}
  </div>
);