import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { API_SERVER, getToken } from "../../../../../assets/constants";
import HeaderCorr from "../../../../components/header/HeaderCorr";

const Notation3 = ({ route, navigation }) => {
  const { item } = route.params;
  const { item1 } = route.params;
  const { id_not } = route.params;
  const { id_cor } = route.params;
  const { item10 } = route.params;

  const [starRating, setStarRating] = useState(1);
  const [starRating1, setStarRating1] = useState(1);

  const [Lisibilite, setLisibilite] = useState(0);
  const [Explication, setExplication] = useState(0);

  const saveData = async () => {
    var myHeaders = new Headers();
    const token = await getToken();

    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token "+token);

    fetch(API_SERVER + "/api/corrections/" + id_cor + "/", {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({
        lisibilite: Lisibilite,
        explication: Explication,
      }),
    });
    fetch(API_SERVER + "/api/notations/" + id_not + "/", {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({
        lisibilite: starRating1,
        explication: starRating,
      }),
    })
      .then((response) => {
        response.text();
      })
      .catch((error) => console.log(error));
    navigation.navigate("note4", {
      item: item,
      item1: item1,
      id_not: id_not,
      id_cor: id_cor,
      item10: item10,
    });
  };
  useEffect(() => {
    setLisibilite(
      (item1.lisibilite * item1.nb_correcteurs + starRating1) /
        (item1.nb_correcteurs + 1)
    );
    setExplication(
      (item1.explication * item1.nb_correcteurs + starRating) /
        (item1.nb_correcteurs + 1)
    );
  }, [starRating]);
  return (
    <SafeAreaView>
      <HeaderCorr item={item} navigation={navigation} />
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          margin: 20,
        }}
      >
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold" }}>Notation</Text>
        </View>
        <View>
          <Text style={{ fontSize: 15, textDecorationLine: "underline" }}>
            {item1.eleve.prenom != null ? item1.eleve.prenom : "inconnu"}
            {item1.eleve.nom != null ? item1.eleve.nom : "inconnu"}
          </Text>
        </View>
        <View style={{ flexDirection: "row" }}>
          <View style={{ marginTop: 5 }}>
            <FontAwesome name={"eye"} size={15} />
          </View>
          <View style={{ marginLeft: 5 }}>
            <Pressable
              onPress={() =>
                navigation.navigate("correction", {
                  item2: item,
                  item: item1,
                })
              }
            >
              <Text style={styles.text}>Revoir</Text>
            </Pressable>
          </View>
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginLeft: 20,
          marginRight: 20,
        }}
      >
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"left"} size={25} />
        </View>
        <View
          style={{
            borderRadius: 50,
            alignSelf: "center",
            width: 33,
            height: 33,
            borderColor: "black",
            borderWidth: 1.5,
          }}
        >
          <Text
            style={{
              fontWeight: "900",
              alignSelf: "center",
              marginTop: 5,
            }}
          >
            3
          </Text>
        </View>
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"right"} size={25} />
        </View>
      </View>
      {/* <View style={styles.container}> */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginLeft: 20, marginRight: 20, marginTop: 50 }}>
          <View>
            <Text style={styles.heading}>Explication </Text>
          </View>
          <View style={styles.stars}>
            <TouchableOpacity onPress={() => setStarRating(1)}>
              <MaterialIcons
                name={starRating >= 1 ? "star" : "star-border"}
                size={32}
                style={
                  starRating >= 1 ? styles.starSelected : styles.starUnselected
                }
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setStarRating(2)}>
              <MaterialIcons
                name={starRating >= 2 ? "star" : "star-border"}
                size={32}
                style={
                  starRating >= 2 ? styles.starSelected : styles.starUnselected
                }
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setStarRating(3)}>
              <MaterialIcons
                name={starRating >= 3 ? "star" : "star-border"}
                size={32}
                style={
                  starRating >= 3 ? styles.starSelected : styles.starUnselected
                }
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setStarRating(4)}>
              <MaterialIcons
                name={starRating >= 4 ? "star" : "star-border"}
                size={32}
                style={
                  starRating >= 4 ? styles.starSelected : styles.starUnselected
                }
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setStarRating(5)}>
              <MaterialIcons
                name={starRating >= 5 ? "star" : "star-border"}
                size={32}
                style={
                  starRating >= 5 ? styles.starSelected : styles.starUnselected
                }
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginLeft: 20, marginRight: 20 }}>
          <View>
            <Text style={styles.heading}>Lisibilité </Text>
          </View>
          <View style={styles.stars}>
            <TouchableOpacity onPress={() => setStarRating1(1)}>
              <MaterialIcons
                name={starRating1 >= 1 ? "star" : "star-border"}
                size={32}
                style={
                  starRating1 >= 1 ? styles.starSelected : styles.starUnselected
                }
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setStarRating1(2)}>
              <MaterialIcons
                name={starRating1 >= 2 ? "star" : "star-border"}
                size={32}
                style={
                  starRating1 >= 2 ? styles.starSelected : styles.starUnselected
                }
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setStarRating1(3)}>
              <MaterialIcons
                name={starRating1 >= 3 ? "star" : "star-border"}
                size={32}
                style={
                  starRating1 >= 3 ? styles.starSelected : styles.starUnselected
                }
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setStarRating1(4)}>
              <MaterialIcons
                name={starRating1 >= 4 ? "star" : "star-border"}
                size={32}
                style={
                  starRating1 >= 4 ? styles.starSelected : styles.starUnselected
                }
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setStarRating1(5)}>
              <MaterialIcons
                name={starRating1 >= 5 ? "star" : "star-border"}
                size={32}
                style={
                  starRating1 >= 5 ? styles.starSelected : styles.starUnselected
                }
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.button1}>
          <Pressable onPress={saveData}>
            <Text style={{fontSize: 20, textAlign: "center"}}>Suivant</Text>
          </Pressable>
        </View>
      {/* </View> */}
    </SafeAreaView>
  );
};
export default Notation3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  button1: {
    backgroundColor: "#4CD4FF",
    alignSelf: "center",
    borderRadius: 10,
    width: 100,
    marginTop: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "black",
    height: 35
  },
  stars: {
    display: "flex",
    flexDirection: "row",
  },
  starUnselected: {
    color: "#aaa",
  },
  starSelected: {
    color: "#ffb300",
  },
  text: {
    fontSize: 18,
    textAlign: "center",
  },
});
