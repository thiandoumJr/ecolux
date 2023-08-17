import { AntDesign } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";

import * as ImagePicker from "expo-image-picker";
import { FormData } from "formdata-node";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text, View
} from "react-native";
import { API_SERVER, blue, getToken } from "../../../../assets/constants";
import HeaderCandidat from "../../../components/header/HeaderCandidat";
import TableRows from "./TableRows";


/* const TableRows = ({ rowsData, deleteTableRows, handleChange }) => {
  return (
    <View>
      {rowsData.map((data, index) => {
        const { categorie, matiere } = data;
        return (
          <View style={{ flexDirection: "row" }}>
            <View style={{ marginHorizontal: 5 }}>
              <View style={{ borderWidth: 1, marginTop: 5 }}>
                <Picker
                  selectedValue={categorie}
                  style={{
                    height: 35,
                    width: 100,
                  }}
                  mode={"dialog"}
                  onValueChange={(itemValue) =>
                    handleChange(index, "categorie", itemValue)
                  }
                >
                  {" "}
                  <Picker.Item key={index + 1} label="Categorie" value="" />
                  <Picker.Item label="Science" value="science" />
                  <Picker.Item
                  
                    label="Litterature"
                    value="litterature"
                  />
                </Picker>
              </View>
            </View>
            <View style={{ marginHorizontal: 5 }}>
              <View style={{ borderWidth: 1, marginTop: 5 }}>
                <Picker
                  selectedValue={matiere}
                  style={{
                    height: 35,
                    width: 100,
                  }}
                  mode={"dialog"}
                  onValueChange={(itemValue) =>
                    handleChange(index, "matiere", itemValue)
                  }
                >
                  <Picker.Item label="Matiere" value="" />
                  <Picker.Item label="Francais" value="fr" />
                  <Picker.Item label="Anglais" value="ang" />
                  <Picker.Item label="HG" value="hg" />
                  <Picker.Item label="SVT" value="svt" />
                  <Picker.Item
                    label="Mathematique"
                    value="math"
                  />
                  <Picker.Item
                    key='8'
                    label="Sciences Physiques"
                    value="pc"
                  />
                </Picker>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => deleteTableRows(index)}
              style={{ flex: 1 }}
            >
              <Text style={{ color: "red" }}>x</Text>
            </TouchableOpacity>
          </View>
        );
      })}
    </View>
  );
}; */

