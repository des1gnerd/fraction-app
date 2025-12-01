// simple Euclidean algorithm for Greatest Common Divisor
export const gcd = (a: number, b: number): number => {
  return b === 0 ? a : gcd(b, a % b);
};

export interface FractionResult {
  whole: number;
  numerator: number;
  denominator: number;
  display: string;
}

export const decimalToFraction = (val: number, precision: number): FractionResult => {
  if (val < 0) val = Math.abs(val); // Handle negative logic in UI if needed, usually length is positive
  
  const whole = Math.floor(val);
  const fractionalPart = val - whole;
  
  const rawNumerator = Math.round(fractionalPart * precision);
  
  // Handle case where rounding pushes to the next whole number
  if (rawNumerator === precision) {
    return {
      whole: whole + 1,
      numerator: 0,
      denominator: precision,
      display: `${whole + 1}"`
    };
  }

  if (rawNumerator === 0) {
    return {
      whole,
      numerator: 0,
      denominator: precision,
      display: whole === 0 ? '0"' : `${whole}"`
    };
  }

  const commonDivisor = gcd(rawNumerator, precision);
  const simplifiedNumerator = rawNumerator / commonDivisor;
  const simplifiedDenominator = precision / commonDivisor;

  const fractionString = `${simplifiedNumerator}/${simplifiedDenominator}`;
  
  const display = whole > 0 
    ? `${whole} ${fractionString}"`
    : `${fractionString}"`;

  return {
    whole,
    numerator: simplifiedNumerator,
    denominator: simplifiedDenominator,
    display
  };
};

export const convertToInches = (value: number, unit: 'mm' | 'in'): number => {
  if (unit === 'mm') {
    return value / 25.4;
  }
  return value;
};