import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

type Props = {
  children: React.ReactNode
}

const SafeAreaRoot = ({ children }: Props) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        {children}
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default SafeAreaRoot
