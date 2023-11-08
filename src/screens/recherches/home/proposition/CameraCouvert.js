//import liraries
import React, { useEffect, useState, useContext, useRef } from "react";

import { AntDesign, EvilIcons, Ionicons } from "@expo/vector-icons";
import { Camera, FlashMode } from "expo-camera";
import { Alert, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import CameraPrev from "./CameraPrev";
import { API_SERVER, scrCamera } from "../../../../../assets/constants";
import Loading from "../../../../components/loading/loading";
import { AuthContext } from "../../../../navigation/index";
import * as MediaLibrary from 'expo-media-library';

// create a component
const CameraCouvert = ({ route, navigation }) => {
  const { form1 } = route.params;
  const {screen, setScreen} = useContext(AuthContext);
  const cameraRef = useRef();
  const [startCamera, setStartCamera] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toLoad, setToLoad] = useState(null);

  const __retakePicture = () => {
    setCapturedImage(null);
    setPreviewVisible(false);
    setIsModalVisible(false);
    __startCamera();
  };

  const reInitLoading = () => {
    setIsLoading(false);
    setToLoad(null);
  }

  const __validPicture = () => {
    if(capturedImage){
      MediaLibrary.requestPermissionsAsync(false)
      .then(
        MediaLibrary.createAssetAsync(capturedImage.uri)
        .then((album) => {
            console.log('Image saved:'+ album);
            navigation.navigate("prop_livre4", {navigation: navigation, form1: form1, couverture: album});
        })
        .catch((error) => console.log(error))
      )
      .catch((error) => console.log(error))
    }
  };

  const __startCamera = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    if (status === "granted") {
      // start the camera
      setStartCamera(true);
    } else {
      Alert.alert("Access denied");
    }
  };

  useEffect(() => {
    if(!startCamera || (screen == scrCamera)){
      setScreen(scrCamera);
      __startCamera();
    }

    //called when the component dismounts
    return () => {
      setScreen(""); //allow to show again the tab bar from index navigation
    };
  }, []);

  const __takePicture = async () => {
    if (startCamera) {
      cameraRef.current.takePictureAsync({'quality': 1})
      .then((photo) => {
        console.log(photo);
        //photo.id = tab.length + 1;
        //setTab([...tab, photo]);
        setPreviewVisible(true);
        setCapturedImage(photo);
        setIsModalVisible(true);
        reInitLoading();
      })
      .catch((error) => {console.log(error);})
    }else{
      console.log('camera not started!');
    }
  };
  const [flashMode, setFlashMode] = useState("off");
  const [cameraType, setCameraType] = useState("back");

  const __handleFlashMode = () => {
    if (flashMode === FlashMode.torch) {
      setFlashMode(FlashMode.off);
    } else if (flashMode === FlashMode.off) {
      setFlashMode(FlashMode.torch);
    } else {
      setFlashMode(FlashMode.auto);
    }
    console.log(flashMode);
  };
  const __switchCamera = () => {
    if (cameraType === "back") {
      setCameraType("front");
    } else {
      setCameraType("back");
    }
  };
  return (
    <View style={{flex: 1, top: 0, backgroundColor: "black",}}>
    
    {isLoading && toLoad}

    {
            (previewVisible && capturedImage) ? (
              <CameraPrev
                photo={capturedImage}
                retakePicture={__retakePicture}
                validPicture={__validPicture}
                isModalVisible={isModalVisible}
                navigation={navigation}
              />
            ) : (

            <View
              style={{
                flex: 1,
              }}
            >
        
              <Camera
                type={cameraType}
                flashMode={flashMode}
                style={{ flex: 1 }}
                ref={cameraRef}
              >
                
              </Camera>
     
              <View
                style={{
                  bottom: 0,
                  width: "100%",
                  backgroundColor: "white",
                  flexDirection: "row",
                  justifyContent: "space-between"
                }}
              >
              
                <TouchableOpacity onPress={__handleFlashMode} style={styles.action}>
                    {flashMode === "off" ? (
                      <Ionicons name="flash-off-outline" size={30} color="black" />
                    ) : (
                      <Ionicons name="flash-outline" size={30} color="black" />
                    )}
                </TouchableOpacity>

                <TouchableOpacity onPress={() => {setIsLoading(true); setToLoad(<Loading callback={__takePicture}/>);}} style={styles.action}>
                    <EvilIcons name="camera" size={45} color="black" />
                </TouchableOpacity>

                <TouchableOpacity onPress={__switchCamera} style={styles.action}>
                    {cameraType === "front" ? (
                      <Ionicons
                        name="camera-reverse-outline"
                        size={35}
                        color="black"
                      />
                    ) : (
                      <Ionicons
                        name="camera-reverse-outline"
                        size={35}
                        color="black"
                      />
                    )}
                </TouchableOpacity>

              </View>
            </View>
          )
    }
    <TouchableOpacity
              style={{
                position: "absolute",
                right: 5,
                top: 5,
                elevation: 50,
                zIndex: 50,
              }}
              onPress={() => navigation.goBack()}
            >
              <AntDesign name="close" size={40} color="red" />
    </TouchableOpacity> 
  </View>
  );
};

const styles = StyleSheet.create({
  action: {
    padding: 20,
  },
});

export default CameraCouvert;
