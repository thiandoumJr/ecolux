//import liraries
import React, { useEffect, useState, useContext, useRef } from "react";

import { AntDesign, Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Alert, Text, TouchableOpacity, View, StyleSheet, Dimensions, Platform } from "react-native";
import CameraPrev from "./CameraPrev";
import { API_SERVER, scrCamera, compressImageQuality } from "../../../../../assets/constants";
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
  const [dimCamera, setDimCamera] = useState({flex: 1});
  const [toLoad, setToLoad] = useState(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [flashMode, setFlashMode] = useState("off");
  const [cameraType, setCameraType] = useState("back");
  const [torchState, setTorchState] = useState(false);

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
            //console.log('Image saved:'+ album);
            setPreviewVisible(false);
            if (Platform.OS == "android"){
              navigation.navigate("prop_livre4", {navigation: navigation, form1: form1, couverture: album});
            }else{
              navigation.navigate("prop_livre4", {navigation: navigation, form1: form1, couverture: capturedImage});
            } 
        })
        .catch((error) => console.log(error))
      )
      .catch((error) => console.log(error))
    }
  };

  const __startCamera = async () => {
    const { status } = await requestPermission();

    if (status === "granted") {
      // start the camera
      setStartCamera(true);
    } else {
      Alert.alert("Accés camera refusé");
    }
  };

  const definingDimCamera = async () => {
    let sizes = await cameraRef.current.getAvailablePictureSizesAsync("4:3");
    //console.log(sizes);
    let width = Dimensions.get("window").width;
    //console.log(width);

    let closest = null;
    //console.log(parseInt(sizes[0].toLowerCase().split("x")[0]));
    if((sizes.length > 0) && (sizes[0].toLowerCase().indexOf("x") > 0)){
      closest = {height: parseInt(sizes[0].toLowerCase().split("x")[0]), width: parseInt(sizes[0].toLowerCase().split("x")[1])};
      for (let i=1; i<sizes.length; i++){
        let size = sizes[i];
        if(Math.abs(width - closest.width) > Math.abs(width - parseInt(size.toLowerCase().split("x")[1]))) {
          closest = {height: parseInt(size.toLowerCase().split("x")[0]), width: parseInt(size.toLowerCase().split("x")[1])};
        }
      }
    }
    if(closest && closest.height && closest.width){
      setDimCamera({height: parseInt((closest.height * width)/closest.width), width: width});
    }
    //console.log({height: parseInt((closest.height * width)/closest.width), width: width});
  }

  useEffect(() => {
    if(!startCamera){
      __startCamera();
    }


    definingDimCamera(); 
    
    //called when the component dismounts
    return () => {
      setScreen(""); //allow to show again the tab bar from index navigation
    };
  }, [startCamera]);

  
  const config = () => {
    setScreen(scrCamera);
  }

  const __takePicture = async () => {
    if (startCamera) {
      cameraRef.current.takePictureAsync({'quality': compressImageQuality})
      .then((photo) => {
        //console.log(photo);
        //photo.id = tab.length + 1;
        //setTab([...tab, photo]);
        setCapturedImage(photo);
        setIsModalVisible(true);
        reInitLoading();
        setTimeout(() => {
          setPreviewVisible(true);
        }, 100);
      })
      .catch((error) => {console.log(error);})
    }else{
      console.log('camera not started!');
    }
  };


  const __handleFlashMode = () => {
    if (flashMode == "on") {
      setFlashMode("off");
    } else if (flashMode == "off") {
      setFlashMode("on");
    } else {
      setFlashMode("auto");
    }
  };

  const __switchTorch = () => {
    if (torchState == true) {
      setTorchState(false);
    } else if (torchState == false) {
      setTorchState(true);
    } 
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

    {screen != scrCamera && config()}
    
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
                {dimCamera.height && dimCamera.width && 
                  <View style={{flex: 1, backgroundColor: "white"}}>
                  
                  </View>
                }
          
                
                <CameraView
                  facing={cameraType}
                  enableTorch={torchState}
                  style={{...dimCamera}}
                  ref={cameraRef}
                  ratio="4:3"
                >
                  
                </CameraView>
        
        
                <View style={{
                          bottom: 0,
                          width: "100%",
                          height: (dimCamera.height && dimCamera.width ? parseInt((Dimensions.get("window").height - dimCamera.height) - 50) : 75),
                          backgroundColor: "white",
                          flexDirection: "row",
                          justifyContent: "space-around",
                          alignItems: "center"
                        }}
                >
                  <TouchableOpacity onPress={__switchTorch} style={styles.action}>
                    {torchState == false ? (
                    <Ionicons name="flash-off-outline" size={30} color="black" />
                    ) : (
                    <Ionicons name="flash-outline" size={30} color="black" />
                    )}
                  </TouchableOpacity>
        
                  <TouchableOpacity onPress={() => {setIsLoading(true); setToLoad(<Loading callback={__takePicture}/>);}} style={styles.action}>
                    <Ionicons name="camera-outline" size={35} color="black" />
                  </TouchableOpacity>
        
                  {/*<TouchableOpacity onPress={__switchCamera} style={styles.action}>
                    {cameraType === "front" ? (
                    <Ionicons name="camera-reverse-outline" size={35} color="black"/>
                    ) : (<Ionicons name="camera-reverse-outline" size={35} color="black"/>
                    )}
                    </TouchableOpacity>*/}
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
