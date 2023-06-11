import { AntDesign } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import CheckBox from "expo-checkbox";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";
import { API_SERVER, getToken } from "../../../../../assets/constants";

const ProposLivre2 = ({ navigation }) => {
  const [nom, setNom] = useState("");
  const [aliases, setAliases] = useState("");
  const [matieres, setMatiere] = useState("");
  const [classes, setClasse] = useState("");
  const [chapitres, setChapitres] = useState("");
  const [nbre_pages, setNbrePage] = useState();
  const [est_corrige, setEstCorrige] = useState(false);
  const [maison_edition, setMaisonEdition] = useState("");
  const [auteurs, setAuteurs] = useState("");
  // const [date_publication, setDatePublication] = useState("");
  const [completude, setCompletude] = useState("completude");

  const handle = async () => {
    var dataObj = {}
    dataObj.nom = nom,
    dataObj.aliases = aliases,
    dataObj.maison_edition = maison_edition,
    dataObj.auteurs = auteurs,
    dataObj.matieres = matieres,
    dataObj.classes = classes
    console.log(dataObj)
    let token = await getToken();
    try {
      await fetch(API_SERVER + "/api/livres/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Token " + token,
        },
        body: JSON.stringify({
          nom: nom,
          aliases: aliases,
          maison_edition: maison_edition,
          auteurs: auteurs,
          matieres: matieres,
          classes: classes      
        })
      })
        .then((response) => response.json())
        .then((result) => {
          console.log(result.id);
          navigation.navigate("prop_livre3", {
            navigation: navigation,
            id_livre: result.id,
        });
      })
      .catch((error) => console.log(error));
    } catch (error) {
      console.error("Error nb chapitre :", error);
    }
  };
  const Input = ({ username, setUsername }) => {
    return (
      <View>
        <TextInput
          style={{
            height: 40,
            width: 290,
            borderWidth: 1,
            marginTop: 5,
            alignSelf: "center",
            paddingHorizontal: 10,
          }}
          defaultValue={username}
          onChangeText={setUsername}
        />
      </View>
    );
  };
  const CheckBoxe = ({ text, isSelected, setSelection }) => {
    return (
      <View
        style={{
          flexDirection: "row",
        }}
      >
        <CheckBox
          value={isSelected}
          onValueChange={(newValue) => setSelection(newValue)}
          style={{
            alignSelf: "center",
          }}
        />
        <Text
          style={{
            marginHorizontal: 8,
            marginTop: 8,
          }}
        >
          {text}
        </Text>
      </View>
    );
  };

  const Liste = () => {
    return (
      <View style={{ borderWidth: 1, marginTop: 5 }}>
        <Picker
          selectedValue={completude}
          style={{
            height: 35,
            width: 120,
          }}
          mode={"dialog"}
          onValueChange={(itemValue) => setCompletude(itemValue)}
        >
          <Picker.Item label="Votre Réponse" value="" />
          <Picker.Item label="Oui" value="oui" />
          <Picker.Item label="Non" value="non" />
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
            Etape 1
          </Text>
        </View>
        <View style={{ marginTop: 5 }}>
          <AntDesign name="right" size={25} />
        </View>
      </View>
    );
  };
  const [isSelected, setSelection] = useState(false);
  const [isSelected1, setSelection1] = useState(false);

  return (
    <ScrollView>
      <View>
        <HeaderPropos1 navigation={navigation} />
        <View>
          <Text
            style={[
              {
                alignItems: "center",
                alignSelf: "center",
                fontSize: 20,
                marginBottom: 10,
                fontWeight: "bold",
              },
            ]}
          >
            Nouvelle Proposition De Livre:
          </Text>
        </View>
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
              Caractéristiques du livre
            </Text>
            <Text
              style={{
                fontSize: 18,
                marginBottom: 15,
              }}
            >
              Merci de répertorier les infos sur le livre que vous tenez en
              main.
            </Text>
            <Label text="Nom du livre *" />
            <TextInput
              style={styles.inpt}
              defaultValue={nom}
              placeholder="Nom du livre"
              onChangeText={setNom}
            />
            <Label text="Alias (nom)" />
            <TextInput
              style={styles.inpt}
              defaultValue={aliases}
              placeholder="Aliase"
              onChangeText={setAliases}
            />
            {/* <Input username={aliases} setUsername={setAliases} /> */}
            <Label text="Matière *" />
            {/* <Input username={matieres} setUsername={setMatiere} /> */}
            <TextInput
              style={styles.inpt}
              defaultValue={matieres}
              placeholder="Matiere"
              onChangeText={setMatiere}
            />
            {/* <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginHorizontal: 5,
              }}
            >
              <Liste />
              <Liste />
            </View> */}
            <Label text="Classe *" />
            {/* <Input username={classes} setUsername={setClasse} /> */}
            <TextInput
              style={styles.inpt}
              defaultValue={classes}
              placeholder="Classe *"
              onChangeText={setClasse}
            />
            {/* <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginHorizontal: 5,
              }}
            >
              <Liste />
              <Liste />
            </View> */}
            <View
              style={{
                flexDirection: "row",
                marginTop: 10,
                marginHorizontal: 5,
              }}
            >
              <CheckBoxe
                text="S1"
                isSelected={isSelected1}
                setSelection={setSelection1}
              />
              <CheckBoxe
                text="S2"
                isSelected={isSelected}
                setSelection={setSelection}
              />
              <CheckBoxe
                text="S3"
                isSelected={isSelected}
                setSelection={setSelection}
              />
              <CheckBoxe
                text="L"
                isSelected={isSelected}
                setSelection={setSelection}
              />
              <CheckBoxe
                text="G"
                isSelected={isSelected}
                setSelection={setSelection}
              />
            </View>
            <Label text="Nombre de page du Livre *" />
            {/* <Input username={nbre_pages} setUsername={setNbrePage} /> */}
            <TextInput
              style={styles.inpt}
              defaultValue={nbre_pages}
              placeholder="Nombre de page du Livre *"
              onChangeText={setNbrePage}
            />
            <View style={{ marginHorizontal: 5 }}>
              <Label text="Le livre est-il corrigé? *" />
              <Liste />
            </View>
            <Label text="Maison d'édition *" />
            {/* <Input username={maison_edition} setUsername={setMaisonEdition} /> */}
            <TextInput
              style={styles.inpt}
              defaultValue={maison_edition}
              placeholder="Maison Edition"
              onChangeText={setMaisonEdition}
            />
            <Label text="Auteur (..., ...)" />
            {/* <Input username={auteurs} setUsername={setAuteurs} /> */}
            <TextInput
              style={styles.inpt}
              defaultValue={auteurs}
              placeholder="Auteur"
              onChangeText={setAuteurs}
            />
            <Label text="Date de publication" />
            {/* <Input username={date_publication} setUsername={setDatePublication} /> */}
            {/* <TextInput
              style={styles.inpt}
              defaultValue={date_publication}
              placeholder="Date Publication"
              onChangeText={setDatePublication}
            /> */}
          </View>
          <View
            style={{
              backgroundColor: "#40D628",
              alignSelf: "center",
              borderRadius: 5,
              width: 150,
              marginTop: 30,
              marginBottom: 10,
              borderWidth: 1,
              borderColor: "black",
              height: 30,
              justifyContent: "center",
            }}
          >
            <Pressable onPress={handle}>
              <Text style={{ fontSize: 15, textAlign: "center" }}>Avancer</Text>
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
export default ProposLivre2;
