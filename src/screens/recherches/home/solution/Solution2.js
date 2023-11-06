//import liraries
import React, { useState } from "react";

import { Entypo, Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { FormData } from "formdata-node";
import {
  SafeAreaView,
  StyleSheet,
  Text, TouchableOpacity, View, ScrollView
} from "react-native";
import fetch from "cross-fetch";
import { API_SERVER, blue, gray, green } from "../../../../../assets/constants";
import HeaderCorr from "../../../../components/header/HeaderCorr";

// create a component
const Solution2 = ({ route, navigation }) => {
  const { livre, chapitre, exo } = route.params;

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

      formData.append("url", {
        uri: image.uri,
        type: "image/jpeg",
        name: path[path.length - 1],
      });

      tab.push(formData);
    });
    for (let index = 0; index < tab.length; index++) {
      const response = await fetch(`${API_SERVER}/api/corrections/`, {
        method: "POST",
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: "token " + token,
        },
        body: tab[index],
      });
      const responseBody = await response.json();
      console.log("File uploaded successfully:", responseBody);
    }
    alert("upload successfully");
  };


  return (
    <SafeAreaView style={{}}>
      <HeaderCorr livre={livre} navigation={navigation} />
      <ScrollView>
      <View style={styles.bord}>
        <View
          style={[
            {
              flexDirection: "row",
              alignItems: "center",
              alignSelf: "center",
              marginTop: 10,
            },
          ]}
        >
          <View>
            <Text style={{ fontSize: 20 }}>Chapitre {chapitre.numero}</Text>
          </View>
          <View>
            <Entypo name="dot-single" size={25} color="black" />
          </View>
          <View>
            <Text style={{ fontSize: 20 }}>Exo {exo.numero}</Text>
          </View>
        </View>
        <Text style={{...styles.texte, marginTop: 5}}>
          Découpez votre solution en prenant plusieurs photos <Text style={{ fontWeight: "700" }}>complémentaires, claires </Text>
          et <Text style={{ fontWeight: "700" }}>lisibles</Text>. Vous pouvez aussi les joindre une à une dans l'ordre.
        </Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 20,
            marginBottom: 20
          }}
        >
          <TouchableOpacity style={{...styles.btn, backgroundColor: blue, flexDirection: 'row'}} onPress={() => navigation.navigate("camera", {livre: livre, chapitre: chapitre, exo: exo})}>
              <Ionicons name="camera-outline" color="black" size={25}/>
              <Text style={styles.btnText}>
                {" Photographier"}
              </Text>
          </TouchableOpacity>

         {/* <TouchableOpacity style={{...styles.btn, backgroundColor: gray, flexDirection: 'row'}} onPress={__savePictures()}>
              <Entypo name="attachment" size={25} color="black" />
              <Text style={styles.btnText}>
                {" Joindre"}
              </Text>
              </TouchableOpacity> */}

        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default Solution2;

const styles = StyleSheet.create({
  bord: {
    marginHorizontal: 10,
  },
  header: {
    fontWeight: 'bold',
    fontSize: 22,
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginVertical: 10,
  },
  header2: {
    fontWeight: 'bold',
    fontSize: 21,
  },
  texte: {
    fontSize: 18
  },
  smallTexte: {
    fontSize: 16
  },
  nameInput: {
    height: 40,
    width: 270,
    borderWidth: 1,
    marginTop: 30,
    alignSelf: "center",
  },
  button: {
    alignSelf: "center",
    borderRadius: 7,
    width: 150,
    height: 30,
    marginTop: 40,
    borderWidth: 1,
    borderColor: "black",
  },
  btn:{
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: green,
    paddingVertical: 5,
    paddingHorizontal: 10
  },
   btnText:{
    fontSize: 18,
    color: 'black'
  },
  
});
