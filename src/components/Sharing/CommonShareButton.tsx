import { Text, TouchableOpacity, StyleSheet } from 'react-native'
import React, { memo } from 'react'

type CommonShareButtonProps = {
    title: string,
    color: string,
    backgroundColor: string,
    onPress: ()=>void,
    icon: React.ReactElement
}

const CommonShareButton = ({title, color, backgroundColor, onPress, icon}: CommonShareButtonProps) => {
  return (
    <TouchableOpacity style={[styles.container, {backgroundColor: backgroundColor}]} onPress={onPress} activeOpacity={0.7}>
      {icon}
        <Text style={[styles.textColor, {color: color}]}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    container:{
        width: "47%",
        borderRadius: 12,
        padding: 12,
        height: 120
    },
    textColor:{
      fontSize: 20,
      fontWeight: 'bold',
      marginTop: 5
    }
})

export default memo(CommonShareButton)