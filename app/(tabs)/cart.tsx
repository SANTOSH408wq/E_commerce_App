import { useEffect, useState } from 'react';
import { supabase } from '../supabase'
import { StyleSheet, View, Text, Image, FlatList, TouchableOpacity, Button, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Product = {
    id: string,
    title: string,
    price: string,
    category: string,
    imageurl: string,
}

export default function Cart() {
    const [productData, setProductData] = useState<Product[]>([]);

    async function fetchProductData() {
        const { data } = await supabase.from("cart").select("*");
        setProductData(data ?? []);
    }

    async function removeClicked(item: Product) {
        await supabase.from('cart').delete().eq("id", item.id)
        fetchProductData();
    }

    useEffect(() => {
        fetchProductData();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.productList}>
                <View style={styles.productListHeader}>
                    <View style={styles.imageSection}>
                        <Text style={styles.productListHeaderTh}>Img</Text>
                    </View>
                    <View style={styles.flex2}>
                        <Text style={styles.productListHeaderTh}>Title</Text>
                    </View>
                    <View style={styles.flex2}>
                        <Text style={styles.productListHeaderTh}>Category</Text>
                    </View>
                    <View style={styles.flex1}>
                        <Text style={styles.productListHeaderTh}>Price</Text>
                    </View>
                    <View style={styles.removeSection}>
                        <Text style={styles.productListHeaderTh}>Action</Text>
                    </View>
                </View>


                <FlatList
                    data={productData}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.productData}>
                            <View style={styles.imageSection}>
                                <Image style={styles.imageLogo} source={{ uri: item.imageurl }} />
                            </View>
                            <View style={styles.flex2}>
                                <Text style={styles.cellText} numberOfLines={2}>{item.title}</Text>
                            </View>
                            <View style={styles.flex2}>
                                <Text style={styles.cellText} numberOfLines={1}>{item.category}</Text>
                            </View>
                            <View style={styles.flex1}>
                                <Text style={styles.cellText}>₹{item.price}</Text>
                            </View>
                            <View style={styles.removeSection}>
                                <TouchableOpacity style={styles.removeButton} onPress={() => removeClicked(item)}>
                                    <Text style={styles.removeButtonText}>Remove</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}
                />
            </View>
            <Pressable onPress={fetchProductData} style={({ pressed }) => [styles.refreshButton, pressed && styles.refreshButtonPressed]}>
                <Text style={styles.refreshbuttontext}>Refresh</Text>
            </Pressable>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#121212',
    },
    productList: {
        flex: 1,
        backgroundColor: '#1e1e1e',
        borderRadius: 8,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 4,
        marginBottom: 16,
    },
    productListHeader: {
        flexDirection: 'row',
        backgroundColor: '#2c2c2c',
        paddingVertical: 16,
        paddingHorizontal: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
        alignItems: 'center',
    },
    productListHeaderTh: {
        fontWeight: '600',
        textTransform: 'uppercase',
        fontSize: 12,
        letterSpacing: 0.5,
        color: '#aaa',
    },
    productData: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    removeButton: {
        backgroundColor: 'red',
        paddingVertical: 8,
        paddingHorizontal: 8,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: 'red',
        alignItems: 'center',
        justifyContent: 'center',
    },
    removeButtonText: {
        color: 'white',
        fontSize: 10,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    imageLogo: {
        width: 40,
        height: 40,
        borderRadius: 8,
    },
    imageSection: {
        width: 45,
        marginRight: 8,
        alignItems: 'center',
    },
    removeSection: {
        width: 65,
        alignItems: 'center',
    },
    cellText: {
        color: 'white',
        fontSize: 12,
    },
    flex1: {
        flex: 1,
        marginRight: 4,
    },
    flex2: {
        flex: 2,
        marginRight: 4,
    },
    refreshButton: {
        backgroundColor: '#7C3AED',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 10,
        width: '100%',
        alignItems: 'center',
        marginBottom: 73,
    },
    refreshButtonPressed: {
        backgroundColor: '#6D28D9',
        transform: [{ scale: 0.98 }],
    },
    refreshbuttontext: {
        fontWeight: 900,
        color: 'white'
    }
});