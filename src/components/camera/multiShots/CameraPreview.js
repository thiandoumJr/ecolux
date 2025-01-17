import { EvilIcons, Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Image,
  Modal,
  Text,
  TouchableOpacity,
  View, Dimensions
} from "react-native";
import { blue } from "../../../../assets/constants";

const CameraPreview = ({
  photo,
  retakePicture,
  validPicture,
  cpt,
  previewVisible,
  setPreviewVisible,
  setShowGallery,
  images,
  setImages,
  dimCamera
}) => {
  return (
    <View 
    style={{
      position: 'absolute',
      flex: 1,
      width: Dimensions.get("screen").width, 
      height: Dimensions.get("screen").height, 
      borderWidth: 0,
      elevation: 2000,
      zIndex: 2000,
    }}>
      {photo && (
        <Modal
          visible={previewVisible}
          onRequestClose={() => setPreviewVisible(false)}
          transparent={false}
          animationType="fade"
        >
          <View
              style={{
                  flex: 1,
                  backgroundColor: "black",
                  flexDirection: "column",
                  justifyContent: "space-around"
              }}
          >
            <View style={{maxHeight: 75}}></View>

            <Image
              source={{ uri: photo && photo.uri }}
              style={{
                ...dimCamera
              }}
              resizeMode = "contain"
            />

            <View style={{
                  bottom: 0,
                  width: "100%",
                  height : 75,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  backgroundColor: "black",
                  alignItems: 'center',
                  paddingHorizontal: 5
                }}
            >

                <TouchableOpacity onPress={() => {setShowGallery(true); validPicture();}}
                  style={{
                    backgroundColor: "white",
                    borderRadius: 50,
                    borderWidth: 1,
                    width: 45,
                    height: 45,
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                  <Text style={{  fontSize: 20, color: "black"}}>{cpt}</Text>
                </TouchableOpacity>
      
                <TouchableOpacity
                    onPress={validPicture}
                    style={{
                      backgroundColor: blue,
                      borderWidth: 1,
                      borderRadius: 10,
                      paddingHorizontal: 10,
                      flexDirection: "row",
                      alignItems: 'center'
                    }}
                >
                    <Ionicons name='add-circle-outline' color="black" size={35}/>
                    <Text style={{  fontSize: 18, color: "black"}}>Compléter</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={retakePicture} 
                  style={{
                    backgroundColor: "red",
                    borderRadius: 50,
                    borderWidth: 1,
                    width: 45,
                    height: 45,
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                  <EvilIcons name="trash" size={35} color="black" />
                </TouchableOpacity>

            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

export default CameraPreview;
