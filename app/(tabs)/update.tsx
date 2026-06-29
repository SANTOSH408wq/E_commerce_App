import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { StyleSheet, View, Text, Image, FlatList, TouchableOpacity, Button, Pressable, Modal, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Product = {
    id: string,
    title: string,
    price: string,
    category: string,
    imageurl: string,
}

export default function Update() {
    const [productData, setProductData] = useState<Product[]>([]);
    const [isPopUpVisible, setIsPopUpVisible] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [editTitle, setEditTitle] = useState("");
    const [editPrice, setEditPrice] = useState("");
    const [editCategory, setEditCategory] = useState("");
    const [editImageurl, setEditImageurl] = useState("");

    async function fetchProductData() {
        const { data } = await supabase.from("products").select("*");
        setProductData(data ?? []);
    }

    function updateClicked(item: Product) {
        setSelectedProduct(item);
        setEditTitle(item.title);
        setEditPrice(item.price);
        setEditCategory(item.category);
        setEditImageurl(item.imageurl);
        setIsPopUpVisible(true);
    }

    async function handleUpdateSubmit() {
        if (!selectedProduct) return;
        await supabase.from('products').update({
            title: editTitle,
            price: editPrice,
            category: editCategory,
            imageurl: editImageurl,
        }).eq("id", selectedProduct.id);

        fetchProductData();
        setIsPopUpVisible(false);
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
                    <View style={styles.updateSection}>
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
                            <View style={styles.updateSection}>
                                <TouchableOpacity style={styles.updateButton} onPress={() => updateClicked(item)}>
                                    <Text style={styles.updateButtonText}>Update</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}
                />
            </View>
            <Pressable onPress={fetchProductData} style={({ pressed }) => [styles.refreshButton, pressed && styles.refreshButtonPressed]}>
                <Text style={styles.refreshbuttontext}>Refresh</Text>
            </Pressable>

            <Modal visible={isPopUpVisible} transparent animationType="slide">
                <View style={styles.popUpOverlay}>
                    <View style={styles.popUpContent}>
                        <Text style={styles.popUpTitle}>Update Product</Text>

                        <TextInput style={styles.input} value={editTitle} onChangeText={setEditTitle} placeholder="Title" placeholderTextColor="#94A3B8" />
                        <TextInput style={styles.input} value={editPrice} onChangeText={setEditPrice} placeholder="Price" placeholderTextColor="#94A3B8" />
                        <TextInput style={styles.input} value={editCategory} onChangeText={setEditCategory} placeholder="Category" placeholderTextColor="#94A3B8" />
                        <TextInput style={styles.input} value={editImageurl} onChangeText={setEditImageurl} placeholder="Image URL" placeholderTextColor="#94A3B8" />

                        <View style={styles.popUpActions}>
                            <TouchableOpacity style={styles.cancelButton} onPress={() => setIsPopUpVisible(false)}>
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.submitButton} onPress={handleUpdateSubmit}>
                                <Text style={styles.submitButtonText}>Submit</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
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
    updateButton: {
        backgroundColor: '#f97316',
        paddingVertical: 8,
        paddingHorizontal: 8,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#f97316',
        alignItems: 'center',
        justifyContent: 'center',
    },
    updateButtonText: {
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
    updateSection: {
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
        fontWeight: '900',
        color: 'white'
    },
    popUpOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        elevation: 1000,
    },
    popUpContent: {
        width: '85%',
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 24,
        borderWidth: 1,
        borderColor: '#334155',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 1001,
        zIndex: 1001,
    },
    popUpTitle: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#111827',
        color: 'white',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#475569',
        marginBottom: 16,
    },
    popUpActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    cancelButton: {
        backgroundColor: 'red',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 10,
        alignItems: 'center',
        flex: 1,
        marginRight: 8,
        borderWidth: 1,
        borderColor: 'red',
    },
    cancelButtonText: {
        color: 'white',
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    submitButton: {
        backgroundColor: '#7C3AED',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 10,
        alignItems: 'center',
        flex: 1,
        marginLeft: 8,
    },
    submitButtonText: {
        color: 'white',
        fontWeight: '900',
    }
});