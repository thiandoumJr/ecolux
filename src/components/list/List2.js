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

const Item = ({ item, navigation, label, token }) => (
  <View style={{}}>
    <Text style={{ fontSize: 16, marginLeft: 20 }}>{item.updated_at}</Text>
    <View style={styles.item}>
      {item.couverture == null ? (
        <Image
          style={styles.image}
          source={require("../../../assets/favicon.png")}
          resizeMode="cover"
        />
      ) : (
        <Image
          style={styles.image}
          source={{ uri: item.couverture }}
          resizeMode="cover"
        />
      )}
      <View style={styles.content}>
        <Text numberOfLines={1} style={styles.itemTitle}>{`${item.nom}`}</Text>
        <Text
          numberOfLines={1}
          style={[styles.normalText, { marginBottom: 4 }]}
        >
          {item.matieres[0] != undefined ? item.matieres[0].nom : "inconnu"}
        </Text>
        <Text numberOfLines={1} style={styles.normalText}>
          {" "}
          {item.classes[0] != undefined ? item.classes[0].nom : "inconnu"}
        </Text>
        <View style={{alignItems: "flex-end"}}>
      <Text style={{fontSize: 15}}>En cours de traitement</Text>
      </View>
      </View>
    </View>
  </View>
);

// the filter
const List2 = ({ data, navigation, label, token }) => {
  const renderItem = ({ item }) => {
    return (
      <Item item={item} navigation={navigation} label={label} token={token} />
    );
  };

  return (
    <SafeAreaView style={styles.list__container}>
      <FlatList
        data={data}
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
    borderRadius: 5,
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
    marginTop: 10,
  },
  item: {
    flexDirection: "row",
    marginBottom: 15,
    padding: 10,
    marginLeft: 20,
    marginRight: 20,
    borderBottomWidth: 2,
    borderBottomColor: "black",
  },
});

export default List2;
