import { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { supabase } from '../supabase';

type Product = {
  id: string;
  title: string;
  price: string;
  category: string;
  imageUrl: string;
};

export default function ProductPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  async function fetchProduct() {
    try {
      const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
      if (data) {
        setProduct({
          id: data.id,
          title: data.title,
          price: data.price,
          imageUrl: data.imageurl,
          category: data.category
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function addToCart() {
    if (!product) return;
    await supabase.from('cart').insert({
      title: product.title,
      price: product.price,
      imageurl: product.imageUrl,
      category: product.category
    });
    Alert.alert("Success", "Added to cart!");
  }

  async function buyNow() {
    if (!product) return;
    await supabase.from('cart').insert({
      title: product.title,
      price: product.price,
      imageurl: product.imageUrl,
      category: product.category
    });
    router.push('/(tabs)/cart');
  }

  if (loading || !product) {
    return (
      <View style={styles.loadingContainer}>
        <Stack.Screen options={{ title: 'Loading...' }} />
        <ActivityIndicator size="large" color="#7C3AED" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: `${product.category} / ${product.title}` }} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.imageUrl }} style={styles.image} />
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.breadcrumb}>{product.category} › {product.title}</Text>
          <Text style={styles.title}>{product.title}</Text>
          <View style={styles.divider} />

          <Text style={styles.price}>₹{product.price}</Text>

          <View style={styles.buyBox}>
            <Text style={styles.deliveryInfo}>FREE delivery <Text style={{ fontWeight: 'bold' }}>Tomorrow</Text>.</Text>

            <View style={styles.quantityContainer}>
              <Text style={styles.quantityLabel}>Quantity:</Text>
              <View style={styles.quantityValue}>
                <Text style={styles.quantityText}>1</Text>
              </View>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.addToCartButton} onPress={addToCart}>
                <Text style={styles.addToCartText}>Add to Cart</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.buyNowButton} onPress={buyNow}>
                <Text style={styles.buyNowText}>Buy Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
  },
  detailsContainer: {
    padding: 16,
  },
  breadcrumb: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#334155',
    marginVertical: 16,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#7C3AED',
    marginBottom: 24,
  },
  buyBox: {
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  deliveryInfo: {
    color: '#F8FAFC',
    fontSize: 16,
    marginBottom: 16,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  quantityLabel: {
    color: '#94A3B8',
    fontSize: 16,
    marginRight: 8,
  },
  quantityValue: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  quantityText: {
    color: '#F8FAFC',
    fontSize: 16,
  },
  actionButtons: {
    gap: 12,
  },
  addToCartButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
  },
  addToCartText: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buyNowButton: {
    backgroundColor: 'orange',
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
    borderColor: "orange",
    borderWidth: 1,
    shadowColor: "orange",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buyNowText: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
