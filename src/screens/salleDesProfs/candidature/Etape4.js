import { AntDesign, Entypo } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";

import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from "react-native";
import HeaderCandidat from "../../../components/header/HeaderCandidat";
import { API_SERVER, blue, getToken } from "../../../../assets/constants";

const Etape4 = ({ navigation }) => {

  const handle = async () => {
           navigation.navigate('profil_prof5', {
            navigation: navigation,
          });
    // let token = await getToken();
    // try {
    //   await fetch(API_SERVER + "/apis/profs/", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //       Authorization: "Token e62655689a11b25fd7cf04e014f0db04971a9f1e",
    //     },
    //     body: JSON.stringify({
    //       nom: nom,
    //       prenom: prenom,
    //       //birthday: birthday,
    //       lieu_naissance: lieu,
    //       sexe: sexe,
    //       nin: nin,
    //       adresse: adresse,
    //     }),
    //   })
    //     .then((response) => response.json())
    //     .then((result) => {
    //       console.log(result.id);
    //       // navigation.navigate('prop_livre3', {
    //       //   navigation: navigation,
    //       //   id_livre: result.id,
    //       // });
    //     })
    //     .catch((error) => console.log(error));
    // } catch (error) {
    //   console.error("Error nb chapitre :", error);
    // }
  };

  const Label = ({ text, text1 }) => {
    return (
      <View>
        <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 10 }}>
          {text}
        </Text>
      </View>
    );
  };
  const Item1 = () => {
    return (
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginHorizontal: 20,
        }}
      >
        <View style={{ marginTop: 5 }}>
          <AntDesign name="left" size={25} />
        </View>
        <View
          style={{
            alignSelf: "center",
          }}
        >
          <Text
            style={{
              fontWeight: "900",
              alignSelf: "center",
              fontSize: 16,
              marginTop: 5,
            }}
          >
            Etape 4/5
          </Text>
        </View>
        <View style={{ marginTop: 5 }}>
          <AntDesign name="right" size={25} />
        </View>
      </View>
    );
  };

  return (
    <ScrollView>
      <View>
        <HeaderCandidat navigation={navigation} />
        <Item1 />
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
          <View>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
              }}
            >
              Documents administratifs
            </Text>
            <Text
              style={{
                fontSize: 13,
                marginBottom: 15,
              }}
            >
              Veuillez joindre les documents administratifs ci-apres.
            </Text>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Label text="Piece d'identite" />
              <View
                style={{
                  backgroundColor: "#36A2CF",
                  alignSelf: "center",
                  borderRadius: 5,
                  width: 100,
                  marginTop: 5,
                  marginBottom: 10,
                  borderWidth: 1,
                  borderColor: "black",
                  height: 30,
                  justifyContent: "center",
                }}
              >
                <Pressable onPress={handle}>
                  <Text style={{ fontSize: 15, textAlign: "center" }}>
                    Ajouter
                  </Text>
                </Pressable>
              </View>
            </View>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Label text="Certificat de Residence" />
              <View
                style={{
                  backgroundColor: "#36A2CF",
                  alignSelf: "center",
                  borderRadius: 5,
                  width: 100,
                  marginTop: 5,
                  marginBottom: 10,
                  borderWidth: 1,
                  borderColor: "black",
                  height: 30,
                  justifyContent: "center",
                }}
              >
                <Pressable onPress={handle}>
                  <Text style={{ fontSize: 15, textAlign: "center" }}>
                    Ajouter
                  </Text>
                </Pressable>
              </View>
            </View>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Label text="Casier judiciaire" />
              <View
                style={{
                  backgroundColor: "#36A2CF ",
                  alignSelf: "center",
                  borderRadius: 5,
                  width: 100,
                  marginTop: 5,
                  marginBottom: 10,
                  borderWidth: 1,
                  borderColor: "black",
                  height: 30,
                  justifyContent: "center",
                }}
              >
                <Pressable onPress={handle}>
                  <Text style={{ fontSize: 15, textAlign: "center" }}>
                    Ajouter
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
          <View
            style={{
              backgroundColor: "#40D628",
              alignSelf: "center",
              borderRadius: 10,
              width: 155,
              marginTop: 30,
              marginBottom: 10,
              borderWidth: 1,
              borderColor: "black",
              height:45,
              justifyContent: "center",
            }}
          >
            <Pressable onPress={handle}>
              <Text style={{ fontSize: 15, textAlign: "center" }}>
                Enregistrer
              </Text>
              <Text style={{ fontSize: 15, textAlign: "center" }}>
                et Avancer
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  inpt: {
    height: 40,
    width: 290,
    borderWidth: 1,
    marginTop: 5,
    alignSelf: "center",
    paddingHorizontal: 10,
  },
});
export default Etape4;
