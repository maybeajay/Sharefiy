import { useEffect } from "react";
import useAuthLogic from "../hooks/useAuthLogic"
import { Text, View } from "react-native";

export default function AuthLoading(){
    const {checkForUser} = useAuthLogic();

    useEffect(()=>{
        checkForUser();
    }, [])
    return(
        <View>
            <Text>The Splash Screen is Loading!!!!</Text>
        </View>
    )
}