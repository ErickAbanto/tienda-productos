import { Text, View, StyleSheet, TouchableOpacity, ScrollView, Image } from "react-native";
import { Link } from "expo-router";

function Home() {
    return (
        <View style={styles.container}>
            {/* Barra de Navegación (Navbar) */}
            <View style={styles.navbar}>
                <Text style={styles.navBrand}>SmartStore</Text>

                <View style={styles.navLinks}>
                    <Link href="/productos" asChild>
                        <TouchableOpacity>
                            <Text style={styles.navLink}>Productos</Text>
                        </TouchableOpacity>
                    </Link>
                </View>
            </View>

            {/* Contenido Principal con Imagen */}
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.heroSection}>
                    <Image
                        source={require('../assets/smartstore.jpg')}
                        style={styles.heroImage}
                    />

                    <Text style={styles.heroTitle}>Tu Tienda de Teléfonos</Text>
                    <Text style={styles.heroSubtitle}>
                        Encuentra los últimos modelos de smartphones, accesorios premium y la mejor tecnología móvil. ¡Renueva tu equipo hoy mismo!
                    </Text>

                    <Link href="/productos" asChild>
                        <TouchableOpacity style={styles.primaryButton}>
                            <Text style={styles.primaryButtonText}>Ver Productos</Text>
                        </TouchableOpacity>
                    </Link>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa'
    },
    navbar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        paddingHorizontal: 20,
        paddingVertical: 18,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
        zIndex: 10
    },
    navBrand: {
        fontSize: 26,
        fontWeight: '900',
        color: '#4361ee',
        letterSpacing: 0.5
    },
    navLinks: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    navLink: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0c20bd',
        marginLeft: 15
    },
    content: {
        padding: 20,
        alignItems: 'center'
    },
    heroSection: {
        marginTop: 20,
        backgroundColor: '#fff',
        borderRadius: 24,
        alignItems: 'center',
        width: '100%',
        overflow: 'hidden', // Importante para que la imagen no se salga de las esquinas redondeadas
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
        paddingBottom: 30
    },
    heroImage: {
        width: '100%',
        height: 220,
        resizeMode: 'cover',
        marginBottom: 20
    },
    heroTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1a1a24',
        textAlign: 'center',
        marginBottom: 12,
        paddingHorizontal: 20
    },
    heroSubtitle: {
        fontSize: 15,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 22,
        paddingHorizontal: 20
    },
    primaryButton: {
        backgroundColor: '#4361ee',
        paddingHorizontal: 35,
        paddingVertical: 14,
        borderRadius: 30,
        width: '85%',
        alignItems: 'center'
    },
    primaryButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.5
    }
});

export default Home;