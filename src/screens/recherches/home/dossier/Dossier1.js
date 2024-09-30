//import liraries
import React, { useState, useContext, useEffect } from "react";

import {
  StyleSheet, ActivityIndicator,
  Text, TouchableOpacity, View, ScrollView, Alert
} from "react-native";
import { API_SERVER, blue, gray, green, moyenneRequiseToVote } from "../../../../../assets/constants";
import HeaderTitle from "../../../../components/header/HeaderTitle";
import { AuthContext } from "../../../../navigation/index";
import ListDossier from "../../../../components/list/ListDossier";

// create a component
const Dossier1 = ({ route, navigation }) => {

  const { livre } = route.params;
  const [isLoading, setIsloading] = useState(true); 
  const {userData, setUserData} = useContext(AuthContext);
  const [dossiers, setDossiers] = useState([]);
  
  useEffect(() => {
    GetUserDossiers();
  }, []);


  const GetUserDossiers = async () => {
    fetch(API_SERVER + "/api/dossiers/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      }
    })
      .then((res) => res.json())
      .then((resJson) => {
        //console.log(resJson);
        setDossiers(resJson);
      })
      .catch((error) => {console.log(error); setDossiers([]);})
      .finally(() => setIsloading(false));
  };

  const deleteDossier = (idDossier) =>  {
    setDossiers(dossiers.filter((dossier) => dossier.id != idDossier))

    fetch(API_SERVER + "/api/dossiers/add/"+ idDossier +"/", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      }
    })
    .then((response) => {
      //console.log(response);
    })
    .catch((error) => console.log(error));
  };


  return (
    <View>
    {isLoading ?
      (
        <ActivityIndicator style={{ justifyContent: "center", marginTop: 200 }} />
      ) : (
      <View>
        <HeaderTitle title={"Demandes d'autorisations"} navigation={navigation}/>
        <ScrollView style={{ marginBottom: 120}} >
        
        <View>
          <Text style={{...styles.header, marginTop: 10, marginLeft: 20}}>
            Historique 
          </Text>

          {dossiers && (dossiers.length > 0) ? (
          <View>
            <ListDossier
              dossiers={dossiers}
              navigation={navigation}
              deleteDossier={deleteDossier}
            />
            
          </View>
          ) :  (
            <View style={styles.panel}>
              <Text style={styles.normalText}>
                Aucune demande n'a été enregistrée. {'\n\n'}
                Pour en faire une, il vous suffit d'envoyer une photo de votre bulletin de notes d'école avec une note supérieure ou égale à {moyenneRequiseToVote}/20 sur la discipline.
              </Text>
            </View>
            ) 
          }

          <View style={{flexDirection: "row", flexWrap: 'wrap', justifyContent: "space-around", marginBottom: 50}}>
              <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('camera_dossier', {livre: livre})}>
                  <Text style={styles.btnText}>Demander autorisation</Text>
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
export default Dossier1;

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
    fontSize: 22,
    alignSelf: 'flex-start'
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
   btnText:{
    fontSize: 18,
    color: 'black'
  },
  
});
