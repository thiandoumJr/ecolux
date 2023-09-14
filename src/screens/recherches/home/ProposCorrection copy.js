//import liraries
import { Entypo } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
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
import { blue } from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";
import StarRating from "../../../components/star/StarRating";

// create a component
const ProposCorrection = ({ route, navigation }) => {
  const { item } = route.params;
  const { item2 } = route.params;
  const item10 = item;
  const data = item.corrections;
  //console.log(data);

  //console.log("propos de correction " + item.eleves[0].nom);
  useEffect(() => {
  },[]);
  const ItemProp = ({ item, navigation }) => (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate("correction", {
          item: item,
          item2: item2,
          item10: item10,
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
          <View style={{ flex: 1 }}>
            <View style={styles.pointdiv}>
              <View>
                <Text numberOfLines={1} style={styles.point}>
                  {`${item.nb_points}`}
                  {" /20"}
                </Text>
                <Text style={styles.point}>points</Text>
              </View>
            </View>
            <View style={{ alignSelf: "flex-end" }}>
              <Text numberOfLines={1} style={{ fontSize: 13, marginRight: 20 }}>
                {`${item.nb_correcteurs}`} eleves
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
            <StarRating rating={item.explication} />
          </View>
        </View>
        <View style={{ flexDirection: "row" }}>
          <View style={{ marginRight: 20 }}>
            <Text numberOfLines={1} style={{ fontSize: 13, marginBottom: 5 }}>
              Lisibilité
            </Text>
          </View>
          <View style={{ marginTop: 3 }}>
            <StarRating rating={item.lisibilite} />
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
  const renderProp = ({ item }) => {
    return <ItemProp item={item} navigation={navigation} />;
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <HeaderCorr item={item2} navigation={navigation} />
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
          <Text style={{ fontSize: 20 }}>Chapitre</Text>
        </View>
        <View>
          <Entypo name="dot-single" size={25} color="black" />
        </View>
        <View>
          <Text style={{ fontSize: 20 }}>Exo</Text>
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
          Propositions de solutions:
        </Text>
      </View>
      <FlatList
        data={data}
        renderItem={renderProp}
        keyExtractor={(item) => item.id}
      />
      <View style={styles.button}>
        <Pressable
          onPress={() =>
            navigation.navigate("sol1", {
              item: item2,
            })
          }
        >
          <View style={{ flexDirection: "row" }}>
            <View>
              <Entypo name="light-bulb" size={30} color="#3B71F3" />
            </View>
            <View>
              <Text
                style={{
                  fontSize: 17,
                  textAlign: "center",
                }}
              >
                Proposer une
              </Text>
              <Text
                style={{
                  fontSize: 17,
                  textAlign: "center",
                }}
              >
                nouvelle solution
              </Text>
            </View>
          </View>
        </Pressable>
      </View>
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
    borderRadius: 50,
    backgroundColor: blue,
    height: 65,
    width: 70,
    borderWidth: 1,
    marginBottom: 2,
    marginTop: 7,
    paddingTop: 5,
    alignItems: "center",
    marginRight: 10,
    alignSelf: "flex-end",
  },
  imagediv: {
    marginLeft: 5,
    flex: 1,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 80,
  },
  milieudiv: {
    flex: 2,
  },
  itemTitle: {
    marginTop: 10,
    fontSize: 15,
  },
  button: {
    backgroundColor: "#4CD4FF",
    alignSelf: "center",
    borderRadius: 10,
    width: 180,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "black",
    padding: 5,
    height: 70,
    justifyContent: "center",
  },
});
