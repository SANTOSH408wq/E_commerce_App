import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../supabase';
import { ProductCard } from '../components/ProductCard';

const CATEGORIES = ['Smartphone', 'Laptops', 'Earbuds', 'Tablets'];
type Product = {
    id: string,
    title: string,
    price: string,
    category: string,
    imageurl: string,
}
export default function Category() {
    const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
    const [products, setProducts] = useState<Product[]>([]);

    async function fetchProducts() {
        const { data } = await supabase.from("products").select("*").eq("category", selectedCategory);
        setProducts(data ?? []);
    }

    useEffect(() => {
        fetchProducts();
    }, [selectedCategory]);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.contentContainer}>
                
                {/* Horizontal Navbar */}
                <View style={styles.navbar}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.navbarScroll}>
                        {CATEGORIES.map((category) => (
                            <TouchableOpacity
                                key={category}
                                style={[
                                    styles.categoryButton,
                                    selectedCategory === category && styles.selectedCategoryButton
                                ]}
                                onPress={() => setSelectedCategory(category)}
                            >
                                <Text
                                    style={[
                                        styles.categoryText,
                                        selectedCategory === category && styles.selectedCategoryText
                                    ]}
                                >
                                    {category}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Main Content Area */}
                <View style={styles.mainArea}>
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>{selectedCategory}</Text>
                    </View>

                    <FlatList
                        contentContainerStyle={styles.scrollContent}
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
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
    },
    contentContainer: {
        flex: 1,
        flexDirection: 'column',
    },
    navbar: {
        backgroundColor: '#1e1e1e',
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    navbarScroll: {
        paddingVertical: 14,
        paddingHorizontal: 16,
        gap: 12,
    },
    categoryButton: {
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 24,
        backgroundColor: '#2c2c2c',
        borderWidth: 1,
        borderColor: '#333',
        marginRight: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectedCategoryButton: {
        backgroundColor: '#7C3AED',
        borderColor: '#7C3AED',
        shadowColor: '#7C3AED',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 4,
    },
    categoryText: {
        color: '#aaa',
        fontSize: 14,
        fontWeight: '600',
    },
    selectedCategoryText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    mainArea: {
        flex: 1,
        backgroundColor: '#121212',
    },
    header: {
        padding: 20,
        paddingBottom: 10,
        backgroundColor: '#121212',
    },
    headerTitle: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
    scrollContent: {
        padding: 16,
    },
    product: {
        flexDirection: 'row',
        backgroundColor: '#1e1e1e',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        alignItems: 'center',
    },
    productImage: {
        width: 60,
        height: 60,
        backgroundColor: '#333',
        borderRadius: 8,
        marginRight: 12,
    },
    productDetails: {
        flex: 1,
    },
    productTitle: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    productPrice: {
        color: '#7C3AED',
        fontSize: 14,
        fontWeight: 'bold',
    },
});