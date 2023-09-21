import React from "react";
import { Pressable } from "react-native";
import { StyleSheet, Text, View } from "react-native";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";
import List3 from "../../../../components/list/List3";

const ProposLivre2 = ({ route, navigation }) => {
  const { form1 } = route.params;
  const { item } = route.params;
  const { id_livre } = route.params;
  console.log(route)
  console.log(id_livre)

  return (
    <View>
      <HeaderPropos1 navigation={navigation} />
      <View
        style={{
          borderRadius: 10,
          borderColor: "#000000",
          borderWidth: 1,
          margin: 20,
          padding: 15,
          backgroundColor: "#E8E8E8",
        }}
      >
        <View>
          <Text
            style={{
              fontSize: 15,
            }}
          >
            Voici une liste de livres similaires déjà initiés dans la
            plateforme. Si votre livre figure parmi les propositions en cours de
            traitement. Vous pouvez tout simplement appuyer cette proposition en
            l'approuvant. Si vous êtes sûre qu'il s'agit d'une proposition
            inédite, vous pouvez poursuivre votre proposition.
          </Text>
        </View>
      </View>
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
          Livres similaires dans Ecolux:
        </Text>
      </View>
      <List3 data={item} navigation={navigation} label="chapitre" />
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          margin: 20,
        }}
      >
        <View
          style={{
            borderRadius: 7,
            width: 180,
            height: 30,
            marginBottom: 15,
            borderWidth: 1,
            borderColor: "black",
            backgroundColor: "#4BF270",
          }}
        >
          <Pressable
            onPress={() =>
              navigation.navigate("prop_livre4", {
                navigation: navigation,
                id_livre: id_livre
              })
            }
          >
            <Text
              style={{
                fontSize: 16,
                alignSelf: "center",
              }}
            >
              Poursuivre ma position
            </Text>
          </Pressable>
        </View>
        <View
          style={{
            borderRadius: 7,
            width: 100,
            height: 30,
            marginBottom: 15,
            borderWidth: 1,
            borderColor: "black",
            backgroundColor: "#E42626",
          }}
        >
          <Pressable onPress={() => navigation.goBack()}>
            <Text
              style={{
                fontSize: 16,
                alignSelf: "center",
              }}
            >
              Annuler
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  button: {
    borderRadius: 7,
    width: 180,
    height: 30,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "black",
  },
});
export default ProposLivre2;
