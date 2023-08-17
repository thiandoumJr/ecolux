import { AntDesign } from "@expo/vector-icons";

import React from "react";
import {
  Pressable,
  ScrollView, Text, View
} from "react-native";
import { API_SERVER, getToken } from "../../../../assets/constants";
import HeaderCandidat from "../../../components/header/HeaderCandidat";

const Etape6 = ({ navigation }) => {

  return (
    <ScrollView>
      <View>
        <HeaderCandidat navigation={navigation} />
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
                fontWeight: "bold",
                marginBottom: 10
              }}
            >
              Bonjour, Moustapha
            </Text>
            <Text
              style={{
                fontSize: 14,
                marginBottom: 15,
              }}
            >
              Votre candidature a été bien soumise à Ecolux.
              </Text>
              <Text
              style={{
                fontSize: 15,
                marginBottom: 15,
              }}
            >
              
              En raison du nombre de dossiers à étudier, le traitement de votre dossier peut
              prendre jusqu’à 10 jours. 
              </Text>
              <Text
              style={{
                fontSize: 15,
                marginBottom: 15,
              }}
            >
              Nous vous reviendrons très bientôt avec
              les résultats que l’on vous notifiera ici et par
              SMS/Whatsapp/email. 
              
              Merci de patienter!
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
export default Etape6;
