import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { supabase } from '../supabase.js';
import { useRouter } from 'expo-router';
type ProductCardProps = {
  id: string;
  title: string;
  price: string;
  category: string;
  imageUrl: string;
  onProductChange: () => void;
};
export function ProductCard({ id, title, price, imageUrl, category, onProductChange }: ProductCardProps) {
  const router = useRouter();
  async function deleteProduct() {
    await supabase.from('products').delete().eq("id", id)
    onProductChange();
  }
  async function addToCart() {
    await supabase.from('cart').insert({ title: title, price: price, imageurl: imageUrl, category: category })
  }
  return (
    <>
      <TouchableOpacity style={styles.card} onPress={() => router.push(`/product/${id}` as any)} activeOpacity={0.9}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: imageUrl }} style={styles.image} />
          <Text style={styles.badge}>{category}</Text>
          <TouchableOpacity style={styles.deleteButton} onPress={deleteProduct}>
            <Text style={styles.deletebuttontext}>Delete</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>{title}</Text>
          <Text style={styles.price}>₹{price}</Text>
          <TouchableOpacity style={styles.button} onPress={addToCart}>
            <Text style={styles.buttonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 8,
    margin: 12,
    borderWidth: 2,
    borderColor: "#334155",
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    width: 150,
    overflow: 'hidden'
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: '1/1',
    backgroundColor: 'white',
    display: 'flex',
    justifyContent: 'center',
    marginBottom: 10,
    alignItems: 'center',
  },
  image: {
    width: '85%',
    height: '85%',
    objectFit: 'contain',
  },
  badge: {
    position: 'absolute',
    top: 3,
    left: 3,
    backgroundColor: '#111827',
    color: 'white',
    paddingHorizontal: 4,
    paddingVertical: 2,
    fontSize: 10,
    borderRadius: 4,
  },
  info: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: 500,
    marginBottom: 4,
    margin: 0,
    textAlign: 'center',
    color: '#F9FAFB',
  },
  price: {
    fontSize: 14,
    fontWeight: 600,
    color: '#7C3AED',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#7C3AED',
    padding: 8,
    borderRadius: 15,
    alignItems: 'center',
    width: '90%',
    borderWidth: 2,
    borderColor: "#5e33a7ff",
    marginBottom: 5
  },
  buttonText: {
    color: '#F9FAFB',
    fontWeight: '900',
  },
  deleteButton: {
    position: 'absolute',
    top: 3,
    right: 3,
    backgroundColor: 'red',
    fontWeight: 600,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    textTransform: 'uppercase',
    borderWidth: 1,
    borderColor: 'red',
  },
  deletebuttontext: {
    color: 'white',
    fontSize: 10,
    fontWeight: 600,
    textTransform: 'uppercase',
    width: 40
  }
});