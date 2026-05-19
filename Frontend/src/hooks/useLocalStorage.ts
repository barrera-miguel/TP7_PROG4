import { useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch {
            return initialValue;
        }
    });

    const setValue = (value: T) => {
        try {
            setStoredValue(value);
            localStorage.setItem(key, JSON.stringify(value));
        } catch (err) {
            console.error("Error guardando en localStorage:", err);
        }
    };

    const removeValue = () => {
        try {
            setStoredValue(initialValue);
            localStorage.removeItem(key);
        } catch (err) {
            console.error("Error eliminando de localStorage:", err);
        }
    };

    return { storedValue, setValue, removeValue };
}