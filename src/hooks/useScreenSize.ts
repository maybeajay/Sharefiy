import { useWindowDimensions } from "react-native";

export default function useScreenSize(){
    const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = useWindowDimensions()

    return {SCREEN_HEIGHT, SCREEN_WIDTH}
}