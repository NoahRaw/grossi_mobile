import React, { createContext, ReactNode, useContext, useState } from 'react';
import Toast from 'react-native-toast-message';

type Product = { id: string; nom: string; prixActuel: number; image?: string };
type CartItem = Product & { quantity: number };

type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
  setCartItems(prev => {
    const existing = prev.find(item => item.id === product.id);
    if (existing) {
      Toast.show({
        type: 'success',
        text1: `${product.nom} ajouté au panier`,
      });
      return prev.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    }
    Toast.show({
      type: 'success',
      text1: `${product.nom} ajouté au panier`,
    });
    return [...prev, { ...product, quantity: 1 }];
  });
};

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => setCartItems([]);

  const increaseQuantity = (productId: string) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (productId: string) => {
    setCartItems(prev =>
      prev
        .map(item =>
          item.id === productId
            ? { ...item, quantity: Math.max(item.quantity - 1, 1) } // Minimum 1
            : item
        )
    );
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart, increaseQuantity, decreaseQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}