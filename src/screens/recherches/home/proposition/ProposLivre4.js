import { AntDesign, Entypo } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import {
  CheckBox, StyleSheet,
  Text,
  TextInput, TouchableOpacity, View
} from "react-native";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";

const ProposLivre4 = ({ route, navigation }) => {
  const { id_livre } = route.params;

  const Item1 = () => {
    return (
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginHorizontal: 20,
        }}
      >
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"left"} size={25} />
        </View>
        <View
          style={{
            alignSelf: "center",
          }}
        >
          <Text
            style={{
              fontWeight: "900",
              alignSelf: "center",
              fontSize: 16,
              marginTop: 5,
            }}
          >
            Etape 2
          </Text>
        </View>
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"right"} size={25} />
        </View>
      </View>
    );
  };


  return (
    <View>
      <HeaderPropos1 navigation={navigation}  />
      <View>
        <Text
          style={[
            {
              alignItems: "center",
              alignSelf: "center",
              fontSize: 20,
              marginBottom: 10,
              fontWeight: "bold",
            },
          ]}
        >
          Nouvelle Proposition De Livre:
        </Text>
      </View>
      <Item1 />
      <View
        style={{
          borderRadius: 10,
          borderColor: "#000000",
          borderWidth: 1,
          margin: 20,
          padding: 20,
          backgroundColor: "#E8E8E8",
        }}
      >
        <Text
          style={{
            fontWeight: "900",
            fontSize: 20,
          }}
        >
          Page de couverture
        </Text>
        <Text
          style={{
            fontSize: 16,
            marginBottom: 20
          }}
        >
          Continuons en prenant une photo claire de la page de couverture.
        </Text>
        <View>
          <TouchableOpacity onPress={() =>
              navigation.navigate("cam_couv", {
                navigation: navigation,
                id_livre: id_livre
              })
            }>
            <View
              style={{
                alignItems: "center",
                marginRight: 25,
              }}
            >
              <Entypo name="camera" size={45} color="black" />
              <Text style={{ fontSize: 16, borderBottomWidth: 2 }}>
                Phographier
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({});
export default ProposLivre4;
