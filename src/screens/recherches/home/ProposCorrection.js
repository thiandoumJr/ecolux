//import liraries
import { Entypo } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { blue } from "../../../../assets/constants";
import { AntDesign } from "@expo/vector-icons";

// create a component
const ProposCorrection = ({ route, navigation }) => {
  const { item } = route.params;
  const { item2 } = route.params;
  const { item3 } = route.params;
  const { item4 } = route.params;
  const data = item.corrections;
  console.log(route);
  //console.log("propos de correction " + item.eleves[0].nom);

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
                source={require("../../../../assets/favicon.png")}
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
            <Text numberOfLines={1} style={styles.point}>
              {`${item.nb_point}`}
            </Text>
            <Text style={styles.point}>points</Text>
          </View>
        </View>
        <View>
          <Text numberOfLines={1} style={{ fontSize: 13, marginBottom: 5 }}>
            {`${item.nb_telechargements}`} téléchargements
          </Text>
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
  const renderProp = ({ item }) => {
    return <ItemProp item={item} navigation={navigation} />;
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
      {/* <TouchableOpacity
        style={styles.left}
        onPress={() => nav.navigate("chapitre")}
      >
        <AntDesign name="left" size={30} color="black" />
      </TouchableOpacity> */}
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
          {item2.maison_edition != null ? item2.maison_edition.nom : "inconnu"}
        </Text>
        <Text
          numberOfLines={1}
          style={[styles.right, { marginBottom: 10, marginRight: 30 }]}
        >
          2000
        </Text>
        <Text numberOfLines={1} style={styles.normalText}>
          {item2.classes[0] != undefined ? item2.classes[0].aliases : "inconnu"}
        </Text>
      </View>
    </View>


      {/* <HeaderPropos item={item.questions} nav={navigation} /> */}
      {/* <HeaderPropos item={item2} nav={navigation} /> */}
      <TouchableOpacity
        onPress={() =>
          navigation.navigate("chapitre", {
            item: item2,
          })
        }
      >
        <AntDesign name="left" size={30} color="black" />
      </TouchableOpacity>
      <View
        style={[
          {
            flexDirection: "row",
            alignItems: "center",
            alignSelf: "center",
          },
        ]}
      >
        <View>
          <Text style={{ fontSize: 20 }}>{item3.titre}</Text>
        </View>
        <View>
          <Entypo name="dot-single" size={25} color="black" />
        </View>
        <View>
          <Text style={{ fontSize: 20 }}>{item4.titre}</Text>
        </View>
      </View>
      <View>
        <Text
          style={[
            {
              alignItems: "center",
              alignSelf: "center",
              fontSize: 20,
              marginBottom: 5,
            },
          ]}
        >
          Liste des propositions de corrections:
        </Text>
      </View>
      <FlatList
        data={data}
        renderItem={renderProp}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
};
//make this component available to the app
export default ProposCorrection;

const styles = StyleSheet.create({
  point: {
    fontWeight: "700",
    fontSize: 15,
  },
  pointdiv: {
    borderColor: "black",
    borderRadius: 80,
    backgroundColor: blue,
    height: 60,
    width: 60,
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
    flex: 4,
  },
  normalText: {
    fontSize: 18,
  },
  itemTitle: {
    fontSize: 18,
  },
  content: {
    flex: 1,
    paddingLeft: 10,
    marginTop: 10,
  },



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
