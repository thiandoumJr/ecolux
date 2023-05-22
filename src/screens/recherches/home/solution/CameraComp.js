//import liraries
import React, { useEffect, useState } from "react";

import {
  AntDesign,
  EvilIcons,
  Ionicons
} from "@expo/vector-icons";
import { Camera, FlashMode } from "expo-camera";
import {
  Alert, Text,
  TouchableOpacity,
  View
} from "react-native";
import CameraPreview from "./CameraPreview";
import Gallery from "./Gallery";

// create a component
const CameraComp = ({ route, navigation }) => {
  const [startCamera, setStartCamera] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [tab, setTab] = useState([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const __retakePicture = () => {
    setCapturedImage(null);
    setPreviewVisible(false);
    setTab(tab.slice(0, -1));
    __startCamera();
  };

  const __validPicture = () => {
    setCapturedImage(null);
    setPreviewVisible(false);
    __startCamera();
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
    __startCamera();
  });

  const __takePicture = async () => {
    if (!camera) return;
    const photo = await camera.takePictureAsync();
    photo.id = tab.length + 1;
    setTab([...tab, photo]);
    setPreviewVisible(true);
    setCapturedImage(photo);
    setIsModalVisible(true);
  };
  const [flashMode, setFlashMode] = useState("off");
  const [cameraType, setCameraType] = useState(Camera.Constants.Type.back);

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
      {previewVisible && capturedImage && (
        <CameraPreview
          photo={capturedImage}
          retakePicture={__retakePicture}
          validPicture={__validPicture}
          cpt={tab.length}
          setIsModalVisible={setIsModalVisible}
          isModalVisible={isModalVisible}
          setShowGallery={setShowGallery}
          images={tab}
          setImages={setTab}
          navigation={navigation}
        />
      )}
      {showGallery && tab.length != 0 && (
        <Gallery
          images={tab}
          setImages={setTab}
          setShowGallery={setShowGallery}
          navigation={navigation}
        />
      )}

      <Camera
        type={cameraType}
        flashMode={flashMode}
        style={{ flex: 1 }}
        ref={(r) => {
          camera = r;
        }}
      >
        <View
          style={{
            flex: 1,
            width: "100%",
            backgroundColor: "transparent",
            flexDirection: "row",
          }}
        >
          <View
            style={{
              position: "absolute",
              bottom: 0,
              flexDirection: "row",
              flex: 1,
              width: "100%",
              padding: 20,
              justifyContent: "center",
              backgroundColor: "white",
            }}
          >
            <TouchableOpacity onPress={__takePicture}>
              <EvilIcons name="camera" size={45} color="black" />
            </TouchableOpacity>
          </View>
          {tab.length != 0 && (
            <View
              style={{
                position: "absolute",
                bottom: 90,
                flexDirection: "row",
                flex: 1,
                justifyContent: "flex-end",
                backgroundColor: "white",
                borderRadius: 55,
                width: 50,
                height: 50,
                alignItems: "center",
                justifyContent: "center",
                left: 5,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 20,
                },
                shadowOpacity: 0.76,
                shadowRadius: 11.14,
                elevation: 100,
              }}
            >
              <TouchableOpacity onPress={() => setShowGallery(true)}>
                <Text style={{ fontSize: 20 }}>{tab.length}</Text>
              </TouchableOpacity>
            </View>
          )}
          <View
            style={{
              position: "absolute",
              bottom: 0,
              flexDirection: "row",
              flex: 1,
              width: "100%",
              padding: 20,
              justifyContent: "flex-start",
            }}
          >
            <TouchableOpacity onPress={__handleFlashMode}>
              {flashMode === "off" ? (
                <Ionicons name="flash-off-outline" size={30} color="black" />
              ) : (
                <Ionicons name="flash-outline" size={30} color="black" />
              )}
            </TouchableOpacity>
          </View>
          <View
            style={{
              position: "absolute",
              bottom: 0,
              flexDirection: "row",
              flex: 1,
              width: "100%",
              padding: 20,
              justifyContent: "flex-end",
            }}
          >
            <TouchableOpacity onPress={__switchCamera}>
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
      </Camera>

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
export default CameraComp;
