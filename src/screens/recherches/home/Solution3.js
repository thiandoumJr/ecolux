//import liraries
import React, { useEffect, useState } from "react";

import { AntDesign, FontAwesome, Entypo, Feather } from "@expo/vector-icons";
import {
  Pressable,
  TextInput,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Touchable,
  TouchableOpacity,
  Alert,
} from "react-native";
import HeaderCorr from "../../../components/header/HeaderCorr";
import { Camera } from "expo-camera";
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { FormData } from 'formdata-node';
import * as ImagePicker from 'expo-image-picker';

import fetch from 'cross-fetch';
import { API_SERVER, getToken } from "../../../../assets/constants";

// create a component
const Solution3 = ({ route, navigation }) => {
  const { item } = route.params;
  
  const Item1 = ({ num, text, text2, bold, bold1, bold2, bold3 }) => {
    return (
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 10,
          marginBottom: 10,
          marginLeft: 20,
          marginRight: 20,
        }}
      >
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"left"} size={25} />
        </View>
        <View
          style={{
            borderRadius: 50,
            alignSelf: "center",
            width: 33,
            height: 33,
            borderColor: "black",
            borderWidth: 1.5,
          }}
        >
          <Text
            style={{
              fontWeight: "900",
              alignSelf: "center",
              marginTop: 5,
            }}
          >
            2
          </Text>
        </View>
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"right"} size={25} />
        </View>
      </View>
    );
  };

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
        const response = await fetch(`${API_SERVER}/api/photos/`, {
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
      alert("upload successfully")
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
      <HeaderCorr item={item} navigation={navigation}/>
      <View>
        <Text
          style={{
            fontSize: 22,
            fontWeight: "bold",
            marginTop: 5,
            marginLeft: 20,
          }}
        >
          Nouvelle Solution:
        </Text>
      </View>
      <Item1 />
      <View style={{ marginBottom: 20 }}>
        <Text
          style={{
            fontSize: 16,
            marginLeft: 20,
            marginBottom: 10,
            textDecoration: "underLine",
          }}
        >
          Exo 5 - chapitre 2
        </Text>
        <Item
          text="Découpez votre solution en prenant plusieurs photos"
          bold=" complémentaires, claires et lisibles. "
          text2="Vous pouvez aussi les joindre une à une"
        />
      </View>
        <View
          style={{
            flexDirection: "row",
            alignSelf: "center",
          }}
        >
          <TouchableOpacity onPress={() =>
        navigation.navigate("camera", {
          item: item,
        })}>
            <View style={{ alignItems: "center", borderBottomWidth: 2, marginRight: 25 }}>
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
    </SafeAreaView>
  );
};
export default Solution3;

const styles = StyleSheet.create({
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
