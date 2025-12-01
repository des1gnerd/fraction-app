import React, { useState, useMemo } from 'react';
import { decimalToFraction, convertToInches } from './utils/math';
import { SegmentedControl } from './components/SegmentedControl';
import { ResultCard } from './components/ResultCard';

type Unit = 'mm' | 'in';

const App: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>('');
  const [unit, setUnit] = useState<Unit>('mm');
  const [isFocused, setIsFocused] = useState(false);

  // Handle input change with automatic unit detection
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    const lower = value.toLowerCase();
    
    // Auto-switch unit if explicit unit is typed
    if (lower.includes('mm')) {
      setUnit('mm');
    } else if (lower.includes('"') || lower.includes('in')) {
      setUnit('in');
    }
  };

  // Parse input
  const numericValue = useMemo(() => {
    // parseFloat handles "34 mm" -> 34, "2.4\"" -> 2.4 correctly
    // replacing comma with dot for broader compatibility
    const parsed = parseFloat(inputValue.replace(',', '.'));
    return isNaN(parsed) ? 0 : parsed;
  }, [inputValue]);

  // Convert to base decimal inches for calculation
  const decimalInches = useMemo(() => {
    return convertToInches(numericValue, unit);
  }, [numericValue, unit]);

  // Calculations
  const fraction16 = useMemo(() => decimalToFraction(decimalInches, 16), [decimalInches]);
  const fraction8 = useMemo(() => decimalToFraction(decimalInches, 8), [decimalInches]);

  // Clear input handler
  const handleClear = () => {
    setInputValue('');
  };

  return (
    <div className="min-h-[100dvh] bg-[#F2F2F7] flex justify-center p-4 sm:p-8 font-sans safe-area-inset-top">
      <div className="w-full max-w-md flex flex-col gap-6">
        
        {/* Header */}
        <header className="mt-4 mb-2">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Converter</h1>
          <p className="text-gray-500 text-sm mt-1">Decimal to Fractional Inch</p>
        </header>

        {/* Input Section */}
        <section className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Input Value
            </label>
            <div className={`
              flex items-center bg-gray-50 rounded-xl px-4 py-3 border-2 transition-colors duration-200
              ${isFocused ? 'border-blue-500 bg-white' : 'border-transparent'}
            `}>
              <input
                type="text"
                inputMode="text"
                value={inputValue}
                onChange={handleInputChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="0"
                autoComplete="off"
                autoCorrect="off"
                spellCheck="false"
                className="w-full bg-transparent text-3xl font-semibold text-gray-900 placeholder-gray-300 outline-none"
              />
              {inputValue && (
                <button 
                  onClick={handleClear}
                  className="ml-2 text-gray-400 hover:text-gray-600 transition-colors bg-gray-200 rounded-full w-6 h-6 flex items-center justify-center text-xs flex-shrink-0"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
          
          <SegmentedControl 
            options={['mm', 'in']} 
            selected={unit} 
            onChange={(val) => setUnit(val as Unit)} 
          />
        </section>

        {/* Results Section */}
        <section>
          <div className="flex items-center justify-between mb-4 px-1">
            <h2 className="text-lg font-semibold text-gray-700">Results</h2>
            {numericValue > 0 && (
               <span className="text-sm text-gray-400 font-mono">
                 {decimalInches.toFixed(4)}"
               </span>
            )}
          </div>

          <ResultCard 
            label="Nearest 16th" 
            value={fraction16.display} 
            isPrimary={true}
          />

          <ResultCard 
            label="Nearest 8th" 
            value={fraction8.display} 
          />
          
        </section>

        {/* Info Footer */}
        <footer className="mt-auto text-center pb-8">
           <p className="text-xs text-gray-400">
             Precision rounded to nearest fraction.
           </p>
        </footer>

      </div>
    </div>
  );
};

export default App;