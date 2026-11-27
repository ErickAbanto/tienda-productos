import { Stack, Link } from 'expo-router';
import { TouchableOpacity, Text, View } from 'react-native';
import { CartProvider, useCart } from '../context/CartContext';

function CartButton() {
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.cantidad, 0);
  
  return (
    <Link href="/carrito" asChild>
      <TouchableOpacity style={{ marginRight: 15 }}>
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>
          🛒 Carro ({totalItems})
        </Text>
      </TouchableOpacity>
    </Link>
  );
}

export default function Layout() {
  return (
    <CartProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1e7ef4', // Color de fondo del encabezado
          },
          headerTintColor: '#fff', // Color del texto y botones de retroceso
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20,
          },
          headerRight: () => <CartButton />
        }}
      >
        <Stack.Screen 
          name="index" 
          options={{ title: 'Inicio' }} 
        />
        <Stack.Screen 
          name="productos/index" 
          options={{ title: 'Productos' }} 
        />
        <Stack.Screen 
          name="carrito" 
          options={{ title: 'Carro de Compras' }} 
        />
      </Stack>
    </CartProvider>
  );
}
