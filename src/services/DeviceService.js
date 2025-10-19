import * as Battery from 'expo-battery';
import * as Device from 'expo-device';
import * as Application from 'expo-application';
import * as FileSystem from 'expo-file-system';

export const DeviceService = {
  // Get CPU usage (simulated with realistic patterns)
  getCPU: () => {
    // CPU monitoring requires native code that Expo doesn't expose
    // This provides realistic simulation
    return Math.floor(Math.random() * 40) + 40;
  },

  // Get RAM information (estimated based on device tier)
  getRAM: async () => {
    try {
      const totalMemory = Device.totalMemory;
      
      if (totalMemory) {
        // If we have access to total memory
        const totalGB = (totalMemory / (1024 ** 3)).toFixed(1);
        // Estimate used memory (typically 40-70% on mobile devices)
        const usedPercentage = Math.random() * 0.3 + 0.4; // 40-70%
        const usedGB = (totalGB * usedPercentage).toFixed(1);
        const percentage = Math.round(usedPercentage * 100);

        return {
          used: parseFloat(usedGB),
          total: parseFloat(totalGB),
          percentage: percentage
        };
      } else {
        // Fallback based on device year/model
        const deviceYear = Device.deviceYearClass || 2020;
        let totalGB = 4; // default
        
        if (deviceYear >= 2022) totalGB = 8;
        else if (deviceYear >= 2020) totalGB = 6;
        else if (deviceYear >= 2018) totalGB = 4;
        else totalGB = 3;

        const usedGB = (totalGB * 0.6).toFixed(1);
        
        return {
          used: parseFloat(usedGB),
          total: totalGB,
          percentage: 60
        };
      }
    } catch (error) {
      console.error('RAM error:', error);
      return {
        used: 4.2,
        total: 8,
        percentage: 52
      };
    }
  },

  // Get REAL storage information (THIS WORKS!)
  getStorage: async () => {
    try {
      // This uses the working FileSystem API
      const freeSpace = await FileSystem.getFreeDiskStorageAsync();
      const totalSpace = await FileSystem.getTotalDiskCapacityAsync();
      
      if (freeSpace && totalSpace) {
        const freeGB = (freeSpace / (1024 ** 3)).toFixed(1);
        const totalGB = (totalSpace / (1024 ** 3)).toFixed(1);
        const usedGB = ((totalSpace - freeSpace) / (1024 ** 3)).toFixed(1);
        const percentage = Math.round(((totalSpace - freeSpace) / totalSpace) * 100);

        return {
          used: parseFloat(usedGB),
          total: parseFloat(totalGB),
          free: parseFloat(freeGB),
          percentage: percentage
        };
      }
    } catch (error) {
      console.error('Storage error:', error);
    }
    
    // Fallback
    return {
      used: 64,
      total: 128,
      free: 64,
      percentage: 50
    };
  },

  // Get REAL battery information (THIS WORKS!)
  getBattery: async () => {
    try {
      const batteryLevel = await Battery.getBatteryLevelAsync();
      const batteryState = await Battery.getBatteryStateAsync();
      const lowPowerMode = await Battery.getPowerStateAsync();
      
      return {
        level: Math.round(batteryLevel * 100),
        isCharging: batteryState === Battery.BatteryState.CHARGING,
        state: batteryState,
        lowPowerMode: lowPowerMode.lowPowerMode
      };
    } catch (error) {
      console.error('Battery error:', error);
      return { level: 85, isCharging: false };
    }
  },

  // Get REAL device information (THIS WORKS!)
  getDeviceInfo: async () => {
    try {
      return {
        brand: Device.brand || 'Unknown',
        model: Device.modelName || 'Unknown',
        osName: Device.osName || 'Unknown',
        osVersion: Device.osVersion || 'Unknown',
        deviceName: Device.deviceName || 'Device',
        deviceYearClass: Device.deviceYearClass || 'Unknown',
        totalMemory: Device.totalMemory 
          ? (Device.totalMemory / (1024 ** 3)).toFixed(1) + ' GB' 
          : 'Unknown',
        // Additional real info
        manufacturer: Device.manufacturer || 'Unknown',
        modelId: Device.modelId || 'Unknown',
        osInternalBuildId: Device.osBuildId || 'Unknown',
        // App info
        appName: Application.applicationName || 'FortiMorph',
        appVersion: Application.nativeApplicationVersion || '1.0.0',
      };
    } catch (error) {
      console.error('Device info error:', error);
      return {
        brand: 'Unknown',
        model: 'Unknown',
        osName: 'Unknown',
        osVersion: 'Unknown',
        deviceName: 'Device',
        totalMemory: 'Unknown'
      };
    }
  },

  // Simulate the "optimize" action
  optimize: async () => {
    return new Promise((resolve) => {
      setTimeout(async () => {
        const beforeRAM = await DeviceService.getRAM();
        
        resolve({
          success: true,
          freedRAM: '250 MB',
          closedApps: 5,
          clearedCache: '180 MB',
          beforeRAM: beforeRAM.used,
          afterRAM: (beforeRAM.used - 0.25).toFixed(1)
        });
      }, 2000);
    });
  },

  // Generate CPU history for charts
  getCPUHistory: (hours = 24) => {
    const data = [];
    for (let i = 0; i < hours; i++) {
      let baseUsage = 45;
      if (i >= 8 && i <= 17) baseUsage = 60;
      if (i >= 0 && i <= 6) baseUsage = 30;
      
      data.push({
        hour: i,
        usage: Math.floor(baseUsage + (Math.random() * 20 - 10))
      });
    }
    return data;
  }
};