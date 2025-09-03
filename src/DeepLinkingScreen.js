import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
  Linking,
} from 'react-native';

const DeepLinkingScreen = ({ navigation }) => {
  const [userId, setUserId] = useState('1');

  useEffect(() => {
    const checkInitialURL = async () => {
      const url = await Linking.getInitialURL();
      if (url) {
        handleDeepLink(url);
      }
    };
    
    checkInitialURL();
    
    const subscription = Linking.addEventListener('url', (event) => {
      handleDeepLink(event.url);
    });

    return () => subscription?.remove();
  }, []);

  const handleDeepLink = (url) => {
    const match = url.match(/myapp:\/\/user\/(\d+)/);
    
    if (match) {
      const userIdFromUrl = match[1];
      navigation.navigate('UserDetails', { userId: userIdFromUrl });
    } else {
      Alert.alert('Invalid link', 'URL format should be: myapp://user/[number]');
    }
  };

  const openUser = () => {
    if (!userId) {
      Alert.alert('Error', 'Enter a user ID');
      return;
    }
    navigation.navigate('UserDetails', { userId });
  };

  const testLink = () => {
    Alert.alert('Test Link', `myapp://user/${userId}`, [
      { text: 'Cancel' },
      { text: 'Open', onPress: openUser }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Deep Linking Test</Text>
      
      <View style={styles.section}>
        <Text>Enter User ID:</Text>
        <TextInput
          style={styles.input}
          value={userId}
          onChangeText={setUserId}
          placeholder="1"
          keyboardType="numeric"
        />
        
        <TouchableOpacity style={styles.button} onPress={openUser}>
          <Text style={styles.buttonText}>Open User</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.testButton} onPress={testLink}>
          <Text style={styles.buttonText}>Test Deep Link</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Test</Text>
        <View style={styles.quickButtons}>
          {[1, 2, 3, 5, 10].map((id) => (
            <TouchableOpacity
              key={id}
              style={styles.quickButton}
              onPress={() => navigation.navigate('UserDetails', { userId: id.toString() })}
            >
              <Text>{id}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.infoTitle}>Info</Text>
        <Text>• URL scheme: myapp://</Text>
        <Text>• Pattern: myapp://user/[number]</Text>
        <Text>• Test with ADB: adb shell am start -W -a android.intent.action.VIEW -d "myapp://user/123" com.test</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  section: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10,
  },
  testButton: {
    backgroundColor: '#34C759',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  quickButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  quickButton: {
    backgroundColor: '#e0e0e0',
    padding: 10,
    borderRadius: 5,
    margin: 5,
    minWidth: 40,
    alignItems: 'center',
  },
  info: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});

export default DeepLinkingScreen;