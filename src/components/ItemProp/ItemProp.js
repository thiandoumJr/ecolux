import React from "react";
import {
  Image, StyleSheet, Text,
  TouchableOpacity,
  View
} from "react-native";
import { blue } from "../../../assets/constants";
import StarRating from "../star/StarRating";
const ItemProp = ({ item, navigation }) => (
  <TouchableOpacity
    onPress={() =>
      navigation.navigate("correction", {
        item: item,
        item2: item2,
      })
    }
  >
    <View style={{ marginLeft: 10 }}>
      <View>
        <Text style={{ fontSize: 20 }}>#{`${item.eleve.id}`}</Text>
      </View>
      <View style={{ flexDirection: "row" }}>
        <View style={styles.imagediv}>
          {item.eleve.photo == null ? (
            <Image
              style={styles.image}
              source={require("../../../assets/favicon.png")}
              resizeMode="cover"
            />
          ) : (
            <Image
              style={styles.image}
              source={{ uri: item.eleve.photo }}
              resizeMode="cover"
            />
          )}
        </View>
        <View style={styles.milieudiv}>
          <Text numberOfLines={1} style={styles.itemTitle}>
            {`${item.eleve.prenom}`} {`${item.eleve.nom}`}
          </Text>
          <Text numberOfLines={1} style={{ fontSize: 15, marginTop: 5 }}>
            {/* {`${item.updated_at}`} */}
            Il ya 3 mois
          </Text>
        </View>
        <View style={styles.pointdiv}>
          <View>
            <Text numberOfLines={1} style={styles.point}>
              {`${item.nb_points}`}
              {" /20"}
            </Text>
            <Text style={styles.point}>points</Text>
          </View>
          <View style={{marginRight: 20}}>
            <Text
              numberOfLines={1}
              style={{ fontSize: 12, marginTop: 20}}
            >
              255 notations d'eleves
            </Text>
          </View>
        </View>
      </View>
      <View>
        <Text numberOfLines={1} style={{ fontSize: 13, marginBottom: 5 }}>
          {`${item.nb_telechargements}`} téléchargements
        </Text>
      </View>
      <View style={{ flexDirection: "row" }}>
        <View style={{ marginRight: 5 }}>
          <Text numberOfLines={1} style={{ fontSize: 13, marginBottom: 5 }}>
            Explication
          </Text>
        </View>
        <View style={{ marginTop: 3 }}>
          <StarRating rating={4} />
        </View>
      </View>
      <View style={{ flexDirection: "row" }}>
        <View style={{ marginRight: 20 }}>
          <Text numberOfLines={1} style={{ fontSize: 13, marginBottom: 5 }}>
            Lisibilité
          </Text>
        </View>
        <View style={{ marginTop: 3 }}>
          <StarRating rating={4} />
        </View>
      </View>
      <View style={{ flexDirection: "row" }}>
        <View
          style={{
            flex: 1,
            height: 0.5,
            backgroundColor: "black",
            marginLeft: 30,
            marginRight: 30,
          }}
        />
      </View>
    </View>
  </TouchableOpacity>
);
export default ItemProp;
const styles = StyleSheet.create({
  point: {
    fontWeight: "700",
    fontSize: 15,
  },
  pointdiv: {
    borderColor: "black",
    borderRadius: 50,
    backgroundColor: blue,
    height: 65,
    width: 70,
    borderWidth: 1,
    marginBottom: 2,
    marginTop: 7,
    paddingTop: 5,
    alignItems: "center",
    flex: 1,
    marginRight: 15,
  },
  imagediv: {
    marginRight: 15,
    marginLeft: 15,
    flex: 1,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 80,
  },
  milieudiv: {
    flex: 3,
  },
  itemTitle: {
    fontSize: 18,
  },
});
