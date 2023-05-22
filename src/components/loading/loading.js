import React from 'react'
import { ActivityIndicator, View } from 'react-native'

const Loading = ({isLoading}) => {
  return (
    isLoading &&
    <View style={{
      width: "100%",
      height: "100%",
      position: "absolute",
      backgroundColor: "rgba(0,0,0,0.3)",
      zIndex: 9999,
      elevation: 999,
      alignItems: "center",
      justifyContent: "center"
    }}>
      <ActivityIndicator size="large" color="black" />
    </View>
  
)
}

export default Loading