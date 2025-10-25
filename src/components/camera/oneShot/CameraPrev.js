import { EvilIcons, Ionicons } from "@expo/vector-icons";
import React, { useState} from "react";
import {
  Image,
  Modal,
  Text,
  TouchableOpacity,
  View, StyleSheet
} from "react-native";
import { blue } from "../../../../assets/constants";

const CameraPrev = ({
  photo,
  retakePicture,
  validPicture,
  isModalVisible,
  dimCamera
}) => {

  return (
    <View 
    style={{
      position: 'absolute',
      flex: 1,
      elevation: 1000,
      zIndex: 1000,
    }}
    >
      {photo && (
        <Modal
          visible={isModalVisible}
          onRequestClose={() => retakePicture()}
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
              source={{ uri: photo.uri }}
              style={{
                ...dimCamera
              }}
              resizeMode = "contain"
            />

            <View
              style={{
                  bottom: 0,
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-around",
                  alignItems: 'center',
                  marginBottom: 10,
                  backgroundColor: "black"
              }}
            >
              
              <TouchableOpacity onPress={() => validPicture()}
                      style={{
                        backgroundColor: blue,
                        borderRadius: 55,
                        borderWidth: 1,
                        width: 50,
                        height: 50,
                        alignItems: "center",
                        justifyContent: "center",
                      }}>
                  <Ionicons name="checkmark-sharp" size={35} color="black" />
              </TouchableOpacity>
      
              <TouchableOpacity onPress={retakePicture} 
                style={{
                  backgroundColor: "red",
                  borderRadius: 55,
                  borderWidth: 1,
                  width: 50,
                  height: 50,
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

const styles = StyleSheet.create({
  action: {
    padding: 20,
  },
});

export default CameraPrev;
