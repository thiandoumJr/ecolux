//import liraries
import React, { useEffect, useState, useContext, useRef } from "react";

import {
  AntDesign,
  Ionicons
} from "@expo/vector-icons";
import { Camera, FlashMode } from "expo-camera";
import {
  Alert, Text,
  TouchableOpacity,
  View, StyleSheet, Dimensions,
} from "react-native";
import CameraPreview from "./CameraPreview";
import Gallery from "./Gallery";
import { AuthContext } from "../../../../navigation/index";
import Loading from "../../../../components/loading/loading";
import { API_SERVER, blue, scrCamera, compressImageQuality } from "../../../../../assets/constants";


// create a component
const CameraComp = ({ route, navigation }) => {
  const {screen, setScreen, userData, setUserData, propositionCounter, setPropositionCounter, stats, setStats, message, setMessage} = useContext(AuthContext);
  const {livre, chapitre, exo} = route.params;
  const [startCamera, setStartCamera] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [tab, setTab] = useState([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toLoad, setToLoad] = useState(null);
  const [dimCamera, setDimCamera] = useState({flex: 1});
  const cameraRef = useRef();

  const __retakePicture = () => {
    setPreviewVisible(false);
    setCapturedImage(null);
    setTab(tab.slice(0, -1));
  };

  const __validPicture = () => {
    setPreviewVisible(false);
    setCapturedImage(null);
  };

  let camera;

  const __startCamera = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    if (status === "granted") {
      // start the camera
      setStartCamera(true);
    } else {
      Alert.alert("Access denied");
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

  const reInitLoading = () => {
    setIsLoading(false);
    setToLoad(null);
  }

  const config = () => {
    setScreen(scrCamera); 
  }

  const __takePicture = async () => {    
    if (startCamera) {
      cameraRef.current.takePictureAsync({'quality': compressImageQuality})
      .then((photo) => {
        //console.log(photo);
        photo.id = tab.length + 1;
        setTab([...tab, photo]);
        setCapturedImage(photo);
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
    <View
      style={{
        flex: 1,
        top: 0,
        backgroundColor: "black",
        // width: "100%",
        // height: "100%",
      }}
    >
      {screen != scrCamera && config()}

      {isLoading && toLoad}

      {previewVisible && capturedImage && (
        <CameraPreview
          photo={capturedImage}
          retakePicture={__retakePicture}
          validPicture={__validPicture}
          cpt={tab.length}
          setPreviewVisible={setPreviewVisible}
          previewVisible = {previewVisible}
          setShowGallery={setShowGallery}
          images={tab}
          setImages={setTab}
          navigation={navigation}
        />
      )}

     {showGallery && (
        <Gallery
          images={tab}
          setImages={setTab}
          setShowGallery={setShowGallery}
          setPreviewVisible = {setPreviewVisible}
          navigation={navigation}
          livre = {livre}
          chapitre = {chapitre}
          exo = {exo}
          userData={userData}
          propositionCounter={propositionCounter}
          setPropositionCounter={setPropositionCounter}
          stats={stats}
          setStats={setStats}
          message={message}
          setMessage={setMessage}
        /> 
     )}


    <View
      style={{
        flex: 1,
      }}
    >
      {dimCamera.height && dimCamera.width && 
        <View style={{flex: 1, backgroundColor: "white"}}>
        
        </View>
      }

      <Camera
        type={cameraType}
        flashMode={flashMode}
        style={{...dimCamera}}
        ref={cameraRef}
        ratio="4:3"
      >

        
      </Camera>

      <View style={(dimCamera.height && dimCamera.width ? 
                        {position: "absolute", bottom: parseInt((Dimensions.get("window").height - dimCamera.height)/2) + 5, left: 5}
                      : {position: "absolute", bottom: 90, left: 5}
                    )}>
                {tab.length != 0 ? (
                      <TouchableOpacity onPress={() => setShowGallery(true)}
                        style={{
                          backgroundColor: "white",
                          borderRadius: 55,
                          width: 50,
                          height: 50,
                          alignItems: "center",
                          justifyContent: "center",
                        }}>
                        <Text style={{  fontSize: 20, color: "black"}}>{tab.length}</Text>
                      </TouchableOpacity>
                ): ''}
        </View>

        <View style={(dimCamera.height && dimCamera.width ? 
                        {position: "absolute", bottom: parseInt((Dimensions.get("window").height - dimCamera.height)/2) + 5, right: 5}
                      : {position: "absolute", bottom: 90, right: 5}
                    )}>
        {tab.length != 0 ? (
              <TouchableOpacity onPress={() => setShowGallery(true)}
                style={{
                  backgroundColor: blue,
                  borderRadius: 55,
                  width: 50,
                  height: 50,
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                <Ionicons name="checkmark-sharp" size={30} color="black" />
              </TouchableOpacity>
        ): ''}
        </View>


        <View style={{
                  bottom: 0,
                  width: "100%",
                  height: (dimCamera.height && dimCamera.width ? parseInt((Dimensions.get("window").height - dimCamera.height)/2) : 75),
                  backgroundColor: "white",
                  flexDirection: "row",
                  justifyContent: "space-around",
                  alignItems: "center"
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


export default CameraComp;


