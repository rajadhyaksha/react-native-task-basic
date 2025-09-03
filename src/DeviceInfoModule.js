import { NativeModules } from 'react-native';

const { DeviceInfoModule } = NativeModules;

class DeviceInfoAPI {
  
  // Get complete device information
  static async getDeviceInfo() {
    try {
      if (DeviceInfoModule) {
        return await DeviceInfoModule.getDeviceInfo();
      } else {
        throw new Error('DeviceInfoModule is not available');
      }
    } catch (error) {
      console.error('Error getting device info:', error);
      throw error;
    }
  }

  // Get OS version only
  static async getOSVersion() {
    try {
      if (DeviceInfoModule) {
        return await DeviceInfoModule.getOSVersion();
      } else {
        throw new Error('DeviceInfoModule is not available');
      }
    } catch (error) {
      console.error('Error getting OS version:', error);
      throw error;
    }
  }

  // Get API level
  static async getApiLevel() {
    try {
      if (DeviceInfoModule) {
        return await DeviceInfoModule.getApiLevel();
      } else {
        throw new Error('DeviceInfoModule is not available');
      }
    } catch (error) {
      console.error('Error getting API level:', error);
      throw error;
    }
  }

  // Get device name
  static async getDeviceName() {
    try {
      if (DeviceInfoModule) {
        return await DeviceInfoModule.getDeviceName();
      } else {
        throw new Error('DeviceInfoModule is not available');
      }
    } catch (error) {
      console.error('Error getting device name:', error);
      throw error;
    }
  }

  // Check if native module is available
  static isAvailable() {
    return DeviceInfoModule != null;
  }
}

export default DeviceInfoAPI;