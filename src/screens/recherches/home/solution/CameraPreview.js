import { EvilIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ImageBackground,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Gallery from "./Gallery";

const CameraPreview = ({
  photo,
  retakePicture,
  validPicture,
  cpt,
  isModalVisible,
  setIsModalVisible,
  images,
  setImages,
  navigation,
}) => {
  const [showGallery, setShowGallery] = useState(false);
  return (
    <View>
      {photo && (
        <Modal
          visible={isModalVisible}
          onRequestClose={() => setIsModalVisible(false)}
        >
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
                bottom: 5,
                flexDirection: "row",
                flex: 1,
                width: "100%",
                padding: 20,
                justifyContent: "flex-end",
              }}
            >
              <TouchableOpacity onPress={retakePicture}>
                <EvilIcons name="trash" size={45} color="red" />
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
                justifyContent: "center",
              }}
            >
              <TouchableOpacity
                onPress={validPicture}
                style={{
                  backgroundColor: "#4CD4FF",
                  borderRadius: 10,
                  padding: 10,
                }}
              >
                <Text
                  style={[
                    {
                      alignItems: "center",
                      alignSelf: "center",
                      fontSize: 20,
                    },
                  ]}
                >
                  + Ajouter une photo
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                position: "absolute",
                bottom: 20,
                flexDirection: "row",
                flex: 1,
                justifyContent: "flex-end",
                backgroundColor: "white",
                borderRadius: 55,
                width: 50,
                height: 50,
                alignItems: "center",
                justifyContent: "center",
                left: 10,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 20,
                },
                shadowOpacity: 0.76,
                shadowRadius: 11.14,
              }}
            >
              <TouchableOpacity onPress={() => setShowGallery(true)}>
                <Text style={{ fontSize: 20 }}>{cpt}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
      {showGallery && (
        <Modal>
          <Gallery
            images={images}
            setImages={setImages}
            setShowGallery={setShowGallery}
            navigation={navigation}
          />
        </Modal>
      )}
    </View>
  );
};
export default CameraPreview;
