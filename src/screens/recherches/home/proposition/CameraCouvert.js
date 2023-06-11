//import liraries
import React, { useEffect, useState } from "react";

import { AntDesign, EvilIcons, Ionicons } from "@expo/vector-icons";
import { Camera, FlashMode } from "expo-camera";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import CameraPrev from "./CameraPrev";
import { API_SERVER, getToken } from "../../../../../assets/constants";

// create a component
const CameraCouvert = ({ route, navigation }) => {
  const { id_livre } = route.params;
  const [startCamera, setStartCamera] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [tab, setTab] = useState([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
console.log("camera couvert "+ id_livre)
  const __retakePicture = () => {
    setCapturedImage(null);
    setPreviewVisible(false);
    setTab(tab.slice(0, -1));
    __startCamera();
  };

  const __validPicture = async () => {
    const token = await getToken();

    const formData = new FormData();

    let path = capturedImage.uri.split("/");
    //let nom = path[path.length - 1];
    console.log(capturedImage)

    formData.append("couverture", {
      uri: capturedImage.uri,
      type: "image/jpeg",
      name: "cgggg.jpg"
    });
    console.log(formData);

    try {
      const response = await fetch(API_SERVER+"/api/livres/"+id_livre+"/", {
        method: "PUT",
        headers: {
          "Content-Type": "multipart/form-data",
          "Authorization": "token " + token,
        },
        body: formData
      })
      .then((response) => response.json())
        .then((result) => {
          console.log(result);
          navigation.navigate("prop_livre5", {
            navigation: navigation,
            id_livre: id_livre,
          });
          alert("upload successfully");
        })
      // const responseBody = await response.json();
      
    } catch (error) {
      alert("impossible de se connecter au serveur");
    }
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
      }}
    >
      {previewVisible && capturedImage && (
        <CameraPrev
          photo={capturedImage}
          retakePicture={__retakePicture}
          validPicture={__validPicture}
          setIsModalVisible={setIsModalVisible}
          isModalVisible={isModalVisible}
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
export default CameraCouvert;
