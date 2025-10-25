//import liraries
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Pressable,
  View, Image,
  ScrollView, FlatList
} from "react-native";
import * as WebBrowser from 'expo-web-browser';
//import { API_SERVER, blue, gray } from "../../../assets/constants.js";


// create a component
const SuperBoxScreen = ({ route, navigation }) => {
  
  const [moteursIA, setMoteursIA] = useState([
    {rang: 1, nom: "Claude", logo: require("../../../assets/IA/claude.png"), link: "https://claude.ai/"},
    {rang: 2, nom: "ChatGPT", logo: require("../../../assets/IA/chatgpt.png"), link: "https://chatgpt.com/"},
    {rang: 3, nom: "Gemini", logo: require("../../../assets/IA/gemini.png"), link: "https://gemini.google.com/"},  
    {rang: 4, nom: "Perplexity", logo: require("../../../assets/IA/perplexity.png"), link: "https://www.perplexity.ai/"},
    {rang: 5, nom: "Mistral", logo: require("../../../assets/IA/mistral.png"), link: "https://mistral.ai/"},
    {rang: 6, nom: "DeepSeek", logo: require("../../../assets/IA/deepseek.png"), link: "https://www.deepseek.com/"},
    {rang: 7, nom: "Google", logo: require("../../../assets/IA/google.png"), link: "https://www.google.com/"}
  ]);
 


  const renderMoteursIAItem = ({ item }) => {
    return (
      <Pressable onPress={() => {
          WebBrowser.openBrowserAsync(item && item.link, { showInRecents: true })
          .then((resp)=>{
            console.log('opened!');
          })
          .catch((error)=>{
            console.log(error);
          })
      }} style={{ flexDirection: "column", alignItems: "center", marginVertical: 15 }}>
        <Image source={item.logo} style={{ width: 70, height: 70, borderRadius: 50 }} />
        <Text style={{ ...styles.normalText, fontWeight: "bold", textAlign: "center", paddingVertical: 10, paddingHorizontal: 5 }}>{item.nom}</Text>
      </Pressable>
    );
  };
  


  return (
    <ScrollView style={{ flex: 1, flexDirection: "column", paddingTop: 10, paddingHorizontal: 10, paddingBottom: 100 }}>
      {/*</TouchableOpacity> </TouchableOpacity>*/}
      <Text style={{...styles.consigne, fontSize: 18}}>L'Intelligence des robots se développe car leurs créateurs les entraînent en permanence. Toi aussi, tu dois lire, réfléchir, t'exercer, faire des erreurs pour comprendre et développer ta propre intelligence. Fais celà et tu seras parmi les meilleurs à l'avenir. Deviens dépendant des robots et tu seras facilement remplaçable.</Text>

      <View style={{ width: "100%", minHeight: 10, flexDirection: "row", marginVertical: 20 }}>
        <FlatList style={{ width: "50%" }} data={moteursIA && moteursIA.filter((m) => (m.rang % 2) != 0)} renderItem={renderMoteursIAItem} keyExtractor={(item) => item.rang} />
        <FlatList style={{ width: "50%" }} data={moteursIA && moteursIA.filter((m) => (m.rang % 2) == 0)} renderItem={renderMoteursIAItem} keyExtractor={(item) => item.rang} />
      </View>
    </ScrollView>
   
  );
};
//make this component available to the app
export default SuperBoxScreen;

const styles = StyleSheet.create({
  normalText: {
    fontSize: 18,
    color: 'black'
  },
  consigne: {
    fontSize: 16,
    fontStyle: "italic",
    textAlign: "center",
    color: 'blue',
  }
});
