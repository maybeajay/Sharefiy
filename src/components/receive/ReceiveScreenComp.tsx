import { View, Text, FlatList } from 'react-native'
import React, { useCallback, useEffect } from 'react'
import useReceiveScreen from '../hooks/useReceiveScreen'
import LottieView from 'lottie-react-native';
import styles from './styles';
import Header from '../common/Header';
import ArrowIcon from "../../assets/svgs/ArrowIcon"
const ReceiveScreenComp = () => {
  const {isLoading, getFileFromDirectory, receivedFiles} = useReceiveScreen();

  // check if we have files from the directory

  useEffect(()=>{
    getFileFromDirectory();
  }, [])

  const _renderItem = useCallback(({item, index}:any)=>{
    return(
      <>
      <Text>Checking</Text>
      </>
    )
  }, [])

  const _renderEmptyList = useCallback(()=>{
    return(
      <View style={styles.container}>
      <LottieView source={require("../../assets/animations/noData.json")} style={styles.animationView} autoPlay loop={false}/> 
      <Text style={styles.noFilesText}>
        No received files yet!!
      </Text>
      </View>
    )
  }, [])
  return (
    <View>
        <Header title='All Received Files' leftIcon={<ArrowIcon width={30} height={30}/>} leftIconStyles={styles.backArrowStyles}/>
        <FlatList 
        data={receivedFiles}
        renderItem={_renderItem}
        keyExtractor={(item)=>String(item.id)}
        initialNumToRender={5}
        maxToRenderPerBatch={11}
        ListEmptyComponent={_renderEmptyList}
        removeClippedSubviews

      /> 
    </View>
  )
}

export default ReceiveScreenComp