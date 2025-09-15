import axios from 'axios';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useCart } from '@/contexts/CartContext'; // <-- hook du contexte

type Product = {
  id: string;
  nom: string;
  prixActuel: number;
  image: string;
};

type CartItem = Product & { quantity: number };

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart(); 

  // Appel API Spring Boot pour récupérer les produits
  useEffect(() => {
    axios
      .get('http://localhost:8080/api/products') // Remplace par ton URL Spring Boot
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const renderProduct = ({ item }: { item: Product }) => (
    <ThemedView style={styles.productCard}>
      <Image
        source={{ uri: item.image }}
        style={styles.productImage}
        contentFit="contain"
      />
      <ThemedText type="title" style={styles.productName}>
        {item.nom}
      </ThemedText>
      <ThemedText type="subtitle" style={styles.productPrice}>
        MGA {item.prixActuel}
      </ThemedText>

      <TouchableOpacity style={styles.detailButton}>
        <ThemedText type="defaultSemiBold" style={styles.buttonText}>
          Voir détail
        </ThemedText>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => addToCart({ ...item, quantity: 1 } as CartItem)}
      >
        <ThemedText type="defaultSemiBold" style={styles.buttonText}>
          Ajouter au panier
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );

  if (loading) {
    return <></>;
  }

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={renderProduct}
      contentContainerStyle={styles.listContainer}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    padding: 16,
    gap: 16,
  },
  productCard: {
    padding: 20,
    borderRadius: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: 'center',
  },
  productImage: {
    width: 120,
    height: 120,
    marginBottom: 12,
  },
  productName: {
    fontSize: 18,
  },
  productPrice: {
    fontSize: 16,
  },
  detailButton: {
    marginTop: 8,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#007bff',
    alignItems: 'center',
    width: '100%',
  },
  addButton: {
    marginTop: 8,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#4caf50',
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});