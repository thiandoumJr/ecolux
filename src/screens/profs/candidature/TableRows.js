import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { AntDesign } from "@expo/vector-icons";

const TableRows = ({ rowsData, deleteTableRows, handleChange }) => {
  return (
    <View>
      {rowsData.map((data, index) => {
        const { categorie, matiere } = data;
        return (
          <View key={index} style={{ flexDirection: "row" }}>
            <View style={{ marginHorizontal: 5 }}>
              <View style={{ borderWidth: 1, marginTop: 5, paddingBottom: 10 }}>
                <Picker
                  selectedValue={categorie}
                  style={{
                    height: 30,
                    width: 140,
                  }}
                  mode="dialog"
                  onValueChange={(itemValue) =>
                    handleChange(index, "categorie", itemValue)
                  }
                >
                  <Picker.Item label="Categorie" value="" />
                  <Picker.Item label="Science" value="science" />
                  <Picker.Item label="Litterature" value="litterature" />
                </Picker>
              </View>
            </View>
            <View style={{ marginHorizontal: 5 }}>
              <View style={{ borderWidth: 1, marginTop: 5, paddingBottom: 10 }}>
                <Picker
                  selectedValue={matiere}
                  style={{
                    height: 30,
                    width: 135,
                  }}
                  mode="dialog"
                  onValueChange={(itemValue) =>
                    handleChange(index, "matiere", itemValue)
                  }
                >
                  <Picker.Item label="Matiere" value="" />
                  <Picker.Item label="Francais" value="fr" />
                  <Picker.Item label="Anglais" value="ang" />
                  <Picker.Item label="HG" value="hg" />
                  <Picker.Item label="SVT" value="svt" />
                  <Picker.Item label="Mathematique" value="math" />
                  <Picker.Item label="Sciences Physiques" value="pc" />
                </Picker>
              </View>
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

export default TableRows;
