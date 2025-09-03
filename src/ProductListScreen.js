import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addToCard, removeFromCard } from './action';

const mockProducts = [
  {
    id: '1',
    name: 'Samsung Galaxy S23',
    color: 'black',
    proce: 899,
    description: 'Latest Samsung smartphone with advanced camera',
  },
  {
    id: '2',
    name: 'iPhone 15 Pro',
    color: 'white',
    proce: 1099,
    description: 'Apple\'s flagship phone with titanium design',
  },
  {
    id: '3',
    name: 'MacBook Air M2',
    color: 'silver',
    proce: 1199,
    description: 'Lightweight laptop with M2 chip',
  },
  {
    id: '4',
    name: 'AirPods Pro',
    color: 'white',
    proce: 249,
    description: 'Wireless earbuds with noise cancellation',
  },
  {
    id: '5',
    name: 'iPad Pro 11"',
    color: 'space gray',
    proce: 799,
    description: 'Professional tablet for creative work',
  },
  {
    id: '6',
    name: 'Apple Watch Series 9',
    color: 'midnight',
    proce: 399,
    description: 'Smart watch with health tracking',
  },
  {
    id: '7',
    name: 'Sony WH-1000XM5',
    color: 'black',
    proce: 399,
    description: 'Premium noise-canceling headphones',
  },
  {
    id: '8',
    name: 'Dell XPS 13',
    color: 'platinum',
    proce: 999,
    description: 'Compact laptop with InfinityEdge display',
  },
];

const ProductListScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.reducer.items);
  const totalCount = useSelector((state) => state.reducer.totalCount);

  const isInCart = (productId) => {
    return cartItems.some(item => item.id === productId);
  };

  const getCartQuantity = (productId) => {
    const item = cartItems.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };

  const handleAddToCart = (product) => {
    dispatch(addToCard(product));
    Alert.alert('Success', `${product.name} added to cart!`);
  };

  const handleRemoveFromCart = (productId) => {
    dispatch(removeFromCard(productId));
  };

  const navigateToCart = () => {
    navigation.navigate('Cart');
  };

  const renderProduct = ({ item }) => {
    const inCart = isInCart(item.id);
    const quantity = getCartQuantity(item.id);

    return (
      <View style={styles.productCard}>
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productDescription}>{item.description}</Text>
          <View style={styles.productDetails}>
            <Text style={styles.productColor}>Color: {item.color}</Text>
            <Text style={styles.productPrice}>${item.proce}</Text>
          </View>
        </View>
        
        <View style={styles.cartActions}>
          {inCart ? (
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => handleRemoveFromCart(item.id)}
              >
                <Text style={styles.quantityButtonText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => handleAddToCart(item)}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => handleAddToCart(item)}
            >
              <Text style={styles.addButtonText}>Add to Cart</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Products</Text>
        <TouchableOpacity
          style={styles.cartButton}
          onPress={navigateToCart}
        >
          <Text style={styles.cartButtonText}>Cart ({totalCount})</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={mockProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  cartButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  cartButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  listContainer: {
    padding: 10,
  },
  productCard: {
    backgroundColor: '#fff',
    marginBottom: 15,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
  },
  productInfo: {
    marginBottom: 12,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  productDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productColor: {
    fontSize: 12,
    color: '#888',
    textTransform: 'capitalize',
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  cartActions: {
    alignItems: 'flex-end',
  },
  addButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 6,
    overflow: 'hidden',
  },
  quantityButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 12,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  quantityText: {
    paddingHorizontal: 16,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default ProductListScreen;