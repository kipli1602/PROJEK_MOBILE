// file: app/(tabs)/_layout.tsx (Versi Final dengan Perbaikan Tipe Props)

import React from 'react';
import { Text, View } from 'react-native';
import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { CartProvider, useCart } from '@/context/CartContext';
import { PaperProvider, Snackbar } from 'react-native-paper';

// --- PERUBAHAN DI SINI: Import tipe data untuk props ---
import Toast, { BaseToast, ErrorToast, BaseToastProps } from 'react-native-toast-message';

// Konfigurasi untuk tampilan custom Toast
const toastConfig = {
  /*
    Override tipe 'success'. Sekarang props diberi tipe BaseToastProps.
  */
  success: (props: BaseToastProps) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: '#69C779', height: 70 }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 16,
        fontWeight: 'bold'
      }}
      text2Style={{
        fontSize: 14
      }}
    />
  ),

error: (props: BaseToastProps) => (
    <ErrorToast
      {...props}
      style={{ borderLeftColor: '#bd0000ff', height: 70 }}
      text1Style={{
        fontSize: 16,
        fontWeight: 'bold'
      }}
      text2Style={{
        fontSize: 14
      }}
    />
  ),
};

// --- Komponen Internal untuk Menampilkan UI ---
function AppTabsLayout() {
  const { snackbar, hideSnackbar } = useCart();

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#6A5AE0',
        }}
      >
        <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />, headerShown: false }} />
        <Tabs.Screen name="cart" options={{ title: 'Cart', tabBarIcon: ({ color }) => <FontAwesome size={28} name="shopping-cart" color={color} />, headerShown: false }} />
        <Tabs.Screen name="profile" options={{ title: 'Profile', headerShown: true, tabBarIcon: ({ color }) => <FontAwesome size={28} name="user" color={color} /> }} />
      </Tabs>

      <Snackbar
        visible={snackbar.visible}
        onDismiss={hideSnackbar}
        action={{ label: 'Tutup', onPress: hideSnackbar, textColor: 'white' }}
        style={{ backgroundColor: '#6A5AE0', marginBottom: 50 }}
      >
        <Text style={{ color: 'white' }}>{snackbar.message}</Text>
      </Snackbar>

      <Toast config={toastConfig} />
    </>
  );
}

// --- Komponen Utama yang Diekspor ---
export default function TabLayout() {
  return (
    <PaperProvider>
      <CartProvider>
        <AppTabsLayout />
      </CartProvider>
    </PaperProvider>
  );
}