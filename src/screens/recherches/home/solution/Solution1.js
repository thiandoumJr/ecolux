//import liraries
import React from "react";

import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View, TouchableOpacity
} from "react-native";
import HeaderCorr from "../../../../components/header/HeaderCorr";
import { API_SERVER, blue, gray, green } from "../../../../../assets/constants";
import { ScrollView } from "react-native-gesture-handler";

// create a component
const Solution1 = ({ route, navigation }) => {
  const { livre, chapitre, exo } = route.params;

  return (
    <SafeAreaView>
      <HeaderCorr livre={livre} navigation={navigation}/>
      <ScrollView>
      <View style={styles.bord}>
        <Text
          style={{
            fontSize: 22,
            fontWeight: "bold",
            marginTop: 10,
          }}
        >
          Nouvelle Solution :
        </Text>
        <View>
          <Text style={{ marginTop: 10, fontSize: 18 }}>
            Vous allez proposer une solution nouvelle pour l’<Text style={{ fontWeight: "700" }}>exo {exo.numero}</Text> du <Text style={{ fontWeight: "700" }}>chapitre {chapitre.numero}</Text>.
          </Text>
          <Text style={{ marginTop: 10, fontSize: 18 }}>
            Assurez-vous qu’elle soit :
          </Text>
          <View style={{ flexDirection: "row"}}>
            <View style={styles.numero}>
            <Text style={styles.textNumero}>
              {"1"}
            </Text>
            </View>
            <Text style={styles.smallBoldText}>{"lisible"}</Text>
          </View>
          <View style={{ flexDirection: "row"}}>
            <View style={styles.numero}>
              <Text style={styles.textNumero}>
                {"2"}
              </Text>
            </View>
            <Text style={styles.smallBoldText}>{"expliquée"}</Text>
            <Text style={styles.smallText}>{" et bien "}</Text>
            <Text style={styles.smallBoldText}>{"argumentée"}</Text>
          </View>
          <View style={{ flexDirection: "row"}}>
            <View style={styles.numero}>
              <Text style={styles.textNumero}>
                {"3"}
              </Text>
            </View>
            <Text style={styles.smallBoldText}>{"complète"}</Text>
          </View>
        </View>
        <View style={{flexDirection: "row", justifyContent: "space-between"}}>
          <TouchableOpacity
              onPress={() => navigation.navigate("sol2", {livre: livre, chapitre: chapitre, exo: exo})}
              style={{...styles.btn, backgroundColor: blue}}
          >
            <Text style={styles.btnText}>
              Oui, c'est bon
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{...styles.btn, backgroundColor: green}}>
            <Text style={styles.btnText}>
              Non, j'améliore
            </Text>
          </TouchableOpacity>
        </View>
      </View>    
      </ScrollView>  
    </SafeAreaView>
  );
};
export default Solution1;

const styles = StyleSheet.create({
  bord: {
    marginHorizontal: 10,
  },
  btn:{
    height: 40,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
    paddingHorizontal: 5
  },
   btnText:{
    fontSize: 18,
    color: 'black'
  },
  numero: {
    width: 25,
    height: 25,
    borderColor: "black",
    borderWidth: 1.5,
    marginRight: 10,
    marginBottom: 15,
    backgroundColor: blue,
  },
  textNumero:{
   alignSelf: "center",
   fontWeight: "700",
  },
  smallBoldText: {
    fontSize: 16, 
    fontWeight: "700" 
  },
  smallText: {
    fontSize: 16, 
  }
});
