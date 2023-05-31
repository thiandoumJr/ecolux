import { EvilIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ImageBackground,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const CameraPrev = ({
  photo,
  retakePicture,
  validPicture,
  isModalVisible,
  setIsModalVisible,
}) => {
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
                  Valider
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};
export default CameraPrev;
