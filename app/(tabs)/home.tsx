import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { supabase } from '../supabase';
type Product = {
  id: string,
  title: string,
  price: string,
  category: string,
  imageurl: string,
}
export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);
  async function fetchProducts() {
    const { data } = await supabase.from("products").select("*");
    setProducts(data ?? []);
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <SearchBar />
      <View style={styles.productsContainer}>
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-evenly' }}
          renderItem={({ item }) => (
            <View>
              <ProductCard
                id={item.id}
                title={item.title}
                price={item.price}
                category={item.category}
                imageUrl={item.imageurl}
                onProductChange={fetchProducts}
              />
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  )
}
const styles = StyleSheet.create({
  productsContainer: {
    flex: 1,
    marginBottom: 16,
  }
});
