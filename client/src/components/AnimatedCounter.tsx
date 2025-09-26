import { useEffect, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({ value, duration = 2000, className = '' }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState('0');
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;

    // Extract numeric value from the string
    const numericMatch = value.match(/[\d,]+/);
    if (!numericMatch) {
      setDisplayValue(value);
      return;
    }

    const numericValue = parseInt(numericMatch[0].replace(/,/g, ''));
    const prefix = value.substring(0, value.indexOf(numericMatch[0]));
    const suffix = value.substring(value.indexOf(numericMatch[0]) + numericMatch[0].length);

    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(numericValue, Math.floor(increment * step));
      
      const formattedValue = current.toLocaleString();
      setDisplayValue(`${prefix}${formattedValue}${suffix}`);

      if (step >= steps) {
        clearInterval(timer);
        setDisplayValue(value); // Ensure final value is exact
        setHasAnimated(true);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, duration, hasAnimated]);

  return (
    <span className={className} data-testid={`counter-${value.replace(/\s+/g, '-').toLowerCase()}`}>
      {displayValue}
    </span>
  );
}