import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Property } from '../types';
import { mockProperties } from '../data/mock';

const STORAGE_KEY = 'immoconnect_properties';
// Bump this whenever mock.ts seed data changes, so returning visitors with a
// stale localStorage cache pick up the new seed instead of the old one forever.
const SEED_VERSION = '4';
const SEED_VERSION_KEY = 'immoconnect_properties_seed_version';

function loadInitial(): Property[] {
  try {
    if (localStorage.getItem(SEED_VERSION_KEY) !== SEED_VERSION) {
      localStorage.setItem(SEED_VERSION_KEY, SEED_VERSION);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockProperties));
      return mockProperties;
    }
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // ignore corrupted storage and fall back to defaults
  }
  return mockProperties;
}

interface PropertiesContextValue {
  properties: Property[];
  addProperty: (prop: Property) => void;
  updateProperty: (id: string, updates: Partial<Property>) => void;
  setAvailability: (id: string, available: boolean) => void;
  removeProperty: (id: string) => void;
}

const PropertiesContext = createContext<PropertiesContextValue | null>(null);

export function PropertiesProvider({ children }: { children: ReactNode }) {
  const [properties, setProperties] = useState<Property[]>(loadInitial);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  }, [properties]);

  const addProperty = (prop: Property) => setProperties((prev) => [prop, ...prev]);

  const updateProperty = (id: string, updates: Partial<Property>) =>
    setProperties((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));

  const setAvailability = (id: string, available: boolean) => updateProperty(id, { available });

  const removeProperty = (id: string) => setProperties((prev) => prev.filter((p) => p.id !== id));

  return (
    <PropertiesContext.Provider value={{ properties, addProperty, updateProperty, setAvailability, removeProperty }}>
      {children}
    </PropertiesContext.Provider>
  );
}

export function useProperties() {
  const ctx = useContext(PropertiesContext);
  if (!ctx) throw new Error('useProperties must be used within PropertiesProvider');
  return ctx;
}
