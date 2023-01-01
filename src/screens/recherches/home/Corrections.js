//import liraries
import { AntDesign, Entypo, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { blue } from "../../../../assets/constants";

// create a component
const Corrections = ({ route, navigation }) => {
  const { item } = route.params;
  const { item2 } = route.params;
  const data = item.photos;
  console.log(route);
  //console.log("propos de correction " + item.eleves[0].nom);

  const Item = ({ item, navigation }) => (
    <View style={{ flexDirection: "column" }}>
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginLeft: 10,
          marginBottom: 5,
        }}
      >
        {item.numero}.
      </Text>
      <TouchableOpacity
        onPress={() =>
          navigation.navigate("img", {
            item: item,
            item2: data,
            item3: item2
          })
        }
      >
        <View style={{ marginBottom: 20, marginLeft: 20, marginRight: 20 }}>
          {item.url == null ? (
            <Image
              style={{ marginLeft: 20 }}
              source={require("../../../../assets/favicon.png")}
              resizeMode="cover"
            />
          ) : (
            <Image
              style={{ height: 200 }}
              source={{ uri: item.url }}
              resizeMode="cover"
            />
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
  const render = ({ item }) => {
    return <Item item={item} navigation={navigation} />;
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.bande}>
        <TouchableOpacity
          style={styles.left}
          onPress={() =>
            navigation.navigate("chapitre", {
              item: item2,
            })
          }
        >
          <AntDesign name="left" size={30} color="black" />
        </TouchableOpacity>
        <View>
          {item2.couverture == null ? (
            <Image
              style={styles.imageH}
              source={require("../../../../assets/favicon.png")}
              resizeMode="contain"
            />
          ) : (
            <Image
              style={styles.imageH}
              source={{ uri: item2.couverture }}
              resizeMode="cover"
            />
          )}
        </View>
        <View style={styles.contentH}>
          <Text numberOfLines={1} style={styles.titleLivre}>
            {item2.nom != null ? item2.nom : "inconnu"}
          </Text>
          <Text numberOfLines={1} style={[styles.normalTextH]}>
            {item2.matieres[0] != undefined ? item2.matieres[0].nom : "inconnu"}
          </Text>
        </View>
        <View>
          <Text
            numberOfLines={1}
            style={[styles.right, { marginTop: 20, marginRight: 30 }]}
          >
            {item2.maison_edition != null
              ? item2.maison_edition.nom
              : "inconnu"}
          </Text>
          <Text
            numberOfLines={1}
            style={[styles.right, { marginBottom: 10, marginRight: 30 }]}
          >
            2000
          </Text>
          <Text numberOfLines={1} style={styles.normalText}>
            {item2.classes[0] != undefined
              ? item2.classes[0].aliases
              : "inconnu"}
          </Text>
        </View>
      </View>

      {/* <HeaderPropos item={item2} nav={navigation} /> */}
      {/* <Header item={item2} nav={navigation} /> */}
      <View
        style={[
          {
            flexDirection: "row",
            justifyContent: "center",
            paddingLeft: 10,
          },
        ]}
      >
        {/* <View style={{ flex: 1 }}>
          <Text>defiler les</Text>
          <Text>propositions</Text>
          <Text>corrections</Text>
        </View> */}
        <View style={{}}>
          <Text style={{ fontSize: 20 }}>Chapitre 2</Text>
        </View>
        <View style={{}}>
          <Entypo name="dot-single" size={25} color="black" />
        </View>
        <View style={{}}>
          <Text style={{ fontSize: 20 }}>Exo 5</Text>
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          alignSelf: "center",
          marginBottom: 10,
        }}
      >
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold" }}>#1 | </Text>
        </View>
        <View>
          <Text style={{ fontSize: 15 }}>200 points</Text>
          <View style={{ flexDirection: "row" }}>
            <MaterialCommunityIcons
              name="file-document-edit-outline"
              size={20}
              color="black"
            />
            <Text
              style={{
                fontSize: 15,
                fontWeight: "bold",
                textDecorationLine: "underline",
              }}
            >
              Noter
            </Text>
          </View>
        </View>
      </View>
      <FlatList
        data={data}
        renderItem={render}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
};
//make this component available to the app
export default Corrections;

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
});
