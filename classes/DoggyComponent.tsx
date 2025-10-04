import { useState } from "react";
import { Text, View, Button, Image, TextInput } from 'react-native';

// el cuerpo del componente funcional
// es el equivalente al método render de la clase
export default function Doggy(props: any) {

    // como declarar state en un componente funcional
    // HOOKS
    // lógica que me permite acceder a funcionalida externa a lo que es render
    // para los estados usamos un hook que se llama useState
    const[isHappy, setIsHappy] = useState(false);
    const[cuenta, setCuenta] = useState(0);
    const[testInput, setTestInput] = useState("");

    console.log("RENDER DOGGY");

    // requisito 
    // regresar UI
    return (
        <View>
            <Text>GUAU. me llamo {props.nombre} y tengo {props.edad} años</Text>
            <Text>estoy {isHappy ? "FELIZ :D": "TRISTE :("}</Text>
            <Text>entrada: {testInput}</Text>
            <Text>Cuenta de ladridos del día: {cuenta}</Text>
            <Button 
                title="cambiar felicidad"
                onPress={() => {
                    setIsHappy(!isHappy);
                }}
            />
            <Button 
                title="GUAU."
                onPress={() => {
                    setCuenta(cuenta + 1);
                }}
            />
            <TextInput 
                placeholder="PRUEBA DE INPUT DE TEXTO"
                onChangeText={text => {
                    setTestInput(text);
                }}
            />
        </View>
    );
}