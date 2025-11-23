import { View, Text } from 'react-native'
import React, { memo } from 'react'
import HomeScreenComp from '../components/HomeScreen'
import SafeAreaRoot from '../components/common/SafeAreaRoot'

type Props = {}

const HomeScreen = (props: Props) => {
  return (
    <SafeAreaRoot>
      <HomeScreenComp />
    </SafeAreaRoot>
  )
}

export default memo(HomeScreen)