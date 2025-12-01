import React from 'react';

interface ResultCardProps {
  label: string;
  value: string;
  subValue?: string;
  isPrimary?: boolean;
}

export const ResultCard: React.FC<ResultCardProps> = ({ label, value, subValue, isPrimary = false }) => {
  return (
    <div className={`
      relative overflow-hidden rounded-2xl p-5 mb-4 transition-all duration-300
      ${isPrimary ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-white text-gray-900 shadow-sm'}
    `}>
      <div className="flex flex-col justify-between h-full">
        <span className={`text-xs font-semibold uppercase tracking-wider mb-2 ${isPrimary ? 'text-blue-100' : 'text-gray-400'}`}>
          {label}
        </span>
        <div className="flex items-baseline gap-2">
          <span className={`text-3xl font-bold tracking-tight ${isPrimary ? 'text-white' : 'text-gray-900'}`}>
            {value}
          </span>
          {subValue && (
            <span className={`text-sm ${isPrimary ? 'text-blue-200' : 'text-gray-400'}`}>
              {subValue}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};