import { useState, useEffect } from 'react';

/**
 * Reusable hook to synchronize state with window.localStorage.
 * 
 * @param {string} key - LocalStorage key
 * @param {any} initialValue - Default state value if not found in storage
 * @returns {[any, Function]} State value and setter function
 */
export function useLocalStorage(key, initialValue) {
  // 1. Initialize state with storage value or fallback
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved !== null) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error.message);
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  // 2. Sync state changes back to storage
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing localStorage key "${key}":`, error.message);
    }
  }, [key, value]);

  return [value, setValue];
}
export default useLocalStorage;
