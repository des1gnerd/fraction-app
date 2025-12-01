import React from 'react';

interface SegmentedControlProps {
  options: string[];
  selected: string;
  onChange: (value: string) => void;
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({ options, selected, onChange }) => {
  return (
    <div className="bg-gray-200/80 p-1 rounded-lg flex relative w-full h-10">
      {options.map((option) => {
        const isSelected = selected === option;
        return (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`flex-1 text-sm font-medium rounded-md transition-all duration-200 z-10 
              ${isSelected ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
};