import { useState } from "react";
import { Pressable, Text, TextInput, View, StyleSheet } from "react-native";
import { supabase } from "../supabase.js";
import { Label } from "@react-navigation/elements";

export default function Add() {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [imageURL, setImageURL] = useState("");
    const [category, setCategory] = useState("");

    async function addProductData() {
        await supabase.from("products").insert({ title: title, price: price, imageurl: imageURL, category: category })
        setTitle("")
        setPrice("")
        setImageURL("")
        setCategory("")
    }

    return (
        <View style={style.addProductWrapper}>
            <View style={style.addProductContainer}>
                <View style={style.inputGroup}>
                    <Label style={style.label}>Title</Label>
                    <TextInput style={style.input} value={title} onChangeText={setTitle} placeholder="e.g. Oppo Find X9 Ultra" placeholderTextColor="#94A3B8" />
                </View>
                <View style={style.inputGroup}>
                    <Label style={style.label}>Price</Label>
                    <TextInput style={style.input} value={price} onChangeText={setPrice} placeholder="e.g. 1,09,999" placeholderTextColor="#94A3B8" />
                </View>
                <View style={style.inputGroup}>
                    <Label style={style.label}>Image URL</Label>
                    <TextInput style={style.input} value={imageURL} onChangeText={setImageURL} placeholder="e.g. https://..." placeholderTextColor="#94A3B8" />
                </View>
                <View style={style.inputGroup}>
                    <Label style={style.label}>Category</Label>
                    <TextInput style={style.input} value={category} onChangeText={setCategory} placeholder="Smartphone/Laptops/Tablets/Earbuds" placeholderTextColor="#94A3B8" />
                </View>
                <View style={style.actionButton}>
                    <Pressable
                        style={({ pressed }) => [style.submitBtn, pressed && style.submitBtnActive]}
                        onPress={() => addProductData()}
                    >
                        <Text style={style.submitBtnText}>Submit</Text>
                    </Pressable>
                </View>
            </View>
        </View >
    )
}

const style = StyleSheet.create({
    addProductWrapper: {
        backgroundColor: '#1E293B',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 40,
        paddingHorizontal: 20,
        minHeight: '100%',
    },
    addProductContainer: {
        backgroundColor: '#1E293B',
        borderWidth: 2,
        borderColor: '#334155',
        borderRadius: 12,
        padding: 30,
        width: '100%',
        maxWidth: 450,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 10,
        shadowRadius: 30,
        elevation: 10
    },
    h2: {
        marginTop: 0,
        marginBottom: 25,
        fontSize: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#334155',
        paddingBottom: 15,
        color: '#F9FAFB',
        textAlign: 'center',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        marginBottom: 15,
        width: '100%'
    },
    label: {
        marginBottom: 8,
        fontSize: 13,
        fontWeight: '600',
        color: '#94A3B8',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    input: {
        padding: 7,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#475569',
        backgroundColor: '#0F172A',
        color: 'white',
        fontSize: 15,
    },
    inputFocus: {
        borderColor: '#7C3AED',
    },
    actionButton: {
        display: 'flex',
        justifyContent: 'center',
        marginTop: 30,
    },
    submitBtn: {
        backgroundColor: '#7C3AED',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 10,
        width: '100%',
        alignItems: 'center',
    },
    submitBtnActive: {
        backgroundColor: '#6D28D9',
        transform: [{ scale: 0.98 }],
    },
    submitBtnText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    }
});