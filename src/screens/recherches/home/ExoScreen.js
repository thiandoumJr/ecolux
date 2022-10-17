//import liraries
import React, { Component, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  SafeAreaView,
} from "react-native";
import Header from "../../../components/header/Header";
import Search from "../../../components/search/Search";

// create a component
const ExoScreen = ({ route, navigation }) => {
  const { item } = route.params;
  console.log("item " + item);
  const data = route.params;
  console.log("data " + data);

  const Item = ({ item, navigation }) => (
    <TouchableOpacity
      // onPress={() =>
      //   navigation.navigate("exo", {
      //     item: item,
      //   })
      // }
    >
      <View style={styles.item}>
        <View style={styles.content}>
          {item != undefined ? (
            <Text numberOfLines={2} style={styles.itemTitle}>
              {item.titre}
            </Text>
          ) : (
            <Text style={styles.itemTitle}>Pas de chapitres</Text>
          )}
          <Text numberOfLines={3} style={styles.normalText}>
            {item.description}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
  const Item404 = () => (
    <TouchableOpacity onPress={() => navigations.navigate("rechercher")}>
      <Text style={styles.itemTitle}>Pas de chapitres</Text>
    </TouchableOpacity>
  );

  const renderItem = ({ item }) => {
    return <Item item={item} />;
  };

  return (
    <SafeAreaView style={styles.content}>
      {/* <Header />
      <Search /> */}
        <FlatList
          data={item.chapitres[0].exos}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
        />
    </SafeAreaView>
  );
};
//make this component available to the app
export default ExoScreen;

const styles = StyleSheet.create({
  image: {
    width: 100,
    height: 400,
    borderRadius: 19,
    padding: 20,
  },
  normalText: {
    fontSize: 18,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 7,
  },
  content: {
    flex: 1,
    paddingLeft: 10,
  },
  item: {
    flexDirection: "row",
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 10,
    marginLeft: 20,
    marginRight: 20,
    shadowColor: "black",
    shadowOpacity: 0.4,
    shadowRadius: 5,
  },
});
