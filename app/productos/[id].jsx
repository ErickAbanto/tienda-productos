import { Text, View, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native";
import { useLocalSearchParams, router, Stack } from "expo-router";
import { useCart } from "../../context/CartContext";

const PRODUCTOS = {
    '1': { id: '1', nombre: 'iPhone 15 Pro', marca: 'Apple', contenido: '256GB / Titanium', precio: 3799 },
    '2': { id: '2', nombre: 'Galaxy S24 Ultra', marca: 'Samsung', contenido: '512GB / Black', precio: 4599 },
    '3': { id: '3', nombre: 'Pixel 8 Pro', marca: 'Google', contenido: '128GB / Obsidian', precio: 3499 },
    '4': { id: '4', nombre: 'Xiaomi 14', marca: 'Xiaomi', contenido: '256GB / White', precio: 2899 }
};

export default function ProductoDetalle() {
    const { id } = useLocalSearchParams();
    const { addToCart } = useCart();
    const producto = PRODUCTOS[id] || { nombre: '', marca: '', contenido: '', precio: 0 };

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: 'Detalles' }} />
            <Text style={styles.title}>Producto {producto.nombre}</Text>

            <View style={styles.card}>
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Nombre</Text>
                    <TextInput
                        style={styles.input}
                        value={producto.nombre}
                        editable={false}
                    />
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Marca</Text>
                    <TextInput
                        style={styles.input}
                        value={producto.marca}
                        editable={false}
                    />
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Contenido</Text>
                    <TextInput
                        style={styles.input}
                        value={producto.contenido}
                        editable={false}
                    />
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Precio</Text>
                    <TextInput
                        style={styles.input}
                        value={`S/ ${producto.precio}`}
                        editable={false}
                    />
                </View>

                <View style={styles.buttonsContainer}>
                    <TouchableOpacity style={[styles.button, styles.backButton]} onPress={() => router.back()}>
                        <Text style={styles.backButtonText}>Volver</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={[styles.button, styles.addButton]} 
                        onPress={() => {
                            if (producto.id) {
                                addToCart(producto, 1);
                                Alert.alert("Éxito", "Producto agregado al carro");
                            }
                        }}
                    >
                        <Text style={styles.addButtonText}>Agregar al carro</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f4f6f9'
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#1a1a24',
        marginBottom: 24,
        marginTop: 10,
        textTransform: 'capitalize'
    },
    card: {
        backgroundColor: '#fff',
        padding: 24,
        borderRadius: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    formGroup: {
        marginBottom: 20
    },
    label: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5
    },
    input: {
        backgroundColor: '#f8f9fa',
        borderWidth: 1,
        borderColor: '#e9ecef',
        borderRadius: 10,
        padding: 14,
        fontSize: 16,
        color: '#333',
        fontWeight: '500'
    },
    buttonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10
    },
    button: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginHorizontal: 5
    },
    backButton: {
        backgroundColor: '#eef2ff',
        borderWidth: 1,
        borderColor: '#4361ee'
    },
    backButtonText: {
        color: '#4361ee',
        fontWeight: 'bold',
        fontSize: 16
    },
    addButton: {
        backgroundColor: '#343a40',
    },
    addButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16
    }
});
