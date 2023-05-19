//import liraries
import React, { useEffect, useState } from "react";

import {
  AntDesign, EvilIcons, Ionicons,
  MaterialCommunityIcons
} from "@expo/vector-icons";
import { Camera, FlashMode } from "expo-camera";
import {
  Alert,
  ImageBackground, TouchableOpacity,
  View
} from "react-native";
import { API_SERVER, getToken } from "../../../../assets/constants";

const CameraPreview = ({ photo, retakePicture, savePicture }) => {
  return (
    <View
      style={{
        backgroundColor: "transparent",
        flex: 1,
        width: "100%",
        height: "100%",
      }}
    >
      <ImageBackground
        source={{ uri: photo && photo.uri }}
        style={{
          flex: 1,
        }}
      />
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
        <TouchableOpacity onPress={retakePicture}>
          <MaterialCommunityIcons
            name="camera-retake-outline"
            size={30}
            color="black"
          />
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
        <TouchableOpacity onPress={savePicture}>
          <Ionicons name="save-outline" size={35} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

// create a component
const CameraComp = ({ route, navigation }) => {
  const [startCamera, setStartCamera] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);

  let camera;
  const __retakePicture = () => {
    setCapturedImage(null);
    setPreviewVisible(false);
    __startCamera();
  };

  const __savePicture = async () => {
    // create form data with the photo

    const token = await getToken();
    const data = new FormData();
    let path = capturedImage.uri.split("/");

    data.append("url", {
      uri: capturedImage.uri,
      type: "image/jpeg",
      name: path[path.length - 1],
    });
    console.log(capturedImage);
    try {
      // send the photo to the backend
      const response = await fetch(`${API_SERVER}/api/photos/`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
          Authorization: "token " + token,
        },
        body: data,
      });

      // handle response
      const result = await response.json();
      alert("saved successfully")
    } catch (error) {
      console.log(error);
      Alert.alert("Failed to upload photo");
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
    __startCamera();
  });

  const __takePicture = async () => {
    if (!camera) return;
    const photo = await camera.takePictureAsync();
    console.log(photo);
    setPreviewVisible(true);
    setCapturedImage(photo);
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
        width: "100%",
        height: "100%",
      }}
    >
      {previewVisible && capturedImage ? (
        <CameraPreview
          photo={capturedImage}
          retakePicture={__retakePicture}
          savePicture={__savePicture}
        />
      ) : (
        <Camera
          type={cameraType}
          flashMode={flashMode}
          zoom={0}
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
      )}
      <TouchableOpacity
        style={{ position: "absolute", right: 5, top: 5 }}
        onPress={() => navigation.goBack()}
      >
        <AntDesign name="close" size={55} color="red" />
      </TouchableOpacity>
    </View>
  );
};
export default CameraComp;