const Etape2 = ({ navigation, route }) => {
  const { id_candidat } = route.params;
  console.log("Loading" + id_candidat);
  const [sexe, setSexe] = useState("Masculin");
  const [images, setImages] = useState([]);

  const __savePictures = async () => {
    const token = await getToken();
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImages(result.selected);
    }

    const tab = [];

    images.forEach((image, index) => {
      const formData = new FormData();

      let path = image.uri.split("/");

      formData.append("fichier_autorisations", {
        uri: image.uri,
        type: "image/jpeg",
        name: path[path.length - 1],
      });

      tab.push(formData);
    });
    for (let index = 0; index < tab.length; index++) {
      const response = await fetch(
        API_SERVER + "/apis/profs/" + id_candidat + "/",
        {
          method: "PUT",
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: "Token e62655689a11b25fd7cf04e014f0db04971a9f1e",
          },
          body: tab[index],
        }
      );
      const responseBody = await response.json();
      console.log("File uploaded successfully:", responseBody);
    }
    alert("upload successfully");
  };

  const handle = async () => {
         navigation.navigate('profil_prof3', {
            navigation: navigation,
            //id_livre: result.id,
          });
    let token = await getToken();
    // try {
    //   await fetch(API_SERVER + "/apis/profs/", {
    //     method: "PUT",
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
  const ListeEnseignant = () => {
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
          <Picker.Item
            label="oui je suis enseignant de metier"
            value="oui je suis enseignant de metier"
          />
          <Picker.Item
            label="non je veux enseigner"
            value="non je veux enseigner"
          />
        </Picker>
      </View>
    );
  };
  const ListeAutorisaton = () => {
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
          <Picker.Item label="Oui" value="oui" />
          <Picker.Item label="Non" value="non" />
        </Picker>
      </View>
    );
  };
  const Label = ({ text }) => {
    return (
      <View>
        <Text style={{ fontSize: 16, marginTop: 10 }}>{text}</Text>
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
            Etape 2/5
          </Text>
        </View>
        <View style={{ marginTop: 5 }}>
          <AntDesign name="right" size={25} />
        </View>
      </View>
    );
  };
  const [rowsData, setRowsData] = useState([]);

  const addTableRows = () => {
    const rowsInput = {
      categorie: "",
      matiere: "",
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

  return (
    <ScrollView>
      <View style={{ flex: 1 }}>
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
            marginRight: 10 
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
              }}
            >
              Quelles disciplines enseignez vous ?
            </Text>
            <TableRows
              rowsData={rowsData}
              deleteTableRows={deleteTableRows}
              handleChange={handleChange}
            />
            <View
              style={{
                backgroundColor: "#36A2CF",
                alignSelf: "center",
                borderRadius: 5,
                width: 175,
                marginTop: 30,
                marginBottom: 10,
                borderWidth: 1,
                borderColor: "black",
                height: 30,
                justifyContent: "center",
              }}
            >
              <Pressable onPress={addTableRows}>
                <Text style={{ fontSize: 15, textAlign: "center" }}>
                  Ajouter une discipline
                </Text>
              </Pressable>
            </View>
            <View style={{ marginHorizontal: 5 }}>
              <Label text="Etes vous enseignant de metier ?" />
              <ListeEnseignant />
            </View>
            <View style={{ marginHorizontal: 5 }}>
              <Label text="Disposez vous d'autorisations d'enseignement sur les disciplines citees" />
              <ListeAutorisaton />
            </View>
            <View
              style={{
                backgroundColor: "#36A2CF",
                alignSelf: "center",
                borderRadius: 5,
                width: 175,
                marginTop: 30,
                marginBottom: 10,
                borderWidth: 1,
                borderColor: "black",
                height: 30,
                justifyContent: "center",
              }}
            >
              <Pressable onPress={__savePictures}>
                <Text style={{ fontSize: 15, textAlign: "center" }}>
                  Joindre les autorisations
                </Text>
              </Pressable>
            </View>
            <Text
              style={{
                fontSize: 15,
                marginBottom: 15,
                color: "red",
              }}
            >
              NB: Toute discipline enseignees sans autrisation ne sera pas
              valides
            </Text>
          </View>
          <View
            style={{
              backgroundColor: "#40D628",
              //alignSelf: "center",
              borderRadius: 15,
              width: 300,
              marginTop: 30,
              marginBottom: 10,
              borderWidth: 1,
              borderColor: "black",
              height: 205,
              // justifyContent: "center",
            }}
          >
            <Pressable onPress={handle}>
              <Text style={{ fontSize: 14, paddingHorizontal: 15 }}>
                Nous vous invitons à aller vous procurer les papiers
                administratifs suivant:
              </Text>
              <Text style={{ fontSize: 13, paddingHorizontal: 14 }}>
                +une autorisation d'enseignement auprés de...
              </Text>
              <Text style={{ fontSize: 14, paddingHorizontal: 15 }}>
                +une photocopie de votre pièce d'identité;
              </Text>
              <Text style={{ fontSize: 14, paddingHorizontal: 15 }}>
                +un certificat de résidence à la mairie;
              </Text>
              <Text style={{ fontSize: 14, paddingHorizontal: 15 }}>
                +un casier judiciaire ou déclaration sur l'honneur auprés de
                ...;
              </Text>
              <Text style={{ fontSize: 15, paddingHorizontal: 15 }}>
                Ces papiers vous serons demandés dans la suite de votre
                candidature.
              </Text>
            </Pressable>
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
const styles = StyleSheet.create({});
export default Etape2;
