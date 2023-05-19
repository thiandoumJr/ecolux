//import liraries
import { AntDesign, Entypo, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import HeaderCorr from "../../../components/header/HeaderCorr";

// create a component
const RetourCorrect = ({ route, navigation }) => {
  const { item } = route.params;
  const { item2 } = route.params;
  const data = item.photos;
  //console.log(route);
  //console.log("propos de correction " + item.eleves[0].nom);

  const Item = ({ item, navigation }) => (
    <View style={{ flexDirection: "column" }}>
      <Text style={styles.numero}>{item.numero}.</Text>
      <TouchableOpacity
        onPress={() =>
          navigation.navigate("img", {
            item: item,
            item2: data,
            item3: item2,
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
      <HeaderCorr item={item2} navigation={navigation}/>

      {/* <TouchableOpacity
        style={styles.leftp}
        onPress={() =>
          navigation.navigate("chapitre", {
            item: item2,
          })
        }
      >
        <AntDesign name="left" size={30} color="black" />
      </TouchableOpacity> */}
      <TouchableOpacity
        style={styles.rightp}
        onPress={() =>
          navigation.navigate("note2", {
            item: item2,
            item1: item
          })
        }
      >
        <Text style={{textDecorationLine: "underline"}}>Retour à la notation</Text>
      </TouchableOpacity>
      {/* <View style={styles.milieu}>
        <View style={{}}>
          <Text style={{ fontSize: 20 }}>Chapitre 2</Text>
        </View>
        <View style={{}}>
          <Entypo name="dot-single" size={25} color="black" />
        </View>
        <View style={{}}>
          <Text style={{ fontSize: 20 }}>Exo 5</Text>
        </View>
      </View> */}

      {/* <View style={styles.milieu2}>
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
            <Pressable
              onPress={() =>
                navigation.navigate("note1", {
                  item: item2,
                  item1: item
                })
              }
            >
              <Text style={styles.note}>Noter</Text>
            </Pressable>
          </View>
        </View>
      </View> */}

      <FlatList
        data={data}
        renderItem={render}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
};
//make this component available to the app
export default RetourCorrect;

const styles = StyleSheet.create({
  leftp: {
    alignSelf: "flex-start",
    justifyContent: "flex-start",
  },
  rightp: {
    alignSelf: "flex-end",
    justifyContent: "flex-end",
  },
  numero: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 10,
    marginBottom: 5,
  },
  milieu: {
    flexDirection: "row",
    justifyContent: "center",
    paddingLeft: 10,
  },
  milieu2: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 10,
  },
  note: {
    fontSize: 15,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});
