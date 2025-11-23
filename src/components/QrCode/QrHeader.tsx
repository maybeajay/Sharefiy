import { View, Text, StyleSheet } from 'react-native'
import React, { memo } from 'react'
import CrossIcon from "../../assets/svgs/CrossIcon"

const QrHeader = () => {
  return (
    <View style={styles.container}>
      <Text>QrHeader</Text>
      <CrossIcon />
    </View>
  )
}
const styles = StyleSheet.create({
    container:{
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: "space-between"
    }
})

export default memo(QrHeader);