//import liraries
import React, { useState } from "react";

import { AntDesign, Entypo } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { FormData } from "formdata-node";
import {
  SafeAreaView,
  StyleSheet,
  Text, TouchableOpacity, View, ScrollView
} from "react-native";
import Step from "../../../../components/other/Step";
import fetch from "cross-fetch";
import { API_SERVER, getToken } from "../../../../../assets/constants";
import HeaderCorr from "../../../../components/header/HeaderCorr";

// create a component
const Solution3 = ({ route, navigation }) => {
  const { livre, chapitre, exo, formQuestions } = route.params;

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

  const Item = ({ text, text2, bold, bold1, text3 }) => {
    return (
      <View style={{ marginLeft: 20, marginRight: 15 }}>
        <Text>
          <Text style={{ fontSize: 18 }}>{text}</Text>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>{bold}</Text>
          <Text style={{ fontSize: 15, fontWeight: "bold" }}>{bold1}</Text>
          <Text style={{ fontSize: 18 }}>{text2}</Text>
          <Text style={{ fontSize: 15 }}>{text3}</Text>
        </Text>
      </View>
    );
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
        <Step title={"Etape 2"} backward={()=>navigation.goBack()} forward={() => console.log('okay')}/> 
        <Text style={{...styles.texte, marginTop: 5}}>
          Découpez votre solution en prenant plusieurs photos <Text style={{ fontWeight: "700" }}>complémentaires, claires </Text>
          et <Text style={{ fontWeight: "700" }}>lisibles</Text>. Vous pouvez aussi les joindre une à une dans l'ordre:
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignSelf: "center",
            marginTop: 10
          }}
        >
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("camera", {
                item: livre,
              })
            }
          >
            <View
              style={{
                alignItems: "center",
                borderBottomWidth: 2,
                marginRight: 25,
              }}
            >
              <Entypo name="camera" size={45} color="black" />
              <Text style={{ textDecoration: "underLine", fontSize: 16 }}>
                Phographier
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={__savePictures}>
            <View style={{ alignItems: "center", borderBottomWidth: 2 }}>
              <Entypo name="attachment" size={40} color="black" />
              <Text
                style={{
                  textDecoration: "underLine",
                  marginTop: 5,
                  fontSize: 16,
                }}
              >
                Joindre
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default Solution3;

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
});
