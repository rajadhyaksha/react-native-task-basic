

import React from 'react';
import { Text, View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const product = [
  {
    name: 'samsung',
    color: 'black',
    proce: 100,
  },
  {
    name: 'apple',
    color: 'white',
    proce: 10000,
  },
];

const Dashboard = ({ navigation }) => {
  const handleOptimizedListTask = () => {
    navigation.navigate('OptimizedList');
  };

  const handleCartSystemTask = () => {
    navigation.navigate('ProductList');
  };

  const handleOfflineSupportTask = () => {
    navigation.navigate('OfflineSupport');
  };

  const handleSecureStorageTask = () => {
    navigation.navigate('SecureStorage');
  };

  const handleDeepLinkingTask = () => {
    navigation.navigate('DeepLinking');
  };

  const handleNativeModuleTask = () => {
    navigation.navigate('NativeModule');
  };

  return (
    <ScrollView>
    <View style={styles.container}>

      <View style={styles.taskContainer}>
        <Text style={styles.title}>Tasks</Text>

        <TouchableOpacity
          style={styles.taskButton}
          onPress={handleOptimizedListTask}
        >
          <Text style={styles.taskTitle}>1. Optimized Large List</Text>
          <Text style={styles.taskDescription}>
            pagination/infinite scroll
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.taskButton}
          onPress={handleCartSystemTask}
        >
          <Text style={styles.taskTitle}>2. Global State (Cart System)</Text>
          <Text style={styles.taskDescription}>
            Implement a cart using Redux
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.taskButton}
          onPress={handleOfflineSupportTask}
        >
          <Text style={styles.taskTitle}>3. Offline Support</Text>
          <Text style={styles.taskDescription}>
            Fetch data from: https://jsonplaceholder.typicode.com/users{'\n'}
            Store it in AsyncStorage/MMKV.{'\n'}
            If offline, load cached data instead.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.taskButton}
          onPress={handleSecureStorageTask}
        >
          <Text style={styles.taskTitle}>4. Secure Token Storage</Text>
          <Text style={styles.taskDescription}>
            Store a dummy auth token in Secure Storage   
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.taskButton}
          onPress={handleDeepLinkingTask}
        >
          <Text style={styles.taskTitle}>5. Deep Linking</Text>
          <Text style={styles.taskDescription}>
            Configure deep linking with React Navigation.{'\n'}
            Opening myapp://user/1 should open a User Details Screen with user ID = 1.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.taskButton}
          onPress={handleNativeModuleTask}
        >
          <Text style={styles.taskTitle}>6. Native Module Concept</Text>
          <Text style={styles.taskDescription}>
            Create a simple native module that returns device OS version.{'\n'}
            Display it inside the React Native app.
          </Text>
        </TouchableOpacity>
      </View>

    </View>
    </ScrollView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  taskContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  taskButton: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 15,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 10,
  },
  taskDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
