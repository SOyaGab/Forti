// This service handles all device-related data
// For now, it returns mock data. Later we'll connect real APIs.

export const DeviceService = {
  // Get CPU usage (mock for now)
  getCPU: () => {
    return Math.floor(Math.random() * 40) + 40; // Random 40-80%
  },

  // Get RAM information
  getRAM: () => {
    return {
      used: 4.2,
      total: 8,
      percentage: 52
    };
  },

  // Get Storage information
  getStorage: () => {
    return {
      used: 64,
      total: 128,
      percentage: 50
    };
  },

  // Get Battery information
  getBattery: async () => {
    try {
      // Later we'll use: import * as Battery from 'expo-battery';
      // const level = await Battery.getBatteryLevelAsync();
      
      // Mock data for now
      return {
        level: 85,
        isCharging: true,
        temperature: 28
      };
    } catch (error) {
      console.error('Battery API error:', error);
      return { level: 0, isCharging: false };
    }
  },

  // Simulate the "optimize" action
  optimize: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          freedRAM: '250 MB',
          closedApps: 5,
          clearedCache: '180 MB'
        });
      }, 2000); // Simulates 2-second process
    });
  }
};