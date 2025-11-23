import { createMMKV } from 'react-native-mmkv';

// Create a single shared MMKV instance
const storage = createMMKV();

// Helper methods for safety and type consistency
export const Storage = {
  setItem: (key: string, value: string | object | number | boolean) => {
    try {
      if (typeof value === 'object') {
        storage.set(key, JSON.stringify(value));
      } else {
        storage.set(key, String(value));
      }
    } catch (error) {
      console.error('MMKV setItem error:', error);
    }
  },

  getItem: <T = string>(key: string): T | undefined => {
    try {
      const value = storage.getString(key);
      if (value === undefined || value === null) return undefined;

      // Try parsing if it's a JSON object
      try {
        return JSON.parse(value);
      } catch {
        return value as T;
      }
    } catch (error) {
      console.error('MMKV getItem error:', error);
      return undefined;
    }
  },

  deleteItem: (key: string) => {
    try {
      storage.delete(key);
    } catch (error) {
      console.error('MMKV deleteItem error:', error);
    }
  },

  clearAll: () => {
    try {
      storage.clearAll();
    } catch (error) {
      console.error('MMKV clearAll error:', error);
    }
  },

  getAllKeys: (): string[] => {
    try {
      return storage.getAllKeys();
    } catch (error) {
      console.error('MMKV getAllKeys error:', error);
      return [];
    }
  },
};
