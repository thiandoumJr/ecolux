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
import EnseigneRow from "./EnseigneRow";

const Etape3 = ({ navigation }) => {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [birthday, setBirthday] = useState("");
  const [lieu, setLieu] = useState("");
  const [sexe, setSexe] = useState("");
  const [adresse, setAdresse] = useState("");
  const [nin, setNin] = useState("");

  const [rowsData, setRowsData] = useState([]);

  const addTableRows = () => {
    const rowsInput = {
      nom: "",
    };
    setRowsData([...rowsData, rowsInput]);
  };

  const deleteTableRows = (index) => {
    const rows = [...rowsData];
    rows.splice(index, 1);
    setRowsData(rows);
  };

  const handleChange = (index, name, value) => {
    const rowsInput = [...rowsData];
    rowsInput[index][name] = value;
    setRowsData(rowsInput);
  };

  const handle = async () => {
    navigation.navigate("profil_prof4", {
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

  const ListeDiscipline = () => {
    return (
      <View style={{ borderWidth: 1, marginTop: 5, paddingBottom: 5 }}>
        <Picker
          selectedValue={sexe}
          style={{
            height: 35,
            width: 280,
          }}
          mode={"dialog"}
          onValueChange={(itemValue) => setSexe(itemValue)}
        >
          <Picker.Item label="Votre Réponse" value="" />
          <Picker.Item label="oui" value="oui" />
          <Picker.Item label="non" value="non" />
        </Picker>
      </View>
    );
  };

  const Label = ({ text }) => {
    return (
      <View>
        <Text style={{ fontSize: 15, marginTop: 10 }}>{text}</Text>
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
            Etape 3/5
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
              Disciplines enseignés
            </Text>
            <Text
              style={{
                fontSize: 15,
                marginBottom: 15,
                marginTop: 20,
              }}
            >
              Avez vous l'experience dans l'enseignement de ces disciplines ?
            </Text>
            <View style={{ marginHorizontal: 5 }}>
              {/* <Label text="Sexe" /> */}
              <ListeDiscipline />
            </View>
            <Label text="Combien d'annees d'experiences" />
            <View style={{ flexDirection: "row" }}>
              <TextInput
                style={styles.inpte}
                defaultValue={prenom}
                onChangeText={setPrenom}
              />
              <Label text="ans" />
            </View>
            <Label text="Ou avez vous enseigne ?" />
            <EnseigneRow
              rowsData={rowsData}
              deleteTableRows={deleteTableRows}
              handleChange={handleChange}
            />
            <View
              style={{
                backgroundColor: "#36A2CF",
                alignSelf: "center",
                borderRadius: 5,
                width: 100,
                marginTop: 20,
                marginBottom: 10,
                borderWidth: 1,
                borderColor: "black",
                height: 30,
                justifyContent: "center",
              }}
            >
              <Pressable onPress={addTableRows}>
                <Text style={{ fontSize: 15, textAlign: "center" }}>
                  Ajouter
                </Text>
              </Pressable>
            </View>
            <Text
              style={{
                fontSize: 14,
                marginBottom: 15,
              }}
            >
              Citez 4 personnes pouvant attester de vos compétences sur ces
              disciplines en indiquant leurs prenoms, noms et numéros
              téléphones.
            </Text>

            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <TextInput
                style={styles.inpt1}
                defaultValue={birthday}
                placeholder="Date de Naissance"
                onChangeText={setBirthday}
              />
              <TextInput
                style={styles.inpt1}
                defaultValue={lieu}
                placeholder="Lieu de Naissance"
                onChangeText={setLieu}
              />
              <TextInput
                style={styles.inpt1}
                defaultValue={adresse}
                placeholder="adresse"
                onChangeText={setAdresse}
              />
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: 10,
              }}
            >
              <TextInput
                style={styles.inpt1}
                defaultValue={birthday}
                placeholder="Date de Naissance"
                onChangeText={setBirthday}
              />
              <TextInput
                style={styles.inpt1}
                defaultValue={lieu}
                placeholder="Lieu de Naissance"
                onChangeText={setLieu}
              />
              <TextInput
                style={styles.inpt1}
                defaultValue={adresse}
                placeholder="adresse"
                onChangeText={setAdresse}
              />
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: 10,
              }}
            >
              <TextInput
                style={styles.inpt1}
                defaultValue={birthday}
                placeholder="Date de Naissance"
                onChangeText={setBirthday}
              />
              <TextInput
                style={styles.inpt1}
                defaultValue={lieu}
                placeholder="Lieu de Naissance"
                onChangeText={setLieu}
              />
              <TextInput
                style={styles.inpt1}
                defaultValue={adresse}
                placeholder="adresse"
                onChangeText={setAdresse}
              />
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: 10,
              }}
            >
              <TextInput
                style={styles.inpt1}
                defaultValue={birthday}
                placeholder="Date de Naissance"
                onChangeText={setBirthday}
              />
              <TextInput
                style={styles.inpt1}
                defaultValue={lieu}
                placeholder="Lieu de Naissance"
                onChangeText={setLieu}
              />
              <TextInput
                style={styles.inpt1}
                defaultValue={adresse}
                placeholder="adresse"
                onChangeText={setAdresse}
              />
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
              height: 45,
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
  inpt1: {
    height: 30,
    width: 90,
    borderWidth: 1,
    marginTop: 5,
    alignSelf: "center",
    paddingHorizontal: 10,
  },
  inpte: {
    height: 30,
    width: 60,
    marginRight: 10,
    borderWidth: 1,
    marginTop: 5,
    alignSelf: "center",
    paddingHorizontal: 10,
  },
});
export default Etape3;
