//import liraries
import { Picker } from "@react-native-picker/picker";
import React, { useEffect, useState } from "react";

import { AntDesign, FontAwesome } from "@expo/vector-icons";
import {
  Alert,
  Button,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import FlashMessage, { showMessage } from "react-native-flash-message";
import { API_SERVER, getToken } from "../../../../../assets/constants";
import HeaderCorr from "../../../../components/header/HeaderCorr";

// create a component
const Notation4 = ({ route, navigation }) => {
  const { item } = route.params;
  const { item1 } = route.params;
  const { id_cor } = route.params;
  const { id_not } = route.params;
  const { item10 } = route.params;

  console.log(item1.photos.length);
  const [completude, setCompletude] = useState("");
  const [countCompl, setCountCompl] = useState();
  const [countInCompl, setCountInCompl] = useState();

  const saveData = async() => {
    var myHeaders = new Headers();
    const token = await getToken();

    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + token);
    showMessage({
      message: "Vous avez donnee une note de "+id_not,
    });
    fetch(API_SERVER + "/api/notations/" + id_not + "/", {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({
        completude: completude,
      }),
    });
    fetch(API_SERVER + "/api/corrections/" + id_cor + "/", {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({
        nb_completude: countCompl,
        nb_incompletude: countInCompl,
      }),
    })
      .then((response) => {
        response.text();
      })
      .then((result) => console.log(result))
      .catch((error) => console.log(error));
      Alert.alert("Vous avez donnee une note de "+id_not);
    navigation.navigate("propos", {
      item2: item,
      item: item10,
    });
  };
  useEffect(() => {
    if (completude == "oui") {
      setCountCompl(item1.nb_completude + 1);
    } else if (completude == "non") {
      setCountInCompl(item1.nb_incompletude + 1);
    }
  }, [completude]);
  return (
    <SafeAreaView>
      <HeaderCorr item={item} navigation={navigation}/>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          margin: 15,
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
            4
          </Text>
        </View>
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"right"} size={25} />
        </View>
      </View>
      <View style={styles.bord}>
        <View>
          <Text style={styles.text}>
            Est-ce que la solution proposée couvre tout l’énoncé de l’exo 5 du
            chapitre 2 de votre livre ?
          </Text>
        </View>
        <View
          style={{
            marginTop: 20,
            borderRadius: 10,
            borderColor: "#000000",
            borderWidth: 2,
            alignSelf: "center",
          }}
        >
          <Picker
            selectedValue={completude}
            style={{
              height: 50,
              width: 200,
            }}
            mode={"dialog"}
            onValueChange={(itemValue) => setCompletude(itemValue)}
          >
            <Picker.Item label="Votre Réponse" value="" />
            <Picker.Item label="Oui" value="oui" />
            <Picker.Item label="Non" value="non" />
          </Picker>
        </View>
        <View style={styles.button}>
          {/* <Button title="Show alert" onPress={() => saveData()} /> */}
          <Pressable onPress={() => saveData()}>
            <Text style={{fontSize: 20, textAlign: "center"}}>Terminer</Text>
          </Pressable>
          <FlashMessage />
        </View>
      </View>
    </SafeAreaView>
  );
};
export default Notation4;

const styles = StyleSheet.create({
  bord: {
    borderRadius: 10,
    borderColor: "#000000",
    borderWidth: 1,
    margin: 20,
    padding: 20,
  },
  text: {
    fontSize: 18,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#4CD4FF",
    alignSelf: "center",
    borderRadius: 10,
    width: 100,
    marginTop: 50,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "black",
    height: 35,
    justifyContent: "center"
  },
});
