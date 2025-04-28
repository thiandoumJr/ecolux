//import liraries
import { Ionicons } from "@expo/vector-icons";
import React, { useState, useEffect, useContext } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Alert
} from "react-native";
import { API_SERVER, blue, gray } from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";
import Parties from "../../../components/other/Parties";
import { AuthContext } from "../../../navigation";
import { savePreferredBooks } from "../../../navigation/UserData";
import CallAndBuySomething from "../../../components/shop/CallAndBuySomething";


// create a component
const PartiesLivreScreen = ({ route, navigation }) => {
  const { idLivre } = route.params;
  const {preferredBooks, setPreferredBooks} = useContext(AuthContext);
  const [livre, setLivre] = useState(null);
  const [isLoading, setIsLoading] = useState(true); 
  const [isPreferredBook, setIsPreferredBook] = useState(preferredBooks.includes(idLivre));
  const [chemin, setChemin] = useState([]);
  


  useEffect(() => {
    if (idLivre && !(livre && livre.id)) {
      requestLivre();
    }else{
      setIsLoading(false);
    }
      
  }, [livre]);
  

  const requestLivre = async () => {
    fetch(API_SERVER + '/api/livres/' + idLivre + '/')
    .then((response) => response.json())
    .then((objectResponse) => {
      console.log(objectResponse); 
      setLivre(objectResponse);
    })
    .catch((error) => console.log(error))
    .finally(() => setIsLoading(false));
  }




  const removeFromPreferredBooks = (id) => {
    let set = preferredBooks.filter((val) => val != id);
    if (!savePreferredBooks(set)){
      setIsPreferredBook((i) => !i);
    }else{
      setPreferredBooks([...set]);
    }
  }

  const addInPreferredBooks = (id) => {
    if (!preferredBooks.includes(id)){
      if (!savePreferredBooks([...preferredBooks, id])){
        setIsPreferredBook((i) => !i);
      }else{
        setPreferredBooks((p) => {return [...p, id]});
        Alert.alert('favoris', "Livre ajouté aux favoris! Il s'affichera à la prochaine ouverture de l'app!");
      }
    }
  }


  return (
    <SafeAreaView style={styles.content}>
      <HeaderCorr livre={livre} navigation={navigation} />

      {isLoading ? (
        <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} />
      ) : 
      ((livre && livre.composition) ? (
          <ScrollView>
            {livre.description && livre.description.trim() &&
            <Text style={{...styles.normalText, padding: 5, marginTop: 10, marginBottom: 20, marginHorizontal: 10, backgroundColor: blue, borderRadius: 10}}>
              <Text style={{fontWeight: "bold",}}>
                <Ionicons name='notifications-circle' color='black' size={20}/> NB: {"\n"}
              </Text>
              <Text>{livre.description}</Text>
            </Text>
            }

            <View style={{ marginVertical: 10, marginHorizontal: 10 }}>
              <Parties
                partie={livre.composition}
                chemin={chemin}
                setChemin={setChemin}
                finalAction={(item, path) => navigation.navigate("solutions", { livre: livre, epreuve: null, partie: item, chemin: path})}
              />
            </View>
            
          </ScrollView>
      ) :
          (
            <View style={{marginTop: 10, flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
            <View style={styles.panel}>
              <Text style={{fontSize: 18}}>
                Recherche sans résultat.
              </Text>
            </View>
            <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
                  <Ionicons name='arrow-undo-circle-outline' color={blue} size={20}/> 
                  <Text style={styles.btnText}> Retour</Text>
            </TouchableOpacity>
            </View>
        ) 
    )}


    <CallAndBuySomething message={"Appelles pour acheter à partir de 2000 FCFA et vous faire livrer à la maison ces livres riches de connaissances à découvrir"} isProduct={true} style={{position: "absolute", bottom: 5, left: 5}}/>

    {isPreferredBook?
      <TouchableOpacity style={{position: "absolute", bottom: 10, right: 10}} 
        onPress={() => {
        setIsPreferredBook((i) => !i);
        removeFromPreferredBooks(idLivre);
        }}>
          <Ionicons name='heart' color={"black"} size={40}/>
      </TouchableOpacity>
    :
      <TouchableOpacity style={{position: "absolute", bottom: 10, right: 10}} 
        onPress={() => {
        setIsPreferredBook((i) => !i);
        addInPreferredBooks(idLivre);
        }}>
          <Ionicons name='heart-outline' color={"black"} size={40}/>
      </TouchableOpacity>
    }

    </SafeAreaView>
  );
};
//make this component available to the app
export default PartiesLivreScreen;

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  item: {
    flexDirection: "row",
  },
  itemTitle: {
    fontSize: 15,
    marginBottom: 4,
    marginLeft: 20,
  },
  i404: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '50%'
  },
  panel: {
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'black',
    width: '95%',
    height: 100,
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 10,
    paddingHorizontal: 10,
    paddingBottom: 10
  },
  normalText: {
    fontSize: 18,
    color: 'black'
  },
  btn:{
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    backgroundColor: 'black',
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
   btnText:{
    fontSize: 18,
    color: blue
  },
});
