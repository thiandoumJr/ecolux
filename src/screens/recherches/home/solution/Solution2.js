//import liraries
import React, { useEffect, useState } from "react";

import { AntDesign, FontAwesome } from "@expo/vector-icons";
import {
  Pressable,
  TextInput,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import HeaderCorr from "../../../../components/header/HeaderCorr";

// create a component
const Solution2 = ({ route, navigation }) => {
  const { item } = route.params;
  const [username, setUsername] = useState("");
  const Item1 = () => {
    return (
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 10,
          marginBottom: 10,
          marginLeft: 20,
          marginLeft: 20,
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
            1
          </Text>
        </View>
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"right"} size={25} />
        </View>
      </View>
    );
  };
  const Item = ({ text, text2, bold, bold1, text3 }) => {
    return (
      <View style={{ marginLeft: 20 }}>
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
    <SafeAreaView>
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
        <Item
          text="Lister exhaustivement les"
          bold=" numéros de questions"
          text2="  de l’exo 5 du chapitre 2 dans leur ordre: "
        />
      </View>
      <Text style={{ fontSize: 15, marginLeft: 20 }}>
        utilisez la virgule , comme séparateur
      </Text>
      <Item bold1="Exemple 1: " text3="1, 2, 3.a, 3.b, 4, ..." />
      <Item bold1="Exemple 2: " text3="1.1, 1.2, 2.1, 2.2, 2.3, 3, 4, 5, ..." />
      <TextInput
        style={styles.nameInput}
        defaultValue={username}
        onChangeText={setUsername}
      />

      <View style={[styles.button, { backgroundColor: "#4CD4FF" }]}>
        <Pressable  onPress={() =>
        navigation.navigate("sol3", {
          item: item,
        })
      }>
          <Text
            style={{
              fontSize: 16,
              alignSelf: "center",
            }}
          >
            Prendre les photos
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};
export default Solution2;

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
