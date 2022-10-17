import React from "react";
import {
  Text,
  View,
  FlatList,
  SafeAreaView,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

const Item = ({ item, navigation, label }) => (
  <TouchableOpacity
    onPress={() =>
      navigation.navigate(label, {
        item: item,
      })
    }
  >
    <View style={styles.item}>
        <View style={styles.content}>
          {item != undefined ? (
            <Text numberOfLines={2} style={styles.itemTitle}>
              {item.titre}
            </Text>
          ) : (
            <Text style={styles.itemTitle}>Vide</Text>
          )}
          <Text numberOfLines={3} style={styles.normalText}>
            {item.description}
          </Text>
        </View>
      </View>
  </TouchableOpacity>
);

// the filter
const ListChap = ({ searchPhrase, data, navigation, label }) => {
  const renderItem = ({ item }) => {
    if (searchPhrase === "") {
      console.log("label "+label)
      return <Item item={item} navigation={navigation} label={label} />;
    }
    if (
      item.nom
        .toUpperCase()
        .includes(searchPhrase.toUpperCase().trim().replace(/\s/g, ""))
    ) {
      return <Item item={item} navigation={navigation} label={label}/>;
    } else return <Item item={item} navigation={navigation} label={label}/>;
  };

  return (
    <SafeAreaView style={styles.list__container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
      <FlatList
        data={data_exo}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  image: {
    width: 100,
    height: 100,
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
    flex: 1/2,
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

export default ListChap;
