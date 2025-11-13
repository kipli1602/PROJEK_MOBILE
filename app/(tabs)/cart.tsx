// file: app/(tabs)/cart.tsx

import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'expo-router';

const CartScreen = () => {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, totalItems } = useCart();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
            <FontAwesome name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <View>
            <Text style={styles.headerTitle}>Shopping Cart</Text>
            <Text style={styles.headerSubtitle}>{totalItems} items</Text>
        </View>
        <View style={{ width: 24 }} /> 
      </View>

      {/* Daftar Item Keranjang */}
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<View style={styles.emptyContainer}><Text>Keranjang Anda kosong.</Text></View>}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
            </View>
            <View style={styles.quantityControl}>
              <TouchableOpacity onPress={() => decreaseQuantity(item.id)} style={styles.quantityButton}>
                <FontAwesome name="minus" size={16} color="#6A5AE0" />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{item.quantity}</Text>
              <TouchableOpacity onPress={() => increaseQuantity(item.id)} style={styles.quantityButton}>
                <FontAwesome name="plus" size={16} color="#6A5AE0" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.removeButton}>
              <FontAwesome name="times" size={20} color="#E91E63" />
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ padding: 20 }}
      />

      {/* Tombol Checkout */}
      {cart.length > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.checkoutButton}>
            <Text style={styles.checkoutButtonText}>Proceed to Booking ({totalItems} items)</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F8' },
  header: { backgroundColor: '#6A5AE0', paddingVertical: 20, paddingHorizontal: 20, paddingTop: 50, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white', textAlign: 'center' },
  headerSubtitle: { color: 'rgba(255,255,255,0.8)', textAlign: 'center' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 },
  cartItem: { flexDirection: 'row', backgroundColor: 'white', padding: 15, borderRadius: 16, marginBottom: 15, alignItems: 'center', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 4 },
  itemInfo: { flex: 1, marginRight: 10 },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  itemDesc: { fontSize: 14, color: '#888' },
  quantityControl: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F4F6F8', borderRadius: 20 },
  quantityButton: { padding: 10 },
  quantityText: { fontSize: 16, fontWeight: 'bold', marginHorizontal: 15 },
  removeButton: { marginLeft: 15, padding: 5 },
  footer: { padding: 20, borderTopWidth: 1, borderColor: '#eee', backgroundColor: 'white' },
  checkoutButton: { backgroundColor: '#6A5AE0', paddingVertical: 18, borderRadius: 16, alignItems: 'center' },
  checkoutButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});

export default CartScreen;