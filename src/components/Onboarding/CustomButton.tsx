import {  StyleSheet, TouchableWithoutFeedback, Image, Text } from 'react-native'
import React from 'react'
import Animated, { interpolateColor, SharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated'
import useScreenSize from '../../hooks/useScreenSize'

type Props = {
    handlePress: ()=>void,
    buttonVal: SharedValue<number>
}

const CustomButton = ({handlePress, buttonVal}: Props) => {
    const {SCREEN_HEIGHT} = useScreenSize()
    const animatedColor = useAnimatedStyle(()=>{
        const backgroundColor = interpolateColor(
            buttonVal.value,
            [0, SCREEN_HEIGHT, 2 * SCREEN_HEIGHT,],
            ['#fd94b2', '#f8dac2', "#154f40"] 
        );

        return {
            backgroundColor: backgroundColor
        }
    });

    const buttonAnimationColor = useAnimatedStyle(()=>{
        return {
            width: buttonVal.value === 2 * SCREEN_HEIGHT ? 
            withSpring(260): withSpring(120),
            height: buttonVal.value === 2 * SCREEN_HEIGHT ? 
            withSpring(80): withSpring(120),
        }
    })

    const arrowAnimationStyle = useAnimatedStyle(()=>{
        return {
            opacity: buttonVal.value === 2 * SCREEN_HEIGHT ?
            withTiming(0) : withTiming(1),
            transform: [
                {
                    translateX: buttonVal.value === 2 * SCREEN_HEIGHT ? withTiming(100) : withTiming(0)
                }
            ]
        }
    })

    const textAnimationStyle = useAnimatedStyle(()=>{
        return {
            opacity: buttonVal.value === 2 * SCREEN_HEIGHT ?
            withTiming(1) : withTiming(0),
            transform: [
                {
                    translateX: buttonVal.value === 2 * SCREEN_HEIGHT ? withTiming(0) : withTiming(-100)
                }
            ]
        }
    })
    
  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <Animated.View style={[styles.container, animatedColor, buttonAnimationColor]}>
        <Animated.Text style={[styles.textStyle, textAnimationStyle]}>Get Started </Animated.Text>
        <Animated.Image source={require("../../assets/icons/ArrowIcon.png")} style={arrowAnimationStyle}/>
      </Animated.View>
    </TouchableWithoutFeedback>
  )
}

const styles = StyleSheet.create({
    container:{
        zIndex: 1,
        position: 'absolute',
        bottom: 100,
        width: 120,
        height: 120,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 100
    },
    textStyle:{
        color: "white",
        fontWeight: 'bold',
        fontSize: 20,
        position: 'absolute'
    }
})
export default CustomButton