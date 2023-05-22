import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";

const ProposLivre1 = ({ navigation }) => {
  return (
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
              textAlign: "center",
            }}
          >
            Salam Fallou, nous sommes ravis de voir participer à la prise en
            charge de vos besoins. Votre nom restera graver comme initiateur de
            ce livre sur la plateforme.
          </Text>
        </View>
        <View
          style={{
            backgroundColor: "#40D628",
            alignSelf: "center",
            borderRadius: 10,
            width: 150,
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
              navigation.navigate("prop_livre2", {
                navigation: navigation,
              })
            }
          >
            <Text style={{ fontSize: 15, textAlign: "center" }}>
              Aller c'est parti !
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({});
export default ProposLivre1;
