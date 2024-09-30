import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet, Text, TouchableOpacity, ScrollView, View
} from "react-native";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";
import Step from "../../../../components/other/Step";
import { API_SERVER, blue, gray, green, lightBlue } from "../../../../../assets/constants";

const ProposLivre3 = ({ route, navigation }) => {
  const { form1 } = route.params;
  return (
    <View>
        <HeaderPropos1 navigation={navigation} />
        <ScrollView>
        <View>
          <Text style={styles.header}>
            Nouvelle proposition de livre:
          </Text>
        </View>
        <Step title={"Etape 2"} backward={()=>navigation.goBack()} forward={() => navigation.navigate("cam_couv", {form1: form1, navigation: navigation})}/> 
        <View style={styles.container}>
        <View>
          <Text style={styles.header2}>
            Caractéristiques du livre
          </Text>
          <Text style={styles.texte}>
            Continuons en prenant une photo claire de la page de couverture. 
          </Text>
          <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("cam_couv", {form1: form1, navigation: navigation})}>
            <View style={{flexDirection: 'row'}}>
              <Ionicons name="camera-outline" color="black" size={25}/>
              <Text style={styles.btnText}>
                {" Photographier"}
              </Text>
            </View>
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
  btn:{
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: green,
    marginTop: 40,
    marginBottom: 20,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
   btnText:{
    fontSize: 18,
    color: 'black'
  },
});
export default ProposLivre3;
