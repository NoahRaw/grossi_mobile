import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useCart } from '@/contexts/CartContext';
import { useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function CartScreen() {
  const { cartItems, removeFromCart, clearCart, increaseQuantity, decreaseQuantity } = useCart();
  const [message, setMessage] = useState<string | null>(null);

  // Fonction pour afficher un message temporaire
  const showMessage = (text: string) => {
    setMessage(text);
    setTimeout(() => setMessage(null), 2000); // disparaît après 2s
  };

  const handleIncrease = (id: string, nom: string) => {
    increaseQuantity(id);
    showMessage(`${nom} ajouté au panier !`);
  };

  const handleDecrease = (id: string) => {
    decreaseQuantity(id);
  };

  const renderCartItem = ({ item }: { item: typeof cartItems[0] }) => (
    <ThemedView style={styles.cartItem}>
      <ThemedText type="subtitle">{item.nom}</ThemedText>
      <ThemedText type="default">
        MGA {item.prixActuel.toFixed(2)}
      </ThemedText>

      <View style={styles.quantityContainer}>
        <TouchableOpacity
          style={styles.quantityButton}
          onPress={() => handleDecrease(item.id)}
        >
          <ThemedText type="defaultSemiBold">-</ThemedText>
        </TouchableOpacity>

        <ThemedText type="default" style={styles.quantityText}>
          {item.quantity}
        </ThemedText>

        <TouchableOpacity
          style={styles.quantityButton}
          onPress={() => handleIncrease(item.id, item.nom)}
        >
          <ThemedText type="defaultSemiBold">+</ThemedText>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => removeFromCart(item.id)}
      >
        <ThemedText type="defaultSemiBold">Supprimer</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.prixActuel * item.quantity,
    0
  );

  return (
    <>
      {message && (
        <ThemedView style={styles.messageContainer}>
          <ThemedText type="defaultSemiBold">{message}</ThemedText>
        </ThemedView>
      )}

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={renderCartItem}
        contentContainerStyle={styles.listContainer}
      />

      <ThemedView style={styles.totalContainer}>
        <ThemedText type="subtitle">Total: MGA {totalPrice.toFixed(2)}</ThemedText>
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={clearCart}
        >
          <ThemedText type="defaultSemiBold">Passer à la caisse</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 16,
  },
  cartItem: {
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  quantityButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#ccc',
    alignItems: 'center',
  },
  quantityText: {
    fontSize: 16,
    minWidth: 30,
    textAlign: 'center',
  },
  removeButton: {
    marginTop: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#e53935',
    alignItems: 'center',
  },
  totalContainer: {
    padding: 16,
    alignItems: 'center',
    gap: 12,
  },
  checkoutButton: {
    backgroundColor: '#4caf50',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  messageContainer: {
    backgroundColor: '#4caf50',
    padding: 10,
    margin: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
});
