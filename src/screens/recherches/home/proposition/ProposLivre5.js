import React, { useEffect, useState, useContext, useRef } from "react";
import {
  Pressable,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View, Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";
import { API_SERVER, blue, gray, green, lightBlue } from "../../../../../assets/constants";
import { AuthContext } from "../../../../navigation/index";
import Composition from "../../../../components/other/Composition";
import Loading from "../../../../components/loading/loading";
import * as FileSystem from 'expo-file-system';

const ProposLivre5 = ({ route, navigation }) => {
  const {userData, setUserData, message, setMessage} = useContext(AuthContext);
  const { form1, couverture } = route.params;
  const [composition, setComposition] = useState({});

  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [toLoad, setToLoad] = useState(null);
  const noFormValidationRef = useRef(false);

  useEffect(() => {
  }, []);

  
 /* MediaLibrary.getAssetInfoAsync(couverture)
          .then((info) => MediaLibrary.getAlbumAsync(info.uri)
            .then((album) => {
              console.log(album);
              })
            .catch((error) => console.log(error))
          )
          .catch((error) => console.log(error))
           */
  /*const submitBook = () => {

    fetch(API_SERVER + "/api/livres/add/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      },
      body: JSON.stringify({
          nom: form1.nom,
          nbre_pages: form1.nbPage,
          nbre_chapitres: noFormValidationRef.current ? Number(formChap.nbChapitre) -1 : formChap.nbChapitre,
          est_corrige: form1.est_corrige,
          matiereBrut: form1.selectedMatiere,
          classeBrut: form1.selectedClasse,
          branchesBrut: form1.selectedBranches,
          nbExosByChapitreBrut: noFormValidationRef.current ? [...(formChap.nbExosByChapitre.slice(0, formChap.nbExosByChapitre.length -1))] : formChap.nbExosByChapitre,
          indicatifPays: userData.user.indicatif
       }),
    })
    .then((response) => {
      if(response.status == 201) {
          return response.json();
      }else{
          //console.log(response);
          Alert.alert('Echec', 'Oups, requête non traitée. Veuillez soumettre à nouveau.', [
            {text: 'Ok', onPress: () => {}},
          ]);
          setIsLoading(false);
       }
    })
    .then((result) => {
        //console.log(result);
        if (result && result.id) {
          FileSystem.uploadAsync(API_SERVER + "/api/livres/add/"+ result.id +"/", couverture.uri, {
            fieldName: 'couverture',
            httpMethod: 'PUT',
            uploadType: FileSystem.FileSystemUploadType.MULTIPART,
            headers: {"Authorization": "Token " + userData.token}
          })
          .then((result) => {
                  //console.log(result);
                  Alert.alert("Success", "La proposition de livre a été soumise avec succés!", [{text: 'Ok', onPress: () => navigation.navigate("rechercher")}]);
          })
          .catch((error) => console.log(error))
      }
    })
    .catch((error) => console.log(error));

  }*/

  const randomIntFromInterval = (min, max) => { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min);
  }


  const askConfirmation = () => {
    Alert.alert('Confirmation', 'Confirmez-vous la soumission de la proposition du livre?', [
      /*{
        text: 'Annuler',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },*/
      {text: 'Oui', onPress: () => handlePart5Propos()},
      {text: 'Non', onPress: () => {}}
    ]);
  }

  
  /*const handlePart5Propos = () => {
    if(validateFormBeforeSendingIt()){
      console.log('Correct Form!');
      setIsLoading(true); setToLoad(<Loading callback={submitBook} infos={"La création du livre prend du temps! Veuillez patienter!"}/>);
    }else{
      console.log('Wait! Incorrect Form!');
    }
  }*/

  return (
    <View>
        {isLoading && toLoad}
        <HeaderPropos1 navigation={navigation} />
        <ScrollView>
          <View style={styles.container}>

            <Composition askConfirmation={askConfirmation} composition={composition} setComposition={setComposition} sujet={"livre"}/>
           
          </View>
        </ScrollView>
    </View>
  );
}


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
    borderWidth: 1
  },
  header: {
    fontWeight: "bold",
    fontSize: 22,
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginVertical: 10,
  },
  header2: {
    fontWeight: "700",
    fontSize: 18,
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
  error: {
    
    fontSize: 14,
    color: 'red'
  },
  line: {
    flexDirection: "row", 
    alignItems: "center",
    marginTop: 10,
  }, 
  firstColumn: {
    width: "49%",
  }, 
  secondColumn: {
    width: "49%",
    marginLeft: "2%"
  },
  exoPart: {
    flexDirection: "row",
    alignItems: "center"
  },
  exoInput: {
    width: 100,
    height: 40,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10,
    marginRight: 10,
  }
});


export default ProposLivre5;
