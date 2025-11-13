// file: components/EquipmentCard.tsx

import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useCart, Equipment } from '@/context/CartContext'; 

interface EquipmentCardProps {
  item: Equipment;
}

const EquipmentCard: React.FC<EquipmentCardProps> = ({ item }) => {
  const { cart, addToCart } = useCart(); // Ambil 'cart' dan 'addToCart'

  const itemInCart = cart.find(cartItem => cartItem.id === item.id);
  const displayAvailability = item.quantity_available - (itemInCart ? itemInCart.quantity : 0);

  const imageUrl = item.image_url ? item.image_url : 'https://via.placeholder.com/150/E0F2F1/00796B?text=No+Image';

  return (
    <View style={styles.card}>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <Text style={styles.title} numberOfLines={2}>{item.name}</Text>
      <View style={styles.tag}>
        <Text style={styles.tagText}>Available: {displayAvailability}</Text>
      </View>
      
      <TouchableOpacity 
        style={[styles.button, displayAvailability <= 0 && styles.buttonDisabled]} 
        onPress={() => addToCart(item)}
        disabled={displayAvailability <= 0}
      >
        <Text style={styles.buttonText}>
          {displayAvailability > 0 ? 'Add To Cart' : 'Out of Stock'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: 100,
    alignSelf: 'center',
    resizeMode: 'contain',
    marginBottom: 15,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    height: 40, // Beri tinggi tetap agar layout rapi
  },
  tag: {
    backgroundColor: '#E0F2F1',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  tagText: {
    color: '#00796B',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#00C896',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 'auto', // Mendorong tombol ke bawah
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  buttonDisabled: {
    backgroundColor: '#BDBDBD', // Warna abu-abu
  },
});

export default EquipmentCard;