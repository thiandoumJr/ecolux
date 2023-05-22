//import liraries
import { Picker } from "@react-native-picker/picker";
import React, { useEffect, useState } from "react";

import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { API_SERVER, getToken } from "../../../../../assets/constants";
import HeaderCorr from "../../../../components/header/HeaderCorr";

// create a component
const Notation1 = ({ route, navigation }) => {
  const { item } = route.params;
  const { item1 } = route.params;
  const { id_cor } = route.params;
  const { item10 } = route.params;
  console.log("id cor " + id_cor);
  const [Conformite, setConformite] = useState("");
  const [countConf, setCountConf] = useState(0);
  const [countInConf, setCountInConf] = useState(0);

  const saveData = async () => {
    const token = await getToken();
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + token);
    console.log("countConf " + countConf);
    console.log("countInConf " + countInConf);
    fetch(API_SERVER + "/api/corrections/" + id_cor + "/", {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({
        nb_conformite: countConf,
        nb_inconformite: countInConf,
      }),
    });
    fetch(API_SERVER + "/api/notations/", {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify({
        conformite: Conformite,
      }),
    })
      .then((response) => response.json())
      .then((result) => {
        console.log(result.id);
        navigation.navigate("note2", {
          item: item,
          item1: item1,
          id_not: result.id,
          id_cor: id_cor,
          item10: item10,
          token: token,
        });
      })
      .catch((error) => console.log(error));
  };
  useEffect(() => {
    if (Conformite == "oui") {
      setCountConf(item1.nb_conformite + 1);
      setCountInConf(item1.nb_inconformite);
    } else if (Conformite == "non") {
      setCountInConf(item1.nb_inconformite + 1);
      setCountConf(item1.nb_conformite);
    }
  }, [Conformite]);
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
            1
          </Text>
        </View>
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"right"} size={25} />
        </View>
      </View>
      <View style={styles.bord}>
        <View>
          <Text style={[styles.text, {padding:15}]}>
            Est-ce que la solution proposée par l’élève concerne bien l’exo 5 du
            chapitre 2 de votre livre CIAM Mathématiques Tle S1, édition 2000?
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
            selectedValue={Conformite}
            style={{
              height: 50,
              width: 200,
            }}
            mode={"dialog"}
            onValueChange={(itemValue) => setConformite(itemValue)}
          >
            <Picker.Item label="Votre Réponse" value="" />
            <Picker.Item label="Oui" value="oui" />
            <Picker.Item label="Non" value="non" />
            <Picker.Item label="Je ne sais pas" value="je_ne_sais_pas" />
          </Picker>
        </View>
        <View style={styles.button}>
          <Pressable onPress={() => saveData()}>
            <Text style={{fontSize: 20, textAlign: "center"}}>Suivant</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default Notation1;

const styles = StyleSheet.create({
  bord: {
    borderRadius: 10,
    borderColor: "#000000",
    borderWidth: 1,
    margin: 20,
  },
  text: {
    fontSize: 18,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#4CD4FF",
    alignSelf: "center",
    justifyContent: "center",
    borderRadius: 10,
    width: 100,
    marginTop: 50,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "black",
    height: 35
  },
});
