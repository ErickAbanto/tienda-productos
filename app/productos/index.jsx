import { Text, View, StyleSheet, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { Link } from "expo-router";
import { Picker } from '@react-native-picker/picker';
import { useState, useMemo } from 'react';

const INITIAL_PRODUCTOS = [
    { id: '1', nombre: 'iPhone 15 Pro', precio: '3799.00', stock: '12', categoria: 'iOS' },
    { id: '2', nombre: 'S24 Ultra', precio: '4599.00', stock: '8', categoria: 'Android' },
    { id: '3', nombre: 'Pixel 8 Pro', precio: '3499.00', stock: '15', categoria: 'Android' },
    { id: '4', nombre: 'Xiaomi 14', precio: '2899.00', stock: '20', categoria: 'Android' },
];

function ProductosList() {
    const [productos, setProductos] = useState(INITIAL_PRODUCTOS);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedAttribute, setSelectedAttribute] = useState('nombre');
    const [selectedCategoria, setSelectedCategoria] = useState('Todas');
    const [sortAscending, setSortAscending] = useState(false);

    const displayedProducts = useMemo(() => {
        let filtered = [...productos];

        if (selectedCategoria !== 'Todas') {
            filtered = filtered.filter(item => item.categoria === selectedCategoria);
        }

        if (searchQuery.trim() !== '') {
            filtered = filtered.filter(item => {
                const value = item[selectedAttribute]?.toString().toLowerCase();
                return value?.includes(searchQuery.toLowerCase());
            });
        }

        if (sortAscending) {
            filtered.sort((a, b) => {
                let valorA = a[selectedAttribute];
                let valorB = b[selectedAttribute];

                if (selectedAttribute === 'precio' || selectedAttribute === 'stock') {
                    return parseFloat(valorA) - parseFloat(valorB);
                }

                return valorA.toString().localeCompare(valorB.toString());
            });
        }

        return filtered;
    }, [productos, searchQuery, selectedAttribute, selectedCategoria, sortAscending]);
    const renderHeader = () => (
        <View style={[styles.row, styles.headerRow]}>
            <Text style={[styles.cell, styles.headerText]}>Nombre</Text>
            <Text style={[styles.cell, styles.headerText]}>Precio</Text>
            <Text style={[styles.cell, styles.headerText]}>Stock</Text>
            <Text style={[styles.cell, styles.headerText]}>Detalle</Text>
        </View>
    );

    const renderItem = (item) => (
        <View style={styles.row} key={item.id}>
            <Text style={styles.cell}>{item.nombre}</Text>
            <Text style={styles.cell}>S/ {item.precio}</Text>
            <Text style={styles.cell}>{item.stock}</Text>
            <View style={styles.actionCellContainer}>
                <Link href={`/productos/${item.id}`} asChild>
                    <TouchableOpacity style={styles.actionButton}>
                        <Text style={styles.actionText}>VER MAS</Text>
                    </TouchableOpacity>
                </Link>
            </View>
        </View>
    );

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>PRODUCTOS</Text>

            <View style={styles.controlsContainer}>
                <Text style={styles.controlsLabel}>Categoría:</Text>
                <View style={styles.pickerContainer}>
                    <Picker
                        selectedValue={selectedCategoria}
                        onValueChange={(itemValue) => setSelectedCategoria(itemValue)}
                        style={styles.picker}
                    >
                        <Picker.Item label="Todas las categorías" value="Todas" />
                        <Picker.Item label="iOS" value="iOS" />
                        <Picker.Item label="Android" value="Android" />
                    </Picker>
                </View>

                <Text style={styles.controlsLabel}>Buscar por atributo:</Text>
                <View style={styles.pickerContainer}>
                    <Picker
                        selectedValue={selectedAttribute}
                        onValueChange={(itemValue) => setSelectedAttribute(itemValue)}
                        style={styles.picker}
                    >
                        <Picker.Item label="Nombre" value="nombre" />
                        <Picker.Item label="Precio" value="precio" />
                        <Picker.Item label="Stock" value="stock" />
                    </Picker>
                </View>

                <Text style={styles.controlsLabel}>Buscar:</Text>
                <TextInput
                    style={styles.searchInput}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />

                <TouchableOpacity
                    style={styles.sortButton}
                    onPress={() => setSortAscending(!sortAscending)}
                >
                    <Text style={styles.sortButtonText}>
                        {sortAscending ? "QUITAR ORDEN" : "ORDENAR DE MENOR A MAYOR"}
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.tableContainer}>
                {renderHeader()}
                {displayedProducts.map(renderItem)}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f4f6f9', padding: 16 },
    title: {
        fontSize: 24,
        fontWeight: '900',
        marginBottom: 20,
        color: '#1a1a24',
        letterSpacing: 1,
        marginTop: 10,
        textTransform: 'uppercase'
    },
    tableContainer: {
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        marginBottom: 30
    },
    row: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        paddingVertical: 16,
        alignItems: 'center'
    },
    headerRow: {
        backgroundColor: '#4361ee',
        borderBottomWidth: 0
    },
    cell: {
        flex: 1,
        textAlign: 'center',
        fontSize: 13,
        color: '#444',
        fontWeight: '500'
    },
    headerText: {
        color: '#ffffff',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        fontSize: 12
    },
    actionCellContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    actionButton: {
        backgroundColor: '#eef2ff',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
    },
    actionText: {
        color: '#4361ee',
        fontWeight: 'bold',
        fontSize: 10
    },
    controlsContainer: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    controlsLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#444',
        marginBottom: 10,
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: '#888',
        borderRadius: 6,
        marginBottom: 16,
        backgroundColor: '#fff',
        overflow: 'hidden',
    },
    picker: {
        height: 50,
        width: '100%',
        color: '#000',
    },
    searchInput: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 16,
        fontSize: 14,
    },
    sortButton: {
        backgroundColor: '#eef2ff',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    sortButtonText: {
        color: '#4361ee',
        fontWeight: 'bold',
        fontSize: 12,
    }
});

export default ProductosList;
