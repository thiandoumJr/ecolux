import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import HeaderCorr from "../../../components/header/HeaderCorr";
import { API_SERVER } from "../../../../assets/constants";

const Notation3 = ({ route, navigation }) => {
  const [starRating, setStarRating] = useState(1);
  const [starRating1, setStarRating1] = useState(1);
  
  const { item } = route.params;
  const { item1 } = route.params;
  const { ids } = route.params;

  const saveData = () => {
    var myHeaders = new Headers();

    myHeaders.append("Content-Type", "application/json");

    fetch(API_SERVER + "/notations/" + ids + "/", {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({
        lisibilite: starRating1,
        argumentation: starRating
      }),
    })
      .then((response) => {
        response.text();
      })
      .then((result) => console.log(result))
      .catch((error) => console.log(error));
  };

  return (
    <SafeAreaView>
      <HeaderCorr item={item} />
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
        <View>
          <Pressable
            onPress={() =>
              navigation.navigate("retour", {
                item2: item,
                item: item1,
              })
            }
          >
            <Text style={styles.text}>Revoir</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.container}>
          <View style={styles.stars}>
            <Text style={styles.heading}>Argumentation </Text>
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
          <View style={styles.stars}>
            <Text style={styles.heading}>Lisibilité </Text>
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
          <View style={styles.button1}>
            <Pressable onPress={saveData}>
              <Text style={styles.text}>Envoyer</Text>
            </Pressable>  
          </View>
      </View>
    </SafeAreaView>
  );
};
export default Notation3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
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
