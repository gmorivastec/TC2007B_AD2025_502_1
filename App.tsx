// PARA NAVEGACIÓN INSTALA ESTOS PAQUETES:
// npm install @react-navigation/native
// npm install @react-navigation/native-stack

import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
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

// componentes para navegación 
// al menos 3 componentes
// 1 - directorio
// 2 - los otros 2 para navegar

export function Navigation() {

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="NavRoot"
          component={NavRoot}
        />
        <Stack.Screen 
          name="NavExample"
          component={NavExample}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function NavRoot({navigation} : any) {
  return (
    <View style={[
      styles.ejemploContainer,
      {
        flexDirection: 'column'
      }
    ]}>

        {/* 
          FLEXBOX

          flex - distribución arbitraria de espacio en pantalla
          altura y anchura de la pantalla es igual a el total de valores flex de los elementos contenidos
          el tamaño de cada elemento se proporciona con respecto a su valor flex y el flex total

        */}

        {/* 
        <Text style={{height: 30, backgroundColor: 'white', flex: 20}}>TEXTO 1</Text>
        <Text style={{height: 30, backgroundColor: 'purple', flex: 30}}>TEXTO 2</Text>
        <Text style={{height: 30, backgroundColor: 'pink', flex: 50}}>TEXTO 3</Text>
        */}

        <Text style={{height: 30, backgroundColor: 'white'}}>TEXTO 1</Text>
        <Text style={{height: 30, backgroundColor: 'purple'}}>TEXTO 2</Text>
        <Text style={{height: 30, backgroundColor: 'pink', position:'absolute', top: 20, left: 30}}>TEXTO 3</Text>
      {/* 
      <Button 
        title="NAVEGACION DEMO"
        onPress={() => {
          navigation.navigate("NavExample", {ejemplito : "EJEMPLO DE DATO ENVIADO"});
        }}
      />
      */}
    </View>
  );
}

function NavExample({navigation, route}: any) {
  return (
    <View>
      <Text>Nav example! {route.params.ejemplito}</Text>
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

  ejemploContainer: {
    flex: 1,
    backgroundColor: '#FFA600',
    padding: 20,
  }
});
