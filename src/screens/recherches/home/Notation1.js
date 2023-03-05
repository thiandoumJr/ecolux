//import liraries
import React, { useState } from "react";

import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput, View
} from "react-native";
import { API_SERVER, blue } from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";

// create a component
const Notation1 = ({ route, navigation }) => {
  const { item } = route.params;
  const { item1 } = route.params;
  const { id_cor } = route.params;
  //console.log(route);
  console.log(item1.photos.length)
  const [text, setText] = useState();
  const [disable, setDisable] = useState(true);
  const onChangeDo = (text) => {
    setText(text)
    var bar = '' + item1.photos.length;
    if (text === bar) {
      setDisable(false)
    }
  }
  const saveData = () => {
    var myHeaders = new Headers();

    myHeaders.append("Content-Type", "application/json");

    fetch(API_SERVER + "/notations/", {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify({
        nb_question: text
      }),
    })
      .then(response =>
        response.json()
      )
      .then(result => {
        console.log(result.id)
        navigation.navigate("note2", {
          item: item,
          item1: item1,
          ids: result.id,
          id_cor: id_cor
        })
      })
      .catch((error) => console.log(error));
      
  };
  return (
    <SafeAreaView>
      <HeaderCorr item={item} />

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
        <View>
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
          {/* <Text style={{ fontSize: 18 }}>Revoir</Text> */}
        </View>
      </View>
      <View style={styles.bord}>
        <View>
          <Text style={styles.text}>
            Combien de questions comportent l'exo 5 du chapitre 2 du livre CIAM
          </Text>
        </View>
        <View style={[styles.input]}>
          <TextInput placeholder="Nombre de question"
          onChangeText={onChangeDo}
          defaultValue={text}/>
        </View>
        <View style={styles.button}>
          <Pressable
            onPress={() =>
              saveData()
            }
            disabled={disable}
          >
            <Text style={styles.text}>Suivant</Text>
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
    padding: 20,
  },
  input: {
    marginTop: 25,
    width: "67%",
    backgroundColor: "#D9D9D9",

    borderColor: "#000000",
    borderWidth: 1,

    padding: 5,

    marginVertical: 5,
    alignSelf: "center",
    fontSize: 20,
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
  },
  bande: {
    flexDirection: "row",
    backgroundColor: blue,
    height: 110,
    marginBottom: 5,
    borderBottomColor: "black",
    borderBottomWidth: 2,
  },
  right: {
    fontSize: 15,
  },
  titleLivre: {
    fontSize: 30,
    marginBottom: 10,
    marginTop: 20,
  },
  imageH: {
    width: 70,
    height: 80,
    borderRadius: 10,
    margin: 10,
    marginTop: 20,
  },
  normalTextH: {
    fontSize: 20,
  },
  left: {
    alignSelf: "center",
    justifyContent: "center",
  },
  contentH: {
    flex: 1,
  },
});
