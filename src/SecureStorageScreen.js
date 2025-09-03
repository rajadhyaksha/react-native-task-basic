import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import * as Keychain from 'react-native-keychain';

const SecureStorageScreen = () => {
  const [token, setToken] = useState('');
  const [inputValue, setInputValue] = useState('');

  const saveToken = async () => {
    try {
      await Keychain.setInternetCredentials('MyApp', 'token', inputValue);
      setInputValue('');
      alert('Token saved');
    } catch (error) {
      alert('Error saving token');
    }
  };

  const loadToken = async () => {
    try {
      const credentials = await Keychain.getInternetCredentials('MyApp');
      if (credentials) {
        setToken(credentials.password);
      } else {
        setToken('No token found');
      }
    } catch (error) {
      setToken('Error loading token');
    }
  };

  const deleteToken = async () => {
    try {
      await Keychain.resetInternetCredentials('MyApp');
      setToken('');
      alert('Token deleted');
    } catch (error) {
      alert('Error deleting token');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Secure Storage Test</Text>
      
      <TextInput
        style={styles.input}
        value={inputValue}
        onChangeText={setInputValue}
        placeholder="Enter token to save"
      />

      <TouchableOpacity style={styles.button} onPress={saveToken}>
        <Text style={styles.buttonText}>Save Token</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={loadToken}>
        <Text style={styles.buttonText}>Load Token</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={deleteToken}>
        <Text style={styles.buttonText}>Delete Token</Text>
      </TouchableOpacity>

      <Text style={styles.token}>{token}</Text>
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
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: 'blue',
    padding: 15,
    marginBottom: 10,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
  },
  token: {
    marginTop: 20,
    fontSize: 14,
  },
});

export default SecureStorageScreen;