import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { AntDesign } from "@expo/vector-icons";

const TableRows = ({ categorieData, rowsData, deleteTableRows, handleChange, matiereData }) => {
  const matierePickerItems = matiereData.map(item => (
    <Picker.Item key={item.aliases} label={item.nom} value={item.aliases} />
  ));

  const categoriePickerItems = categorieData.map(item => (
    <Picker.Item key={item.rang} label={item.nom} value={item.nom} />
  ));

  return (
    <View>
      {rowsData.map((data, index) => {
        const { categorie, matiere } = data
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
                  onValueChange={itemValue => handleChange(index, "categorie", itemValue)}
                >
                  {categoriePickerItems}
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
                  onValueChange={itemValue => handleChange(index, "matiere", itemValue)}
                >
                  {matierePickerItems}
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
