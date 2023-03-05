import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import { blue } from "../../../assets/constants";

const HeaderCorr = ({ item, nav }) => {
  return (
    <View style={styles.bande}>
        <TouchableOpacity
          style={styles.left}
          onPress={() =>
            navigation.navigate("chapitre", {
              item: item,
            })
          }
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
            style={[styles.right, { marginTop: 20, marginRight: 30 }]}
          >
            {item.maison_edition != null
              ? item.maison_edition.nom
              : "inconnu"}
          </Text>
          <Text
            numberOfLines={1}
            style={[styles.right, { marginBottom: 10, marginRight: 30 }]}
          >
            2000
          </Text>
          <Text numberOfLines={1} style={styles.normalText}>
            {item.classes[0] != undefined
              ? item.classes[0].aliases
              : "inconnu"}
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
    borderBottomColor: "black",
    borderBottomWidth: 2,
  },
  right: {
    fontSize: 15,
  },
  titleLivre: {
    fontSize: 30,
    marginBottom: 10,
    marginTop: 20,
  },
  normalTextH: {
    fontSize: 20,
  },
  image: {
    width: 70,
    height: 80,
    borderRadius: 10,
    margin: 10,
    marginTop: 20,
  },
  normalText: {
    fontSize: 20,
  },
  left: {
    alignSelf: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
  },
  imageH: {
    width: 70,
    height: 80,
    borderRadius: 10,
    margin: 10,
    marginTop: 20,
  },
  contentH: {
    flex: 1,
  },
});

export default HeaderCorr;
