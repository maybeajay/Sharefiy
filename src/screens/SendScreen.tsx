import { View, Text } from 'react-native'
import React from 'react'
import SafeAreaRoot from '../components/common/SafeAreaRoot'
import SendScreenComp from '../components/SendScreen'

const SendScreen = () => {
  return (
    <SafeAreaRoot>
      <SendScreenComp />
    </SafeAreaRoot>
  )
}

export default SendScreen