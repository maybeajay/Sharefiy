import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Animated from 'react-native-reanimated'

type Props = {}

const SendScreenComp = (props: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.headingText}>Send Music, Files, Documents</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    padding: 16
  },
  headingText:{
    fontSize: 22,
    fontWeight: "bold",
    fontFamily: "PoppinsSemiBold"
  }
})

export default SendScreenComp