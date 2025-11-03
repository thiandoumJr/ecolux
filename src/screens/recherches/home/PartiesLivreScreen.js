//import liraries
import { Ionicons } from "@expo/vector-icons";
import * as Linking from 'expo-linking';
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { API_SERVER, blue } from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";
import Parties from "../../../components/other/Parties";
import { AuthContext } from "../../../navigation";
import { savePreferredBooks } from "../../../navigation/UserData";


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




  const  handleRedirectToShop = async () => {
      // Create the WhatsApp URL with your business phone number
      // The URL includes the phone number and an optional pre-filled message
      const url = `https://missionremontada.com`;
      
      // Check if WhatsApp is installed on the device
      const canOpen = await Linking.canOpenURL(url);
      
      if (canOpen) {
        await Linking.openURL(url);
      }
  };


  return (
    <SafeAreaView style={styles.content}>
      <HeaderCorr livre={livre} navigation={navigation} />

      {isLoading ? (
        <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} />
      ) : 
      ((livre && livre.composition) ? (
          <ScrollView>
            {livre.description && livre.description.trim() &&
            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", padding: 5, marginTop: 10, marginBottom: 20, marginHorizontal: 10, backgroundColor: blue, borderRadius: 10}}>
              <Text style={{fontFamily: "OpenSansBold", fontSize: 18}}>
                <Ionicons name='notifications-circle' color='black' size={20}/> NB: {"\n"}
              </Text>
              <Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}>{livre.description}</Text>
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
              <Text style={{fontSize: 18, fontFamily: "OpenSansRegular"}}>
                Recherche sans résultat.
              </Text>
            </View>
            <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
                  <Ionicons name='arrow-undo-circle-outline' color={blue} size={20}/> 
                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}> Retour</Text>
            </TouchableOpacity>
            </View>
        ) 
    )}


    <TouchableOpacity
        onPress={() => handleRedirectToShop()}
        style={{position: "absolute", padding: 2, bottom: 5, right: 5, flexDirection: "row", alignItems: "center"}}
    >
        <Ionicons name="cart-outline" color='black' size={40} />
        <Ionicons name="caret-forward-outline" color='black' size={20} />
        <Ionicons name="bicycle-outline" color='black' size={40} />
    </TouchableOpacity>
    {/*<CallAndBuySomething message={"Contactes-nous pour négocier, te faire livrer à la maison et découvrir les connaissances cachées dans ces livres"} isProduct={true} style={{position: "absolute", bottom: 5, right: 5}}/>*/}

    {isPreferredBook?
      <TouchableOpacity style={{position: "absolute", bottom: 10, left: 10}} 
        onPress={() => {
        setIsPreferredBook((i) => !i);
        removeFromPreferredBooks(idLivre);
        }}>
          <Ionicons name='heart' color={"black"} size={40}/>
      </TouchableOpacity>
    :
      <TouchableOpacity style={{position: "absolute", bottom: 10, left: 10}} 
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
