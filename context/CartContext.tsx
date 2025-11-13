// file: context/CartContext.tsx (Versi Final Diperbaiki)

import React, { createContext, useState, useContext, ReactNode } from 'react';
import Toast from 'react-native-toast-message';

// Tipe Equipment diekspor dari sini
export type Equipment = {
  id: string;
  name: string;
  quantity_available: number;
  image_url: string | null;
  description?: string | null;
  status?: string;
};

type CartItem = Equipment & {
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: Equipment) => void;
  removeFromCart: (itemId: string) => void;
  increaseQuantity: (itemId: string) => void;
  decreaseQuantity: (itemId: string) => void;
  totalItems: number;

  snackbar: { visible: boolean; message: string };
  hideSnackbar: () => void;
};


const CartContext = createContext<CartContextType | undefined>(undefined);


export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [snackbar, setSnackbar] = useState({ visible: false, message: '' });

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const showSnackbar = (message: string) => {
    setSnackbar({ visible: true, message });
  };
  const hideSnackbar = () => {
    setSnackbar({ visible: false, message: '' });
  };

  const addToCart = (itemToAdd: Equipment) => {
    const existingItem = cart.find((item) => item.id === itemToAdd.id);
    const currentQtyInCart = existingItem ? existingItem.quantity : 0;

    if (currentQtyInCart >= itemToAdd.quantity_available) {
      Toast.show({ type: 'error', text1: 'Stok Tidak Cukup', text2: `Stok untuk ${itemToAdd.name} sudah habis.` });
      return;
    }
    if (totalItems >= 10) {
      showSnackbar("Batas maksimal peminjaman adalah 10 barang.");
      return;
    }
    setCart((prevCart) => {
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === itemToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...itemToAdd, quantity: 1 }];
    });
  };

  const increaseQuantity = (itemId: string) => {
    const itemToIncrease = cart.find((item) => item.id === itemId);
    if (!itemToIncrease) return;
    if (itemToIncrease.quantity >= itemToIncrease.quantity_available) {
      Toast.show({ type: 'error', text1: 'Stok Tidak Cukup', text2: `Stok untuk ${itemToIncrease.name} sudah maksimal.` });
      return;
    }
    if (totalItems >= 10) {
      showSnackbar("Anda sudah mencapai batas kuantitas maksimal.");
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  };
  
  const decreaseQuantity = (itemId: string) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, totalItems, snackbar, hideSnackbar }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};