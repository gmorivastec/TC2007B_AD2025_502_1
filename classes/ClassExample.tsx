// definir un componente por medio de una clase

import { Component, ErrorInfo, ReactNode } from "react";
import { Text, View, Button } from "react-native";

// ciclo de vida
// https://projects.wojtekmaj.pl/react-lifecycle-methods-diagram/
export class ClassExample extends Component<{nombre: string}, {nombre: string, cuenta: number}> {

    // ciclo de vida?
    // serie de eventos que se ejecutan sobre una entidad

    /************ MONTAJE ************/

    // PROPS - properties, propiedades. Valores que recibimos del exterior como argumentos
    // que puede utilizar mi componente.

    constructor(props: any) {
        super(props);
        console.log("CONSTRUCTOR " + props.nombre);

        // ESTADO - conjutno de variables que son parte de la definición interna del componente
        // similares a las variables de instancia PERO con funcionalidad especial para poder detonar 
        // un redibujado.

        // COMO DEFINIR EL ESTADO
        this.state = {nombre: props.nombre, cuenta: 0};

    }

    // ESTE ES EL ÚNICO MÉTODO FORZOSO EN UN COMPONENTE
    render(): ReactNode {
        
        console.log("RENDER");
        return(
            <View>
                <Text>HOLA SOY UN COMPONENTE! me llamo {this.state.nombre}</Text>
                <Text>Esto es puro texto dummy, un prop: {this.props.nombre}</Text>
                <Text>Cuenta actual: {this.state.cuenta}</Text>
                <Button 
                    title='INCREMENTAR CUENTA'
                    onPress={() => {
                        this.setState((state) => {
                            // regresamos un nuevo objeto 
                            // que se va a unir a las variables de estado actual 
                            return {cuenta: state.cuenta + 1};
                        });
                    }}
                />
            </View>
        );
    }

    componentDidMount(): void {
        console.log("COMPONENT DID MOUNT");
    }

    /**************** ACTUALIZACIÓN  ****************/

    componentDidUpdate(prevProps: Readonly<{}>, prevState: Readonly<{}>, snapshot?: any): void {
        console.log("COMPONENT DID UPDATE");
    }

    /************** DESMONTAJE ***************/
    componentWillUnmount(): void {
        console.log("COMPONENT WILL UNMOUNT");
    }
}