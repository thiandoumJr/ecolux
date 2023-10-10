import { EvilIcons, Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ImageBackground,
  Modal,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import Gallery from "./Gallery";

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
  navigation,
}) => {
  return (
    <View 
    style={{
      position: 'absolute',
      backgroundColor: "transparent",
      flex: 1,
      width: "100%",
      height: "100%",
      elevation: 1000,
      zIndex: 1000,
    }}>
      {photo && (
        <Modal
          visible={previewVisible}
          onRequestClose={() => setPreviewVisible(false)}
        >
          <View
            style={{
              backgroundColor: "transparent",
              flex: 1,
            }}
          >
            <ImageBackground
              source={{ uri: photo && photo.uri }}
              style={{
                flex: 1,
              }}
            />
            <View style={{
                  position: "absolute",
                  bottom: 0,
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: 'center',
                  paddingVertical: 10,
                  paddingHorizontal: 5
                }}
            >

                <TouchableOpacity onPress={() => {setShowGallery(true); validPicture();}}
                  style={{
                    backgroundColor: "white",
                    borderRadius: 50,
                    width: 45,
                    height: 45,
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                  <Text style={{ fontSize: 20, color: "black"}}>{cpt}</Text>
                </TouchableOpacity>
      
                <TouchableOpacity
                    onPress={validPicture}
                    style={{
                      backgroundColor: "#4CD4FF",
                      borderRadius: 10,
                      paddingHorizontal: 10,
                      flexDirection: "row",
                      alignItems: 'center'
                    }}
                >
                    <Ionicons name='add-circle-outline' color="black" size={35}/>
                    <Text style={{ fontSize: 18, color: "black"}}>Compléter</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={retakePicture} style={{
                    borderRadius: 50,
                    width: 45,
                    height: 45,
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                  <EvilIcons name="trash" size={45} color="red"/>
                </TouchableOpacity>

            </View>
          </View>
        </Modal>
      )}
     {/* {showGallery && (
        <Modal>
          <Gallery
            images={images}
            setImages={setImages}
            setShowGallery={setShowGallery}
            navigation={navigation}
            setPreviewVisible={setPreviewVisible}
          />
        </Modal>
     )}*/}
    </View>
  );
};

export default CameraPreview;
