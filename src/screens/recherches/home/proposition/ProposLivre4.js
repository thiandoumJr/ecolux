import * as Speech from 'expo-speech';
import { useEffect } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { green, lightBlue } from "../../../../../assets/constants";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";
import Step from "../../../../components/other/Step";

const ProposLivre4 = ({ route, navigation }) => {
  const { form1, couverture } = route.params;

  useEffect(() => {

      try {
          Speech.speak("Voici, l'étape la plus importante de votre proposition de livre.   Il faut que vous ayez le livre en main pour continuer.   Ici, vous devez feuilleter le livre et aussi sa table des matières pour comprendre comment il est structuré.    Vous allez d'abord indiquer étape par étape, les sous-parties s'il existe, les chapitres contenus dans chaque sous-partie, enfin indiquer les exos de chaque chapitre.     Référez-vous au tuto ci-dessous pour mieux comprendre."
                , {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
      } catch (error) {
          console.log(error);
      } 
        
    
    }, []);

  return (
    <View>
        <HeaderPropos1 isLivre={true} navigation={navigation} />
        <ScrollView>
        <View>
          <Text style={{...styles.header, fontFamily: "OpenSansBold"}}>
            Nouvelle proposition de livre:
          </Text>
        </View>
        <Step title={"Etape 3"} backward={()=>navigation.goBack()} forward={() => navigation.navigate("prop_livre5", {form1: form1, couverture: couverture, navigation: navigation})}/> 
        <View style={styles.container}>
        <View>
          <Text style={{...styles.header2, fontFamily: "OpenSansBold"}}>
            Hierarchisation du livre
          </Text>
          <Text style={{...styles.texte, fontFamily: "OpenSansRegular"}}>
            Nous allons maintenant décrire <Text style={{...styles.texte, fontFamily: "OpenSansMedium"}}>la hierarchisation du livre : </Text> Sous-Parties {"=>"} Chapitres {"=>"} autres Sous-parties {"=>"} Numéros d'exos. 
          </Text>
          <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("prop_livre5", {form1: form1, couverture: couverture})}>
              <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                Commencer
              </Text>
          </TouchableOpacity>
        </View> 
        </View>
        </ScrollView>
    </View>
   
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: lightBlue,
    width: '94%',
    borderRadius: 10,
    marginHorizontal: '3%',
    marginTop: 30,
    marginBottom: 100,
    paddingHorizontal: '2%',
    paddingTop: 10,
    alignItems: 'center',
    borderWidth: 1
  },
  header: {
    //fontWeight: "bold",
    fontSize: 22,
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginVertical: 10,
  },
  header2: {
    //fontWeight: "bold",
    fontSize: 21,
  },
  texte: {
    
    fontSize: 18
  },
  btn:{
    width: 140,
    height: 40,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: green,
    marginTop: 40,
    marginBottom: 20,
  },
   btnText:{
    
    fontSize: 18,
    color: 'black'
  },
});
export default ProposLivre4;
