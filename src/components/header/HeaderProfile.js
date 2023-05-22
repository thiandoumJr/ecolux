import React from "react";
import {
  StyleSheet, Text, View
} from "react-native";
import { blue } from "../../../assets/constants";

const HeaderProfile = ({ item, navigation }) => {
  return (
    <View style={styles.bande}>
        <Text style={{ fontSize: 36, marginLeft: 30 }}>Mon Profil</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bande: {
    flexDirection: "row",
    backgroundColor: blue,
    height: 80,
    marginBottom: 5,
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
});

export default HeaderProfile;
