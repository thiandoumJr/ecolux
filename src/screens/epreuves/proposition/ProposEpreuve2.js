import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { API_SERVER, blue } from "../../../../assets/constants";
import HeaderPropos1 from "../../../components/header/HeaderPropos1";
import ListEpreuve from "../../../components/list/List";
import { AuthContext } from "../../../navigation";


const ProposEpreuve2 = ({ route, navigation }) => {
  const { form1 } = route.params;
  const {userData, setUserData} = useContext(AuthContext);
  const [activePays, setActivePays] = useState(userData && userData.user && userData.user.pays);
  const [data, setData] = useState({});
  const [previousPage, setPreviousPage] = useState("");
  const [nextPage, setNextPage] = useState("");
  const [isLoading, setIsloading] = useState(true); 
  const [redirected, setRedirected] = useState(false); 
  
  useEffect(() => {
    SearchSimilarBooks();
  }, []);


  useEffect(() => {
  
      try {
        if(data && data.propositionsEpreuve && (data.propositionsEpreuve.length > 0)){
            Speech.speak("Voici des documents similaires dans Ecolux. Tout document n'est répertorié qu'une seule fois. Merci de vérifier son existence avant de poursuivre la soumission."
              , {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
        }
      } catch (error) {
          console.log(error);
      } 
      
  
    }, [data]);


  const SearchSimilarBooks = async () => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + "/api/epreuves/propositions-epreuves/?matieres=[" + form1.matieresIdsSelected + "]" + 
    "&niveaux=[" + form1.niveauxIdsSelected + "]" + "&nbPage=" + form1.nbPage
    + "&actif=All" + "&pays=" + activePays.id + "&typeEpreuve=" + ((form1.typeEpreuve && form1.typeEpreuve.id) || 0)
    + "&numero=" + (form1.numero || 0) + "&anneeScolaire=" + form1.anneeScolaire + "&ecole=" + ((form1.ecole && form1.ecole.id) || 0) 
    , {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        //console.log(resJson.results);
        setData(resJson.results);
        setNextPage(resJson.next);
        setPreviousPage(resJson.previous);
      })
      .catch((error) => {console.log(error); setData({}); setNextPage(""); setPreviousPage("");})
      .finally(() => setIsloading(false));
  };

  const requestPaginatedBooks = async (link) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + link, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        //console.log(resJson.results);
        setData(resJson.results);
        setNextPage(resJson.next);
        setPreviousPage(resJson.previous);
      })
      .catch((error) => {console.log(error); setData({}); setNextPage(""); setPreviousPage("");})
      .finally(() => setIsloading(false));
  };

  const redirect = () => {
    setRedirected(true);
    navigation.navigate("prop_epreuve3", {navigation: navigation, form1: form1});
  }


  return (
    <View>
    {isLoading ?
      (
        <ActivityIndicator style={{ justifyContent: "center", marginTop: 200 }} />
      ) : (
      <View>
        <HeaderPropos1 isLivre={false} navigation={navigation} />
        <ScrollView style={{ marginBottom: 120}} >
        
        <View>
          <Text style={{...styles.header, fontFamily: "OpenSansBold", marginTop: 10, marginHorizontal: 10}}>
            Propositions d'épreuves similaires dans Ecolux:
          </Text>
          <View style={styles.section}>
            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
                Chaque épreuve n'est répertoriée <Text style={{fontFamily: "OpenSansBold",}}>qu'une seule fois</Text> dans la plateforme. Vérifiez son existence avant de poursuivre. 
            </Text>
          </View>
          {data && data.propositionsEpreuve && (data.propositionsEpreuve.length > 0) ? (
          <View>
            <ListEpreuve
              propositionsEpreuve={data.propositionsEpreuve}
              matieres={data.matieres}
              niveaux={data.niveaux}
              navigation={navigation}
              previousPage={previousPage}
              nextPage={nextPage}
              requestPaginatedBooks={requestPaginatedBooks}
            />
            
          </View>
          ) : (redirected ? (
            <View style={styles.section}>
            <Text style={{...styles.normalText, fontFamily: "OpenSansBold"}}>
              Résultat: 
            </Text>
            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
              Aucune épreuve similaire n'a été encore acceptée dans la plateforme. 
            </Text>
            </View>
            ) : redirect()
            )
          } 
          <View style={{flexDirection: "row", justifyContent: "space-around", marginBottom: 50}}>
              <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("prop_epreuve3", {navigation: navigation, form1: form1})}>
                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>Poursuivre ma proposition</Text>
              </TouchableOpacity>
                
              <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>Retour</Text>
              </TouchableOpacity>
            </View>
        </View>
        </ScrollView> 
      </View>    
    )} 
    </View> 
  );
};
const styles = StyleSheet.create({
  panel: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    width: '95%',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 10,
    paddingHorizontal: 10,
    paddingBottom: 10
  },
  section: {
    width: '95%',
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
  header: {
    //fontWeight: "bold",
    fontSize: 21,
    alignSelf: 'center'
  },
  btn:{
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
    marginTop: 40,
    marginBottom: 20
  },
  btnWhite:{
    width: 100,
    height: 40,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    marginTop: 40,
    marginBottom: 20
  },
   btnText: {
    
    fontSize: 18,
    color: blue
  },
});
export default ProposEpreuve2;
