import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";

const ProposLivre6 = ({ route, navigation }) => {
  const [username, setUsername] = useState("");
  const Input = ({ username, setUsername }) => {
    return (
      <View>
        <TextInput
          style={{
            height: 40,
            width: 50,
            borderWidth: 1,
            marginTop: 5,
            alignSelf: "center",
            paddingHorizontal: 10
          }}
          defaultValue={username}
          onChangeText={setUsername}
        />
      </View>
    );
  };

  return (
    <View>
      <HeaderPropos1 navigation={navigation} />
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
        <Text
          style={{
            fontWeight: "900",
            fontSize: 20,
          }}
        >
          Squelette du livre
        </Text>
        <Text
          style={{
            fontSize: 16,
            marginBottom: 20,
          }}
        >
          Combien de chapitres comportent la table des matières ou le sommaire
          du livre ?
        </Text>
        <View style={{flexDirection: "row", justifyContent:"center"}}>
        <Input username={username} setUsername={setUsername} /> 
        <Text style={{marginLeft: 10, marginTop: 15}}>Chapitres</Text>
        </View>
        <View
          style={{
            backgroundColor: "#40D628",
            alignSelf: "center",
            borderRadius: 5,
            width: 100,
            marginTop: 30,
            marginBottom: 10,
            borderWidth: 1,
            borderColor: "black",
            height: 30,
            justifyContent: "center",
          }}
        >
          <Pressable
            onPress={() =>
              navigation.navigate("prop_livre7", {
                navigation: navigation,
              })
            }
          >
            <Text style={{ fontSize: 15, textAlign: "center" }}>
              Suivant
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({});
export default ProposLivre6;
