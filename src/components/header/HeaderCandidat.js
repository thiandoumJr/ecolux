import { AntDesign } from "@expo/vector-icons";
import React from "react";
import {
  Pressable, StyleSheet, Text, TouchableOpacity, View
} from "react-native";

const HeaderCandidat = ({ item, navigation }) => {
  return (
    <View style={styles.bande}>
      <View>
        <Text style={{ fontSize: 36 }}>Ma Candidature</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bande: {
    flexDirection: "row",
    backgroundColor: "#4DD4FF",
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

export default HeaderCandidat;
