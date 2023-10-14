import { React, useEffect } from 'react'
import { ActivityIndicator, View } from 'react-native'

const Loading = ({callback}) => {
  useEffect(() => {
    callback();
  }, []);

  return (
    <View style={{
      width: "100%",
      height: "100%",
      position: "absolute",
      backgroundColor: "rgba(0,0,0,0.3)",
      zIndex: 2000,
      elevation: 2000,
      alignItems: "center",
      justifyContent: "center"
    }}>
      <ActivityIndicator size="large" color="black" />
    </View>
)
}

export default Loading