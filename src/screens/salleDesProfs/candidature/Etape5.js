import { AntDesign } from "@expo/vector-icons";

import React from "react";
import {
  Pressable,
  ScrollView, Text, View
} from "react-native";
import { API_SERVER, getToken } from "../../../../assets/constants";
import HeaderCandidat from "../../../components/header/HeaderCandidat";

const Etape5 = ({ navigation }) => {

  const handle = async () => {
           navigation.navigate('profil_prof6', {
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
            Etape 5/5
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
              Frais de candidature
            </Text>
            <Text
              style={{
                fontSize: 15,
                marginBottom: 15,
              }}
            >
              Les frais de candidature permettent de prendre en charge l’étude
              de votre candida- ture. Une fois que votre candidature est
              validée, vous obtenez le droit de publier gratuitement vos offres
              de cours sur la plateforme aux élèves et parents d’élèves. Les
              frais s’élèvent à 20.000 FCFA.
            </Text>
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
              <Text style={{ fontSize: 15, textAlign: "center" }}>
                Finaliser
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
export default Etape5;
