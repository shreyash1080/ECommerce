import { useState, useEffect } from 'react';

// This custom hook takes a value and a delay, and only returns the latest value 
// after the specified delay has passed without the value changing.
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Set up a timer to update the debounced value after the delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // This is the cleanup function: it clears the timer if the value changes
    // before the delay has passed, effectively resetting the timer.
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // This effect re-runs whenever the value or delay changes

  return debouncedValue;
}