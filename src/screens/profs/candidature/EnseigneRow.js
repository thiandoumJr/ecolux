import React from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { AntDesign } from "@expo/vector-icons";

const EnseigneRow = ({ rowsData, deleteTableRows, handleChange }) => {
  return (
    <View>
      {rowsData.map((data, index) => {
        const { nom } = data;
        return (
          <View key={index} style={{ flexDirection: "row", marginHorizontal: 5 }}>
            <View style={{marginRight: 10}}>
              <TextInput
                style={{
                  height: 40,
                  width: 270,
                  borderWidth: 1,
                  marginTop: 5,
                  alignSelf: "center",
                  paddingHorizontal: 10,
                }}
                defaultValue={nom}
                placeholder="Nom"
                onChangeText={(itemValue) =>
                  handleChange(index, "nom", itemValue)
                }
              />
            </View>
            <View style={{ marginTop: 10 }}>
              <TouchableOpacity
                onPress={() => deleteTableRows(index)}
                style={{ flex: 1 }}
              >
                <View style={{ marginRight: 25 }}>
                  <AntDesign name="minuscircleo" size={25} color="red" />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default EnseigneRow;
