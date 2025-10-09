// PARA NAVEGACIÓN INSTALA ESTOS PAQUETES:
// npm install @react-navigation/native
// npm install @react-navigation/native-stack

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { ClassExample } from './classes/ClassExample';
import Doggy from './classes/DoggyComponent';
import RequestFunction from './classes/RequestFunction';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// toda UI en react está organizada en unidades llamadas componentes
// core componente y componentes nativos - definidos por react native que se traducen a UI nativa

// 2 maneras de definir componentes:
// 1. por medio de clases
// 2. por medio de funciones

export default function App() {

  // JSX - https://legacy.reactjs.org/docs/introducing-jsx.html
  // URL QUE USO: https://bitbucket.org/itesmguillermorivas/partial2/raw/45f22905941b70964102fce8caf882b51e988d23/carros.json
  return (
    <View style={styles.container}>
      <Text>HOLA AMIGUITOS :D</Text>
      {/* <ClassExample nombre="COMPONENTITO" /> 
      <Doggy nombre="El Milaneso" edad={5} />*/}
      <RequestFunction url="https://bitbucket.org/itesmguillermorivas/partial2/raw/45f22905941b70964102fce8caf882b51e988d23/carros.json"/>
      <StatusBar style="auto" />
    </View>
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
