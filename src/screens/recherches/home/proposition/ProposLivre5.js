import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { API_SERVER, getToken } from "../../../../../assets/constants";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";

const ProposLivre5 = ({ route, navigation }) => {
  const { id_livre } = route.params;
  const [nbre_chapitres, setNbChap] = useState(0);
  
  // console.log(nbre_chapitres)
  // console.log(nbre_chapitres+2)

  const handle = async () => {
    let token = await getToken();
    console.log(nbre_chapitres)
    try {
      // const response = await fetch(
      //   API_SERVER + "/api/livres/" + id_livre + "/",
      //   {
      //     method: "PUT",
      //     headers: {
      //       "Content-Type": "application/json",
      //       Authorization: "Token " + token,
      //     },
      //     body: JSON.stringify({
      //       nbre_chapitres: Number(nbre_chapitres),
      //     }),
      //   }
      // )
      //   .then((response) => response.json())
      //   .then((result) => {
      //     console.log(result);
      //   });
      navigation.navigate("prop_livre7", {
      navigation: navigation,
      id_livre: id_livre,
      nbre_chapitre: nbre_chapitres,
    });
    } catch (error) {
      console.error("Error nb chapitre :", error);
    }
  };

  return (
    <View>
      <HeaderPropos1 navigation={navigation} />
      <View
        style={{
          borderRadius: 10,
          borderColor: "#000000",
          borderWidth: 1,
          margin: 20,
          padding: 20,
          backgroundColor: "#E8E8E8",
        }}
      >
        <Text style={{ fontWeight: "900", fontSize: 20 }}>
          Squelette du livre
        </Text>
        <Text
          style={{
            fontSize: 16,
            marginBottom: 20,
          }}
        >
          Combien de chapitres comportent la table des matières ou le sommaire
          du livre ?
        </Text>
        <View style={{ flexDirection: "row", justifyContent: "center" }}>
          <TextInput
            defaultValue={nbre_chapitres}
            onChangeText={setNbChap}
            placeholder="0"
            style={styles.inpt}
            keyboardType="numeric"
            maxLength={2}
          />
          <Text style={{ marginLeft: 10, marginTop: 15 }}>Chapitres</Text>
        </View>
        <View
          style={{
            backgroundColor: "#40D628",
            alignSelf: "center",
            borderRadius: 5,
            width: 100,
            marginTop: 30,
            marginBottom: 10,
            borderWidth: 1,
            borderColor: "black",
            height: 30,
            justifyContent: "center",
          }}
        >
          <Pressable onPress={handle}>
            <Text style={{ fontSize: 15, textAlign: "center" }}>Suivant</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  inpt: {
    height: 40,
    width: 50,
    borderWidth: 1,
    marginTop: 5,
    alignSelf: "center",
    paddingHorizontal: 10,
  },
});
export default ProposLivre5;
