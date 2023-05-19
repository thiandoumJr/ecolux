import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import { blue } from "../../../assets/constants";

const HeaderCorr = ({ item, navigation }) => {
  return (
    <View style={styles.bande}>
      <TouchableOpacity
        style={styles.left}
        // onPress={() =>
        //   navigation.navigate("chapitre", {
        //     item: item,
        //   })
        // }
        onPress={() => navigation.goBack()}
      >
        <AntDesign name="left" size={30} color="black" />
      </TouchableOpacity>
      <View>
        {item.couverture == null ? (
          <Image
            style={styles.imageH}
            source={require("../../../assets/favicon.png")}
            resizeMode="contain"
          />
        ) : (
          <Image
            style={styles.imageH}
            source={{ uri: item.couverture }}
            resizeMode="cover"
          />
        )}
      </View>
      <View style={styles.contentH}>
        <Text numberOfLines={1} style={styles.titleLivre}>
          {item.nom != null ? item.nom : "inconnu"}
        </Text>
        <Text numberOfLines={1} style={[styles.normalTextH]}>
          {item.matieres[0] != undefined ? item.matieres[0].nom : "inconnu"}
        </Text>
      </View>
      <View>
        <Text
          numberOfLines={1}
          style={[styles.right, { marginTop: 20, marginRight: 15 }]}
        >
          {item.maison_edition != null ? item.maison_edition.nom : "inconnu"}
        </Text>
        <Text
          numberOfLines={1}
          style={[styles.right, { marginBottom: 10, marginRight: 15 }]}
        >
          2000
        </Text>
        <Text numberOfLines={1} style={styles.right}>
          {item.classes[0] != undefined ? item.classes[0].aliases : "inconnu"}
        </Text>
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
  titleLivre: {
    fontSize: 22,
    marginBottom: 10,
    marginTop: 20,
  },
  normalTextH: {
    fontSize: 17,
  },
  left: {
    alignSelf: "center",
    justifyContent: "center",
  },
  imageH: {
    width: 70,
    height: 80,
    borderRadius: 10,
    margin: 5,
    marginTop: 20,
  },
  contentH: {
    flex: 1,
  },
});

export default HeaderCorr;
