import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useCart } from '../context/CartContext';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { Stack } from 'expo-router';

export default function Carrito() {
    const { cart, removeFromCart, updateQuantity } = useCart();
    const [selectedItems, setSelectedItems] = useState(cart.map(item => item.id));
    const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);

    useEffect(() => {
        const cartIds = cart.map(item => item.id);
        setSelectedItems(prev => prev.filter(id => cartIds.includes(id)));
    }, [cart.length]);

    const toggleSelection = (id) => {
        setSelectedItems(prev =>
            prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id]
        );
    };

    // Cálculo seguro de totales
    const calculateTotals = () => {
        let totalOriginal = 0;
        let totalFinal = 0;

        cart.forEach(item => {
            if (selectedItems.includes(item.id)) {
                const precioNum = Number(item.precio) || 0;
                const cantNum = Number(item.cantidad) || 1;

                const pOriginal = item.precioOriginal ? Number(item.precioOriginal) : precioNum;

                totalOriginal += (pOriginal * cantNum);
                totalFinal += (precioNum * cantNum);
            }
        });

        return {
            totalOriginal,
            totalFinal,
            descuento: totalOriginal - totalFinal
        };
    };

    const { totalOriginal, totalFinal, descuento } = calculateTotals();

    return (
        <View style={styles.container}>
            <Stack.Screen
                options={{
                    title: 'Comprar',
                    headerShadowVisible: false,
                }}
            />

            <ScrollView style={styles.list} contentContainerStyle={{ paddingBottom: 250 }}>
                {cart.length === 0 ? (
                    <Text style={styles.emptyText}>Tu carro está vacío</Text>
                ) : (
                    cart.map((item, index) => {
                        const precioNum = Number(item.precio) || 0;
                        const originalPrice = item.precioOriginal ? Number(item.precioOriginal) : precioNum;
                        let discountPercent = 0;
                        if (originalPrice > 0) {
                            discountPercent = Math.round((1 - (precioNum / originalPrice)) * 100);
                        }
                        const isSelected = selectedItems.includes(item.id);

                        return (
                            <View key={item.id ? String(item.id) : String(index)} style={styles.cartCard}>


                                {/* Product Details */}
                                <View style={styles.productRow}>
                                    <TouchableOpacity style={styles.productCheckbox} onPress={() => toggleSelection(item.id)}>
                                        <MaterialCommunityIcons
                                            name={isSelected ? "checkbox-marked" : "checkbox-blank-outline"}
                                            size={24}
                                            color="#455a64"
                                        />
                                    </TouchableOpacity>

                                    <Image
                                        source={{ uri: item.imagen || 'https://via.placeholder.com/80' }}
                                        style={styles.productImage}
                                        resizeMode="contain"
                                    />

                                    <View style={styles.productInfo}>
                                        <View style={styles.productTitleRow}>
                                            <Text style={styles.productName} numberOfLines={2}>{item.nombre || 'Producto'}</Text>
                                            <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                                                <MaterialCommunityIcons name="trash-can-outline" size={22} color="#ff5252" />
                                            </TouchableOpacity>
                                        </View>
                                        <Text style={styles.productBrand}>{(item.marca || 'XIAOMI').toUpperCase()}</Text>
                                        <Text style={styles.productVariant}>Color: {item.color || 'Azul'} | Talla: {item.talla || '256 GB'}</Text>
                                    </View>
                                </View>

                                {/* Price and Quantity */}
                                <View style={styles.priceActionRow}>
                                    <View style={styles.priceContainer}>
                                        <View style={styles.currentPriceRow}>
                                            <Text style={styles.currentPrice}>S/{precioNum.toFixed(2)}</Text>
                                            {discountPercent > 0 && (
                                                <View style={styles.discountBadge}>
                                                    <Text style={styles.discountText}>-{discountPercent}%</Text>
                                                </View>
                                            )}
                                        </View>
                                        {originalPrice > precioNum && (
                                            <Text style={styles.oldPrice}>S/{originalPrice.toFixed(0)}</Text>
                                        )}
                                    </View>

                                    <View style={styles.quantityContainer}>
                                        <View style={styles.quantityControls}>
                                            <TouchableOpacity onPress={() => updateQuantity(item.id, -1)}>
                                                <MaterialCommunityIcons name="minus-circle" size={28} color="#455a64" />
                                            </TouchableOpacity>

                                            <Text style={styles.quantityText}>{item.cantidad || 1}</Text>

                                            <TouchableOpacity onPress={() => updateQuantity(item.id, 1)}>
                                                <MaterialCommunityIcons name="plus-circle" size={28} color="#455a64" />
                                            </TouchableOpacity>
                                        </View>
                                        <Text style={styles.maxQuantityText}>Máx {item.maxCantidad || 3} unidad</Text>
                                    </View>
                                </View>
                            </View>
                        );
                    })
                )}
            </ScrollView>

            {/* Bottom Sheet Footer */}
            {cart.length > 0 ? (
                <View style={styles.footerSheet}>
                    <TouchableOpacity
                        style={styles.dragHandleContainer}
                        activeOpacity={0.8}
                        onPress={() => setIsSummaryExpanded(!isSummaryExpanded)}
                    >
                        <View style={styles.dragHandleBg}>
                            <Feather name={isSummaryExpanded ? "chevron-down" : "chevron-up"} size={20} color="#333" />
                        </View>
                    </TouchableOpacity>

                    {isSummaryExpanded && (
                        <>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>Productos ({selectedItems.length})</Text>
                                <Text style={styles.summaryValue}>S/{totalOriginal.toFixed(0)}</Text>
                            </View>

                            {descuento > 0 ? (
                                <View>
                                    <View style={styles.summaryRow}>
                                        <Text style={styles.summaryLabel}>Descuentos</Text>
                                        <View style={styles.discountValueRow}>
                                            <Text style={styles.discountValueMain}>-S/{descuento.toFixed(2)}</Text>
                                            <Feather name="chevron-up" size={16} color="#4CAF50" />
                                        </View>
                                    </View>
                                    {cart.map((item, idx) => {
                                        if (!selectedItems.includes(item.id)) return null;
                                        const pNum = Number(item.precio) || 0;
                                        const orig = item.precioOriginal ? Number(item.precioOriginal) : pNum;
                                        const itemDesc = (orig - pNum) * (Number(item.cantidad) || 1);
                                        if (itemDesc <= 0) return null;

                                        return (
                                            <View key={`desc-${idx}`} style={styles.itemDiscountRow}>
                                                <Text style={styles.itemDiscountName} numberOfLines={1}>{item.nombre || 'Producto'}</Text>
                                                <Text style={styles.itemDiscountValue}>-S/{itemDesc.toFixed(2)}</Text>
                                            </View>
                                        )
                                    })}
                                </View>
                            ) : null}
                        </>
                    )}

                    <View style={[styles.finalTotalRow, !isSummaryExpanded && { marginTop: 30 }]}>
                        <Text style={styles.finalTotalLabel}>Total:</Text>
                        <Text style={styles.finalTotalValue}>S/{totalFinal.toFixed(0)}</Text>
                    </View>

                    <TouchableOpacity style={styles.checkoutBtn} disabled={selectedItems.length === 0}>
                        <Text style={styles.checkoutBtnText}>Continuar compra</Text>
                    </TouchableOpacity>
                </View>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f6f9',
    },
    list: {
        flex: 1,
        padding: 12,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: '#666',
    },
    cartCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    sellerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sellerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sellerText: {
        marginLeft: 8,
        fontSize: 14,
        color: '#333',
    },
    sellerName: {
        fontWeight: 'bold',
    },
    productRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    productCheckbox: {
        marginTop: 10,
        marginRight: 8,
    },
    productImage: {
        width: 70,
        height: 70,
        borderRadius: 8,
        marginRight: 12,
    },
    productInfo: {
        flex: 1,
    },
    productTitleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    productName: {
        flex: 1,
        fontSize: 15,
        color: '#333',
        lineHeight: 20,
    },
    productBrand: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
        fontWeight: 'bold',
    },
    productVariant: {
        fontSize: 12,
        color: '#666',
        marginTop: 2,
    },
    shippingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        marginLeft: 32,
    },
    shippingText: {
        fontSize: 12,
        color: '#666',
        marginLeft: 6,
    },
    priceActionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginTop: 16,
        marginLeft: 32,
    },
    priceContainer: {},
    currentPriceRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    currentPrice: {
        fontSize: 22,
        color: '#666',
        fontWeight: '400',
    },
    discountBadge: {
        backgroundColor: '#ff1744',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        marginLeft: 8,
    },
    discountText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    oldPrice: {
        fontSize: 14,
        color: '#999',
        textDecorationLine: 'line-through',
        marginTop: 4,
    },
    quantityContainer: {
        alignItems: 'center',
    },
    quantityControls: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    quantityText: {
        fontSize: 18,
        fontWeight: '500',
        marginHorizontal: 16,
    },
    maxQuantityText: {
        fontSize: 11,
        color: '#666',
        marginTop: 4,
    },
    footerSheet: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 20,
        paddingBottom: 55, // Aumentado para evitar la barra de navegación
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 8,
    },
    dragHandleContainer: {
        alignItems: 'center',
        top: -15,
        position: 'absolute',
        left: 0,
        right: 0,
        zIndex: 1,
    },
    dragHandleBg: {
        backgroundColor: '#fff',
        borderRadius: 20,
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
        marginTop: 15,
    },
    summaryLabel: {
        fontSize: 14,
        color: '#333',
        fontWeight: 'bold',
    },
    summaryValue: {
        fontSize: 14,
        color: '#333',
        fontWeight: 'bold',
    },
    discountValueRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    discountValueMain: {
        fontSize: 14,
        color: '#4CAF50',
        fontWeight: 'bold',
        marginRight: 4,
    },
    itemDiscountRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    itemDiscountName: {
        fontSize: 13,
        color: '#888',
        flex: 1,
        marginRight: 12,
    },
    itemDiscountValue: {
        fontSize: 13,
        color: '#4CAF50',
        fontWeight: '500',
    },
    finalTotalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
        marginBottom: 16,
    },
    finalTotalLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    finalTotalValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    checkoutBtn: {
        backgroundColor: '#374151',
        paddingVertical: 16,
        borderRadius: 30,
        alignItems: 'center',
    },
    checkoutBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

