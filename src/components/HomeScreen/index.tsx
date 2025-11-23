import { StyleSheet, View } from 'react-native'
import React from 'react'
import Header from '../common/Header'
import useGreetMessage from '../hooks/useGreetMessage'
import { Storage } from '../../db/mmkv'
import { onPrimaryContainer, primary, tertiaryContainer, white } from '../../constants/color'
import CommonShareButton from '../Sharing/CommonShareButton'
import ShareIcon from "../../assets/svgs/ShareIcon"
import RecieveIcon from "../../assets/svgs/RecieveIcon"
import { useNavigation } from '@react-navigation/native'
import BottomTabs from "../../components/BottomTabs/index"

const HomeScreenComp = () => {
  const message = useGreetMessage();
  const name = Storage.getItem("name");
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Header title={`Hello ${message} ${name?.split(" ")[0]}`} rightIcon={true}/>

      <View style={styles.subCont}>

      <View style={styles.shareButtonCont}>
      {/* for sharing */}
      <CommonShareButton title='Send Files' onPress={()=>navigation.navigate("ShareScreen" as never)} color={white} backgroundColor={onPrimaryContainer} icon={<ShareIcon />}/>

      {/* for recieving */}
      <CommonShareButton title='Recieve Files' onPress={()=>navigation.navigate("ReceiveScreen" as never)} color={white} backgroundColor={tertiaryContainer} icon={<RecieveIcon />}/>
        </View>


        <BottomTabs />
        </View>

        
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    backgroundColor: primary,
    flex: 1,
  },
  shareButtonCont:{
    flexDirection: "row",
    padding: 12,
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10
  },
  subCont:{
  justifyContent: "space-between", 
  flex: 1
  }
})

export default HomeScreenComp