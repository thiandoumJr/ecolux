//import liraries
import React from "react";

import {
  Image,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ImageViewer from "react-native-image-zoom-viewer";
import { AntDesign } from "@expo/vector-icons";
import { blue } from "../../../../assets/constants";

// create a component
const Images = ({ route, navigation }) => {
  const { item } = route.params;
  const { item2 } = route.params;
  const { item3 } = route.params;
  console.log(route);
  const images = item2;

  return (
    <SafeAreaView>
    <Modal visible={true} transparent={true}>
      <View style={styles.bande}>
        <TouchableOpacity
          style={styles.left}
          onPress={() =>
            navigation.navigate("chapitre", {
              item: item3,
            })
          }
        >
          <AntDesign name="left" size={30} color="black" />
        </TouchableOpacity>
        <View>
          {item3.couverture == null ? (
            <Image
              style={styles.imageH}
              source={require("../../../../assets/favicon.png")}
              resizeMode="contain"
            />
          ) : (
            <Image
              style={styles.imageH}
              source={{ uri: item3.couverture }}
              resizeMode="cover"
            />
          )}
        </View>
        <View style={styles.contentH}>
          <Text numberOfLines={1} style={styles.titleLivre}>
            {item3.nom != null ? item3.nom : "inconnu"}
          </Text>
          <Text numberOfLines={1} style={[styles.normalTextH]}>
            {item3.matieres[0] != undefined ? item3.matieres[0].nom : "inconnu"}
          </Text>
        </View>
        <View>
          <Text
            numberOfLines={1}
            style={[styles.right, { marginTop: 20, marginRight: 30 }]}
          >
            {item3.maison_edition != null
              ? item3.maison_edition.nom
              : "inconnu"}
          </Text>
          <Text
            numberOfLines={1}
            style={[styles.right, { marginBottom: 10, marginRight: 30 }]}
          >
            2000
          </Text>
          <Text numberOfLines={1} style={styles.normalText}>
            {item3.classes[0] != undefined
              ? item3.classes[0].aliases
              : "inconnu"}
          </Text>
        </View>
      </View>
      <ImageViewer imageUrls={images} />
    </Modal>
    </SafeAreaView>
  );
};
export default Images;

const styles = StyleSheet.create({
  bande: {
    flexDirection: "row",
    backgroundColor: blue,
    height: 110,
    borderBottomColor: "black",
    borderBottomWidth: 2,
  },
  imageH: {
    width: 70,
    height: 80,
    borderRadius: 10,
    margin: 10,
    marginTop: 20,
  },
  normalTextH: {
    fontSize: 20,
  },
  left: {
    alignSelf: "center",
    justifyContent: "center",
  },
  contentH: {
    flex: 1,
  },
  titleLivre: {
    fontSize: 30,
    marginBottom: 10,
    marginTop: 20,
  },
});
