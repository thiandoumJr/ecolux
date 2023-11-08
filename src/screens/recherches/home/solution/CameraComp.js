//import liraries
import React, { useEffect, useState, useContext, useRef } from "react";

import {
  AntDesign,
  EvilIcons,
  Ionicons
} from "@expo/vector-icons";
import { Camera, FlashMode } from "expo-camera";
import {
  Alert, Text,
  TouchableOpacity,
  View, StyleSheet
} from "react-native";
import CameraPreview from "./CameraPreview";
import Gallery from "./Gallery";
import { AuthContext } from "../../../../navigation/index";
import Loading from "../../../../components/loading/loading";
import { API_SERVER, blue, scrCamera } from "../../../../../assets/constants";


// create a component
const CameraComp = ({ route, navigation }) => {
  const {screen, setScreen, userData, setUserData} = useContext(AuthContext);
  const {livre, chapitre, exo} = route.params;
  const [startCamera, setStartCamera] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [tab, setTab] = useState([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toLoad, setToLoad] = useState(null);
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

  const reInitLoading = () => {
    setIsLoading(false);
    setToLoad(null);
  }

  const __takePicture = async () => {    
    if (startCamera) {
      cameraRef.current.takePictureAsync({'quality': 1})
      .then((photo) => {
        console.log(photo);
        photo.id = tab.length + 1;
        setTab([...tab, photo]);
        setPreviewVisible(true);
        setCapturedImage(photo);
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
    <View
      style={{
        flex: 1,
        top: 0,
        backgroundColor: "black",
        // width: "100%",
        // height: "100%",
      }}
    >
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
        />
     )}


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

      <View style={{position: "absolute", bottom: 90, left: 5}}>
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
                <Text style={{ fontSize: 20, color: "black"}}>{tab.length}</Text>
              </TouchableOpacity>
        ): ''}
        </View>

        <View style={{position: "absolute", bottom: 90, right: 5}}>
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
                  height : 75,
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
            <Ionicons name="camera-reverse-outline" size={35} color="black"/>
            ) : (<Ionicons name="camera-reverse-outline" size={35} color="black"/>
            )}
          </TouchableOpacity>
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


