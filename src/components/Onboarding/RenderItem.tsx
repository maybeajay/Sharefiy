import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'
import { onBoardingTypes } from '../../types/onBoardingTypes'
import useScreenSize from '../../hooks/useScreenSize'

type Props = {
    item: onBoardingTypes
}

const RenderItem = ({item}: Props) => {
 const {SCREEN_HEIGHT, SCREEN_WIDTH} = useScreenSize();
  return (
    <View style={[styles.itemContainer, {width: SCREEN_WIDTH, height: SCREEN_HEIGHT, backgroundColor: item.backgroundColor}]}>
      <Image source={{uri: item.image}} resizeMode='cover' width={220} height={400}/>
     <Text style={[styles.itemText,{color: item.textColor}]}>{item.description}</Text>
    </View>
  )
}
const styles = StyleSheet.create({
    itemContainer:{
        flex: 1,
        alignItems: "center",
        paddingTop: 40,
    },
    itemText:{
      fontSize: 40,
      textAlign: "center",
      marginTop: 10,
      fontWeight: 'bold',
      marginHorizontal: 20
    }
})
export default RenderItem