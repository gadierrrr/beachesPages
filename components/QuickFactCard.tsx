
import React from 'react';

interface QuickFactCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
}

const QuickFactCard: React.FC<QuickFactCardProps> = ({ label, value, icon }) => {
  return (
    <div className="bg-[#1c2128] p-4 rounded-xl flex items-center space-x-4 border border-gray-800">
      <div className="w-10 h-10 bg-[#fde047] rounded-lg flex items-center justify-center text-black">
        {icon}
      </div>
      <div>
        <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold">{label}</p>
        <p className="text-white text-sm font-medium">{value}</p>
      </div>
    </div>
  );
};

export default QuickFactCard;
