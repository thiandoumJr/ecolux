//import liraries
import { useContext, useEffect, useRef, useState } from "react";

import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as MediaLibrary from 'expo-media-library';
import { Alert, Dimensions, Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import { compressImageQuality, scrCamera } from "../../../../assets/constants";
import { AuthContext } from "../../../navigation";
import Loading from "../../loading/loading";
import CameraPrev from "./CameraPrev";

// create a component
const CameraOneShot = ({ photoShot, setPhotoShot, setIsCameraActive }) => {
  const {screen, setScreen} = useContext(AuthContext);
  const cameraRef = useRef();
  const [startCamera, setStartCamera] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [dimCamera, setDimCamera] = useState({flex: 1});
  const [toLoad, setToLoad] = useState(null);
  const [permission, requestCameraPermission] = useCameraPermissions();
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();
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

  const __validPicture = async () => {
    if(capturedImage){

        if (permissionResponse && permissionResponse.status !== 'granted') {
          await requestPermission();
        }

        MediaLibrary.createAssetAsync(capturedImage.uri)
        .then((album) => {
            //console.log('Image saved:'+ album);
            setPreviewVisible(false);
            if (Platform.OS == 'android') {
              setPhotoShot(album);
            } else if (Platform.OS == 'ios') {
              setPhotoShot(capturedImage);
            } else {
              setPhotoShot(album);
            }
            setIsCameraActive(false);
        
        })
        .catch((error) => console.log(error));
    }
  };

  const __startCamera = async () => {
    const { status } = await requestCameraPermission();

    if (status === "granted") {
      // start the camera
      setStartCamera(true);
    } else {
      Alert.alert("Accés camera refusé");
    }
  };

  const definingDimCamera = async () => {
    
    //console.log(sizes);
    let width = Dimensions.get("window").width;
    let height = Dimensions.get("window").height;

    //console.log(width);
    let A4_PAPER_HEIGHT_mm = 297;
    let A4_PAPER_WIDTH_mm = 210;


    if (width < height) {
      setDimCamera({height: parseInt((A4_PAPER_HEIGHT_mm * width)/A4_PAPER_WIDTH_mm), width: width});
    } else {
      setDimCamera({height: height, width: parseInt((A4_PAPER_WIDTH_mm * height) / A4_PAPER_HEIGHT_mm)});
    }

    

    /*let sizes = await cameraRef.current.getAvailablePictureSizesAsync("4:3");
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
      //console.log({height: parseInt((closest.height * width)/closest.width), width: width});
      //console.log({height: closest.height, width: closest.width});
      //console.log({height: parseInt((A4_PAPER_HEIGHT_mm * width)/A4_PAPER_WIDTH_mm), width: width});
    }*/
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
      cameraRef.current.takePictureAsync({
        quality: compressImageQuality, 
        // These are the only options needed for portrait orientation
        skipProcessing: Platform.OS == 'ios', // True for iOS, false for Android
        forceUpOrientation: true,
        fixOrientation: true
      })
      .then((photo) => {
        //console.log(photo);
        if (photo) {
          //photo.id = tab.length + 1;
          //setTab([...tab, photo]);
          setCapturedImage(photo);
          setIsModalVisible(true);
          reInitLoading();
          setTimeout(() => {
            setPreviewVisible(true);
          }, 100);
        }
      })
      .catch((error) => {
        reInitLoading();
        console.log(error);
      })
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
    <View style={{
      position: "absolute",
      flex: 1,
      backgroundColor: "black",
      width: Dimensions.get("window").width, 
      height: Dimensions.get("window").height, 
      borderWidth: 0,
      elevation: 500,
      zIndex: 500,
    }}>

    {screen != scrCamera && config()}
    
    {isLoading && toLoad}

    {
            (previewVisible && capturedImage) ? (
              <CameraPrev
                photo={capturedImage}
                retakePicture={__retakePicture}
                validPicture={__validPicture}
                isModalVisible={isModalVisible}
                dimCamera={dimCamera}
              />
            ) : (

              <View
                style={{
                  flex: 1,
                  backgroundColor: "black",
                  flexDirection: "column"
                }}
              >
          
                <View style={(dimCamera.height && dimCamera.width ? 
                              (
                                (Platform.OS == "ios" ?
                                  {backgroundColor: "black", height: parseInt(((Dimensions.get("window").height - dimCamera.height) * 1)/4)} 
                                  :
                                  {backgroundColor: "black", height: parseInt((Dimensions.get("window").height - dimCamera.height)/2)} 
                                )
                              )
                            : {backgroundColor: "black", height: 75} 
                        )}>
                </View>
          
                <CameraView
                    facing={cameraType}
                    enableTorch={torchState}
                    style={{...dimCamera}}
                    ref={cameraRef}
                    ratio="4:3"
                >
                            
                </CameraView>
        
        
                <View style={{
                      borderWidth: 0,
                      width: Dimensions.get("window").width, 
                      height: (dimCamera.height && dimCamera.width ? 
                        (
                          (Platform.OS == "ios" ?
                            parseInt(((Dimensions.get("window").height - dimCamera.height) * 3)/4)
                            :
                            parseInt((Dimensions.get("window").height - dimCamera.height)/2) 
                          )
                        ) 
                        : 75),
                      backgroundColor: "black",
                      flexDirection: "row",
                      justifyContent: "space-around",
                      alignItems: (Platform.OS == "ios" ?
                          "flex-start"
                        :
                          "center" 
                      ),
                      paddingTop: (Platform.OS == "ios" ?
                        30
                        :
                        undefined
                      ), 
                    }}                      
                >
                  <TouchableOpacity onPress={__switchTorch} style={styles.action}>
                    {torchState == false ? (
                    <Ionicons name="flash-off-outline" size={30} color="white" />
                    ) : (
                    <Ionicons name="flash-outline" size={30} color="white" />
                    )}
                  </TouchableOpacity>
        
                  <TouchableOpacity onPress={() => {setIsLoading(true); setToLoad(<Loading callback={__takePicture}/>);}} style={styles.action}>
                    <Ionicons name="camera-outline" size={35} color="white" />
                  </TouchableOpacity>
        
                  {/*<TouchableOpacity onPress={__switchCamera} style={styles.action}>
                    {cameraType === "front" ? (
                    <Ionicons name="camera-reverse-outline" size={35} color="white"/>
                    ) : (<Ionicons name="camera-reverse-outline" size={35} color="white"/>
                    )}
                    </TouchableOpacity>*/}
                </View>
              </View>
          )
    }

  </View>
  );
};

const styles = StyleSheet.create({
  action: {
    padding: 20,
  },
});

export default CameraOneShot;
