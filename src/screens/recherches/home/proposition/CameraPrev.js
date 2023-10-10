import { EvilIcons } from "@expo/vector-icons";
import React, { useState} from "react";
import {
  ImageBackground,
  Modal,
  Text,
  TouchableOpacity,
  View, StyleSheet
} from "react-native";
import { green } from "../../../../../assets/constants";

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
                  justifyContent: "space-around"
              }}
            >
              <TouchableOpacity onPress={() => {validPicture();}} style={styles.action}>
                <EvilIcons name="check" size={45} color={green} />
              </TouchableOpacity>

              <TouchableOpacity onPress={retakePicture} style={styles.action}>
                <EvilIcons name="trash" size={45} color="red" />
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
