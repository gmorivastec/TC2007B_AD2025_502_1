import { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, FlatList, Pressable } from 'react-native';

export default function RequestFunction(props: any) {

    const[data, setData] = useState([]);

    async function request() {
        var response = await fetch(props.url);
        
        // traducir respuesta a json 
        var json = await response.json();
        
        console.log(json);
        setData(json);
    }

    useEffect(
        () => {
            request();
        }, 
        []);


    return (
        <View>
            {
                data.length > 0 ?
                    <FlatList 
                        data={data}
                        renderItem={({item}) => {

                            return (
                                <Pressable 
                                    onPress={() => {
                                        alert("ROW PRESIONADA");
                                    }}
                                >
                                    <View>
                                        <Text>{item['marca']}</Text>
                                        <Text>{item['modelo']}</Text>
                                        <Text>{item['anio']}</Text>
                                    </View>
                                </Pressable>
                            );
                        }}
                    />

                :

                    <ActivityIndicator size="large" />
            }
            <Text>REQUEST.</Text>
        </View>
    );
}