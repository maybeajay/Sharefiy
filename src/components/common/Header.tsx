import { View, Text, StyleSheet, Image, StyleSheetProperties, StyleProp, ImageStyle, TouchableOpacity} from 'react-native'
import React, { memo } from 'react'
import { onPrimaryContainer } from '../../constants/color'
import GradientProfileIcon from '../Profile/GradientProfileIcon'
import { Storage } from '../../db/mmkv'
import { useNavigation } from '@react-navigation/native'


type Props = {
    title: string,
    leftIcon?: React.ReactElement,
    rightIcon?: boolean,
    customStyle?: StyleSheetProperties,
    leftIconStyles?: StyleProp<ImageStyle>,
    rightIconStyles?: StyleProp<ImageStyle>
}

const Header = ({title, leftIcon, rightIcon, leftIconStyles, rightIconStyles}: Props) => {
  const navigation = useNavigation();
  return (
    <View style={[styles.headerCont, leftIcon && styles.rightIconBasedStyle]}>
      {leftIcon && <TouchableOpacity onPress={()=>navigation.goBack()}>
        {leftIcon}
      </TouchableOpacity> }
      <Text style={styles.titleText}>{title}</Text>
      {rightIcon && <GradientProfileIcon name={Storage.getItem("name") ?? ""} size={50} textSize={20}/>}
    </View>
  )
}

const styles = StyleSheet.create({
    titleText:{
        fontSize: 22,
        fontWeight: "bold",
        marginHorizontal: 20,
        color: onPrimaryContainer
    },
    headerCont:{
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      justifyContent: 'space-between'
    },
    rightIconBasedStyle:{
      justifyContent: 'flex-start'
    }
})

export default memo(Header)