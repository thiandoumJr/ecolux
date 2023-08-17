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
import { API_SERVER, getToken } from "../../../../assets/constants";

const Etape1 = ({ navigation }) => {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [birthday, setBirthday] = useState("");
  const [lieu, setLieu] = useState("");
  const [sexe, setSexe] = useState("homme");
  const [adresse, setAdresse] = useState("");
  const [nin, setNin] = useState("");

  const handle = async () => {
    let token = await getToken();
    try {
      await fetch(API_SERVER + "/apis/profs/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Token e62655689a11b25fd7cf04e014f0db04971a9f1e",
        },
        body: JSON.stringify({
          nom: nom,
          prenom: prenom,
          //birthday: birthday,
          lieu_naissance: lieu,
          sexe: sexe,
          nin: nin,
          adresse: adresse,
        }),
      })
        .then((response) => response.json())
        .then((result) => {
          console.log(result.id);
          navigation.navigate('profil_prof2', {
            navigation: navigation,
            id_candidat: result.id,
          });
        })
        .catch((error) => console.log(error));
    } catch (error) {
      console.error("Error nb chapitre :", error);
    }
  };
  const Liste = () => {
    return (
      <View style={{ borderWidth: 1, marginTop: 5 }}>
        <Picker
          selectedValue={sexe}
          style={{
            height: 35,
            width: 150,
          }}
          mode={"dialog"}
          onValueChange={(itemValue) => setSexe(itemValue)}
        >
          <Picker.Item label="Votre Réponse" value="" />
          <Picker.Item label="Masculin" value="homme" />
          <Picker.Item label="Feminin" value="femme" />
        </Picker>
      </View>
    );
  };

  const Label = ({ text }) => {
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
            Etape 1/5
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
              Infos d'identification
            </Text>
            <Text
              style={{
                fontSize: 15,
                marginBottom: 15,
              }}
            >
              Veuillez saisir vos infos d'identifications.
            </Text>
            <Label text="Prenom" />
            <TextInput
              style={styles.inpt}
              defaultValue={prenom}
              placeholder="Prenom"
              onChangeText={setPrenom}
            />
            <Label text="Nom" />
            <TextInput
              style={styles.inpt}
              defaultValue={nom}
              placeholder="Nom"
              onChangeText={setNom}
            />
            <Label text="Date de Naissance" />
            <TextInput
              style={styles.inpt}
              defaultValue={birthday}
              placeholder="Date de Naissance"
              onChangeText={setBirthday}
            />
            <Label text="Lieu de Naissance" />
            <TextInput
              style={styles.inpt}
              defaultValue={lieu}
              placeholder="Lieu de Naissance"
              onChangeText={setLieu}
            />
            <View style={{ marginHorizontal: 5 }}>
              <Label text="Sexe" />
              <Liste />
            </View>
            <Label text="Adresse" />
            <TextInput
              style={styles.inpt}
              defaultValue={adresse}
              placeholder="adresse"
              onChangeText={setAdresse}
            />
            <Label text="Numero d'identification nationale" />
            <TextInput
              style={styles.inpt}
              defaultValue={nin}
              placeholder="nin"
              onChangeText={setNin}
            />
            <Label text="Portrait" />
            <View>
              <TouchableOpacity
                style={{ flexDirection: "row" }}
                onPress={() => navigation.navigate("photo_nin")}
              >
                <View style={{ marginRight: 25 }}>
                  <Entypo name="camera" size={45} color="black" />
                </View>
                <View
                  style={{
                    marginTop: 10,
                    borderBottomWidth: 2,
                  }}
                >
                  <Text style={{ fontSize: 16 }}>Photographier</Text>
                </View>
              </TouchableOpacity>
            </View>
            <Text
              style={{
                fontSize: 15,
                marginBottom: 15,
                color: "red",
              }}
            >
              NB: La photo doit montrer tres clairement votre visage
            </Text>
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
export default Etape1;
