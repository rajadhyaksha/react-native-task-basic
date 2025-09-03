import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import DeviceInfoAPI from './DeviceInfoModule';

const NativeModuleScreen = () => {
  const [deviceInfo, setDeviceInfo] = useState('');

  const getDeviceInfo = async () => {
    try {
      const info = await DeviceInfoAPI.getDeviceInfo();
      setDeviceInfo(JSON.stringify(info, null, 2));
    } catch (error) {
      setDeviceInfo('Error: ' + error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Native Module Test</Text>
      
      <TouchableOpacity style={styles.button} onPress={getDeviceInfo}>
        <Text style={styles.buttonText}>Get Device Info</Text>
      </TouchableOpacity>

      <Text style={styles.info}>{deviceInfo}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
  },
  button: {
    backgroundColor: 'blue',
    padding: 15,
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
  },
  info: {
    fontSize: 12,
  },
});

export default NativeModuleScreen;