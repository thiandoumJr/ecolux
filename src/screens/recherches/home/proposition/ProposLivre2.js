import {React, useContext, useState, useEffect} from "react";
import { StyleSheet, Text, View, ActivityIndicator, ScrollView, TouchableOpacity } from "react-native";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";
import List from "../../../../components/list/List";
import { API_SERVER, blue, gray, green, acceptedBook } from "../../../../../assets/constants";
import { AuthContext } from "../../../../navigation/index";

const ProposLivre2 = ({ route, navigation }) => {
  const { form1 } = route.params;
  const {userData, setUserData} = useContext(AuthContext);
  const [data, setData] = useState({});
  const [previousPage, setPreviousPage] = useState("");
  const [nextPage, setNextPage] = useState("");
  const [isLoading, setIsloading] = useState(true); 
  const [redirected, setRedirected] = useState(false); 
  
  useEffect(() => {
    SearchSimilarBooks();
  }, []);


  const SearchSimilarBooks = async () => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + "/api/livres?matiere=" + form1.selectedMatiere.id + 
    "&classe=" + form1.selectedClasse.id + "&nbPage=" + form1.nbPage + "&nbChapitre=" + form1.nbChapitre
   + "&indicatifPays=" + userData.user.indicatif, {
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
    navigation.navigate("prop_livre3", {navigation: navigation, form1: form1});
  }


  return (
    <View>
    {isLoading ?
      (
        <ActivityIndicator style={{ justifyContent: "center", marginTop: 200 }} />
      ) : (
      <View>
        <HeaderPropos1 navigation={navigation} />
        <ScrollView style={{ marginBottom: 120}} >
        
        <View>
          <Text style={{...styles.header, marginTop: 10}}>
            Livres similaires dans Ecolux:
          </Text>
          <View style={styles.section}>
            <Text style={styles.normalText}>
                Chaque livre n'est répertorié <Text style={{fontWeight: "bold",}}>qu'une seule fois</Text> dans la plateforme. Vérifiez son existence avant de poursuivre. 
            </Text>
          </View>
          {data.livres && (data.livres.length > 0) ? (
          <View>
            <List
              livres={data.livres}
              matieres={data.matieres}
              branches={data.branches}
              classes={data.classes}
              niveaux={data.niveaux}
              navigation={navigation}
              previousPage={previousPage}
              nextPage={nextPage}
              requestPaginatedBooks={requestPaginatedBooks}
            />
            
          </View>
          ) : (redirected ? (
            <View style={styles.panel}>
            <Text style={styles.normalText}>
              Aucun livre similaire n'a été encore accepté dans la plateforme. 
            </Text>
            </View>
            ) : redirect()
            )
          } 
          <View style={{flexDirection: "row", flexWrap: 'wrap', justifyContent: "space-around", marginBottom: 50}}>
              <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("prop_livre3", {navigation: navigation, form1: form1})}>
                  <Text style={styles.btnText}>Poursuivre ma proposition</Text>
              </TouchableOpacity>
                
              <TouchableOpacity style={styles.btnWhite} onPress={() => navigation.goBack()}>
                  <Text style={styles.btnText}>Retour</Text>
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
    fontWeight: "bold",
    fontSize: 25,
    alignSelf: 'center'
  },
  btn:{
    width: '65%',
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: green,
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
    color: 'black'
  },
});
export default ProposLivre2;
