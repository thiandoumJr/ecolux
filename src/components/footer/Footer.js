import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import CustomButton from "../customButton/CustomButton";

import { Entypo, AntDesign, MaterialIcons, Feather } from "@expo/vector-icons";

const Footer = ({ onPrevious, onNext, disConnect }) => {
  return (
    <View style={styles.content}>
      <View style={styles.fixToText}>
        <TouchableOpacity style={styles.left} onPress={onPrevious}>
          <AntDesign name="left" size={30} color="#3B71F3" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.left} onPress={onNext}>
          <AntDesign name="right" size={30} color="#3B71F3" />
        </TouchableOpacity>

        {/* <CustomButton
          text="Precedent"
          onPress={onPrevious}
          type="PRIMARY"
          disabled={page.previous == null ? true : false}
          style={styles.searchButton}
        /> */}
        {/* <CustomButton
          text="Suivant"
          onPress={onNext}
          type="PRIMARY"
          style={styles.searchButton}
          disabled={page.next == null ? true : false}
        /> */}
      </View>
      <View style={styles.footer}>
        <View style={{    marginLeft: 20}}>
          <Entypo name="open-book" size={30} color="#3B71F3" />
        </View>
        <View style={{    marginLeft: 20}}> 
          <Feather name="settings" size={30} color="#3B71F3" />
        </View>
        <View style={{    marginLeft: 20}}>
          <TouchableOpacity style={styles.right} onPress={disConnect}>
            <MaterialIcons name="logout" size={30} color="#3B71F3" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  content: {
    marginLeft: 20,
    marginRight: 20,
    marginBottom: 10,
  },
  fixToText: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  footer: {
    gap: 28,
    flexDirection: "row",
    alignSelf: "flex-end",

  },
});
export default Footer;
