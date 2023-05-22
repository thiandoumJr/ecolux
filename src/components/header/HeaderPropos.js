import { AntDesign } from "@expo/vector-icons";
import React from "react";
import {
  Pressable, StyleSheet, Text, TouchableOpacity, View
} from "react-native";
import { blue } from "../../../assets/constants";

const HeaderPropos = ({ navigation }) => {

  return (
    <View style={styles.bande}>
      <View>
        <TouchableOpacity
          style={styles.left}
          onPress={() => navigation.goBack()}
        >
          <AntDesign name="left" size={30} color="black" />
        </TouchableOpacity>
      </View>
      <View>
        <Text style={{ fontSize: 36 }}>Ecolux</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Pressable
          style={{
            alignSelf: "flex-end",
            borderRadius: 7,
            width: 160,
            height: 30,
            borderWidth: 1,
            borderColor: "black",
            backgroundColor: "#40D628",
            marginRight: 10,
            justifyContent: "center",
          }}
          onPress={() =>
            navigation.navigate("prop_livre1")}
        >
          <Text
            style={{
              fontSize: 16,
              alignSelf: "flex-end",
            }}
          >
            Nouvelle Proposition
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bande: {
    flexDirection: "row",
    backgroundColor: blue,
    height: 110,
    marginBottom: 5,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 20,
    },
    shadowOpacity: 0.76,
    shadowRadius: 11.14,
    elevation: 17,
  },
  right: {
    fontSize: 15,
  },
  left: {
    alignSelf: "center",
    justifyContent: "center",
  },
});

export default HeaderPropos;
