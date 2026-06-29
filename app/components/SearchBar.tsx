import { StyleSheet, Text, TextInput, Pressable, View } from "react-native"

export function SearchBar() {
    return (
        <View style={styles.container}>
            <View style={styles.searchbar}>
                <TextInput style={styles.input} placeholder="Search for products..." placeholderTextColor="#94A3B8" />
                <Pressable style={({ pressed }) => [styles.searchbutton, pressed && styles.buttonactive]}>
                    <Text style={styles.buttonText}>Search</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    searchbar: {
        flexDirection: 'row',
        width: '98%',
        marginHorizontal: '1%',
        marginVertical: 5,
        gap: 6,
    },
    input: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#111827',
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderWidth: 1,
        borderRadius: 8,
        outline: 'none',
    },
    inputfocus: {
        borderColor: '#7C3AED',
        boxShadow: '0 0 0 3px rgba(124, 58, 237, 0.2)',
    },
    searchbutton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: "#7C3AED",
        borderWidth: 1,
        borderColor: "#5B21B6",
        borderRadius: 8,
        cursor: "pointer",
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
        color: "#FFFFFF",
    },
    buttonactive: {
        transform: [{ scale: 0.96 }],
    }
})