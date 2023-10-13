import { EvilIcons, Ionicons } from "@expo/vector-icons";
import React, { useState} from "react";
import {
  ImageBackground,
  Modal,
  Text,
  TouchableOpacity,
  View, StyleSheet
} from "react-native";
import { blue } from "../../../../../assets/constants";

const CameraPrev = ({
  photo,
  retakePicture,
  validPicture,
  isModalVisible,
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
      zIndex: 1000,}}>
      {photo && (
        <Modal
          visible={isModalVisible}
          onRequestClose={() => retakePicture()}
          style={{flex: 1}}
        >
          <View
            style={{
              backgroundColor: "transparent",
              flex: 1,
            }}
          >
            <ImageBackground
              source={{ uri: photo.uri }}
              style={{
                flex: 1
              }}
            />

            <View
              style={{
                  position: "absolute",
                  bottom: 0,
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-around",
                  alignItems: 'center',
                  marginBottom: 10
              }}
            >
              
              <TouchableOpacity onPress={() => validPicture()}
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
      
              <TouchableOpacity onPress={retakePicture} 
                style={{
                  backgroundColor: "red",
                  borderRadius: 55,
                  width: 50,
                  height: 50,
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                <EvilIcons name="trash" size={30} color="black" />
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
