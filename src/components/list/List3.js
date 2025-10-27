import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Item = ({ item, navigation, label, token }) => (
  <View>
    <Text style={{fontSize: 16, marginLeft: 20, fontFamily: "OpenSansRegular"}}>{item.updated_at}</Text>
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
        <Text numberOfLines={1} style={{...styles.itemTitle, fontFamily: "OpenSansBold"}}>{`${item.nom}`}</Text>
        <Text
          numberOfLines={1}
          style={[{...styles.normalText, fontFamily: "OpenSansRegular"}, { marginBottom: 4 }]}
        >
          {item.matieres[0] != undefined ? item.matieres[0].nom : "inconnu"}
        </Text>
        <Text numberOfLines={1} style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
          {" "}
          {item.classes[0] != undefined ? item.classes[0].nom : "inconnu"}
        </Text>
        <View style={{ alignItems: "flex-end" }}>
          <Text style={{fontSize: 15, fontFamily: "OpenSansRegular"}}>En cours de traitement</Text>
        </View>
      </View>
    </View>
    <View
      style={{
        marginHorizontal: 20,
        borderBottomWidth: 2,
        borderBottomColor: "black",
      }}
    >
      <View
        style={{
          backgroundColor: "#40D628",
          alignSelf: "center",
          borderRadius: 10,
          width: 150,
          borderWidth: 1,
          borderColor: "black",
          height: 30,
          justifyContent: "center",
          marginBottom: 10,
        }}
      >
        <Pressable>
          <Text style={{ fontSize: 15, textAlign: "center", fontFamily: "OpenSansRegular" }}>Approuver</Text>
        </Pressable>
      </View>
    </View>
  </View>
);

// the filter
const List3 = ({ data, navigation, label, token }) => {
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
    //fontWeight: "bold",
    fontSize: 18,
    marginBottom: 7,
  },
  content: {
    flex: 1,
    paddingLeft: 10,
    marginTop: 10,
  },
  item: {
    flexDirection: "row",
    padding: 10,
    marginLeft: 20,
    marginRight: 20,
  },
});

export default List3;
