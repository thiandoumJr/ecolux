//import liraries
import { Picker } from "@react-native-picker/picker";
import React, { useEffect, useState } from "react";

import { AntDesign, FontAwesome } from "@expo/vector-icons";
import {
  Button,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import HeaderCorr from "../../../components/header/HeaderCorr";

// create a component
const Solution1 = ({ route, navigation }) => {
  const { item } = route.params;
  const Item = ({ num, text, text2, bold, bold1, bold2, bold3 }) => {
    return (
      <View style={{ flexDirection: "row", marginRight: 20 }}>
        <View
          style={{
            width: 22,
            height: 22,
            borderColor: "black",
            borderWidth: 1.5,
            marginRight: 10,
            marginBottom: 15,
            backgroundColor: "#4CD4FF",
          }}
        >
          <Text
            style={{
              fontWeight: "900",
              alignSelf: "center",
            }}
          >
            {num}
          </Text>
        </View>
        <View>
          <Text>
            <Text style={{ fontSize: 16 }}>{text}</Text>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>{bold}</Text>
          </Text>
          <Text>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>{bold1}</Text>
            <Text style={{ fontSize: 16, marginBottom: 10 }}>{text2}</Text>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>{bold2}</Text>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>{bold3}</Text>
          </Text>
        </View>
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
            marginLeft: 20,
            marginTop: 25,
          }}
        >
          Nouvelle Solution:
        </Text>
      </View>
      <View style={styles.bord}>
        <View>
          <Text style={{ marginBottom: 20, fontSize: 18 }}>
            Vous allez proposer une solution nouvelle pour l’exo 5 du chapitre 2
            du livre CIAM Mathématiques Tle S1 édition 2000.
          </Text>
          <Text style={{ marginBottom: 20, fontSize: 18 }}>
            Votre proposition va être notée par vos pairs:
          </Text>
          <Item num={1} text="Assurez-vous qu’elle soit" bold=" lisible" />
          <Item
            num={2}
            bold1="explique"
            bold2="argumentee"
            text="Assurez-vous qu’elle soit bien"
            text2=" et bien "
          />
          <Item
            num={3}
            text="Assurez-vous qu’elle couvre"
            bold3="tout l exercice"
          />
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          margin: 20,
        }}
      >
        <View style={[styles.button, { backgroundColor: "#4CD4FF" }]}>
          <Pressable
            onPress={() =>
              navigation.navigate("sol2", {
                item: item,
              })
            }
          >
            <Text
              style={{
                fontSize: 16,
                alignSelf: "center",
              }}
            >
              Oui c'est bon
            </Text>
          </Pressable>
        </View>
        <View style={[styles.button, { backgroundColor: "#4BF270" }]}>
          <Pressable onPress={() => navigation.goBack()}>
            <Text
              style={{
                fontSize: 16,
                alignSelf: "center",
              }}
            >
              Non j'améliore
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default Solution1;

const styles = StyleSheet.create({
  bord: {
    margin: 20,
  },
  button: {
    borderRadius: 7,
    width: 120,
    height: 30,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "black",
  },
});
