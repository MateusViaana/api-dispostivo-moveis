import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import BuscarScreen from './screens/BuscarScreen';
import DetalhesScren from './screens/DetalhesScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Buscar"
        screenOptions={{
          headerTitleAlign: "center",
          headerStyle: {
            backgroundColor: "#121212",
          },
          headerTitleStyle: {
            color: "#FFFFFF",
            fontSize: 20,
            fontWeight: "bold",
          },
          headerTintColor: "#FF7900",
        }}
      >
        <Stack.Screen
          name="Buscar"
          component={BuscarScreen}
          options={{ title: "Buscar filmes" }}
        />
        <Stack.Screen
          name="Detalhes"
          component={DetalhesScren}
          options={{ title: "Detalhes do filme" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
