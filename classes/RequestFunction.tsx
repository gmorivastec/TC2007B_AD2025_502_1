import { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, FlatList } from 'react-native';

export default function RequestFunction(props: any) {

    const[data, setData] = useState([]);

    async function request() {
        var response = await fetch(props.url);
        
        // traducir respuesta a json 
        var json = await response.json();
        
        console.log(json);
        setData(json);
    }

    request();

    return (
        <View>
            <Text>REQUEST.</Text>
        </View>
    );
}