import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from 'react-redux';
import store from './src/store';

import Dashboard from './src/Dashboard';
import OptimizedListScreen from './src/OptimizedListScreen';
import ProductListScreen from './src/ProductListScreen';
import CartScreen from './src/CartScreen';
import OfflineSupportScreen from './src/OfflineSupportScreen';
import SecureStorageScreen from './src/SecureStorageScreen';
import DeepLinkingScreen from './src/DeepLinkingScreen';
import UserDetailsScreen from './src/UserDetailsScreen';
import NativeModuleScreen from './src/NativeModuleScreen';

const Stack = createNativeStackNavigator();

const App = () => {

  const linking = {
    prefixes: ['myapp://'],
    config: {
      screens: {
        UserDetails: 'user/:userId',
      },
    },
  };

  return (
    <Provider store={store}>
      <NavigationContainer linking={linking}>
        <Stack.Navigator>
          <Stack.Screen name="Dashboard" component={Dashboard} />
          <Stack.Screen name="OptimizedList" component={OptimizedListScreen} />
          <Stack.Screen name="ProductList" component={ProductListScreen} />
          <Stack.Screen name="Cart" component={CartScreen} />
          <Stack.Screen name="OfflineSupport" component={OfflineSupportScreen} />
          <Stack.Screen name="SecureStorage" component={SecureStorageScreen} />
          <Stack.Screen name="DeepLinking" component={DeepLinkingScreen} />
          <Stack.Screen name="UserDetails" component={UserDetailsScreen} />
          <Stack.Screen name="NativeModule" component={NativeModuleScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}

export default App;
