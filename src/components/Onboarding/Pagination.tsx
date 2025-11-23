import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { onBoardingTypes } from '../../types/onBoardingTypes'
import { SharedValue } from 'react-native-reanimated'
import Dot from './Dot'

type Props = {
    data: onBoardingTypes[],
    buttonVal: SharedValue<number>
}

const Pagination = ({data, buttonVal}: Props) => {
  return (
    <View style={styles.paginationContainer}>
      {
        data.map((_, index)=>{
          return <Dot index={index} buttonVal={buttonVal} key={index}/>
        })
      }
    </View>
  )
}

const styles = StyleSheet.create({
  paginationContainer:{
    position: 'absolute',
    bottom: 70,
    flexDirection: "row",
    marginHorizontal: 5,
    borderRadius: 5
  }
})

export default Pagination