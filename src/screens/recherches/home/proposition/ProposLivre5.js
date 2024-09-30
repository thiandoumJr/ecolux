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
import Loading from "../../../../components/loading/loading";
import * as FileSystem from 'expo-file-system';

const ProposLivre5 = ({ route, navigation }) => {
  const {userData, setUserData, message, setMessage} = useContext(AuthContext);
  const { form1, couverture } = route.params;
  const [formChap, setFormChap] = useState(
    {
      nbChapitre: form1.nbChapitre,
      nbExosByChapitre: [],
      linesToRender: []
    }
  );

  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [toLoad, setToLoad] = useState(null);
  const noFormValidationRef = useRef(false);

  useEffect(() => {
    defineLinesToRender();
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
  const submitBook = () => {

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

  }

  const randomIntFromInterval = (min, max) => { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min);
  }

  const defineLinesToRender = () => {
    setFormChap((f) => {
      let initialSet = [], toRender = [];
      for(let i=0; i<f.nbChapitre; i++){
        initialSet.push(null);
        toRender.push(
          <View style={styles.line}>
            <Text style={{...styles.firstColumn, ...styles.texte}}>Chapitre {i + 1}</Text>
            <View style={{...styles.exoPart, ...styles.secondColumn}}>
              <TextInput style={styles.exoInput} onChangeText={(newValue, index) => {updateNbExos(newValue, i)}} value={initialSet[i]}/>
              <Text style={styles.texte}>exos</Text>
            </View>
          </View>
        );
      }
      return {...f, nbExosByChapitre: [...initialSet], linesToRender: [...toRender]}
    });
  }


  const updateNbExos = (value, key)  => {
    setFormChap((f) => {
      let set1 = [], set2 = [];
      key = Number(key);
      for(let i=0; i<key; i++){
        set1[i] = f.nbExosByChapitre[i];
        set2[i] = f.linesToRender[i];
      }
      set1[key] = value;
      set2[key] = (
          <View style={styles.line}>
            <Text style={{...styles.firstColumn, ...styles.texte}}>Chapitre {key + 1}</Text>
            <View style={{...styles.exoPart, ...styles.secondColumn}}>
              <TextInput style={styles.exoInput} onChangeText={(newValue, index) => {updateNbExos(newValue, key)}} value={value}/>
              <Text style={styles.texte}>exos</Text>
            </View>
          </View>
      );
      for(let i=key+1; i<f.nbExosByChapitre.length; i++){
        set1[i] = f.nbExosByChapitre[i];
        set2[i] = f.linesToRender[i];
      }
      return {...f, nbExosByChapitre: [...set1], linesToRender: [...set2]}

    });

    if(error) {
      setError(false);
      setErrorMessage("");
    }

  }



  const addLine = () => {
    setFormChap((f) => {
      return {...f, nbChapitre: Number(f.nbChapitre) + 1, nbExosByChapitre: [...(f.nbExosByChapitre), null]
      , linesToRender: [...(f.linesToRender), (
          <View style={styles.line}>
            <Text style={{...styles.firstColumn, ...styles.texte}}>Chapitre {Number(f.nbChapitre) + 1}</Text>
            <View style={{...styles.exoPart, ...styles.secondColumn}}>
              <TextInput style={styles.exoInput} onChangeText={(newValue, index) => {updateNbExos(newValue, f.nbChapitre)}} value={null}/>
              <Text style={styles.texte}>exos</Text>
            </View>
          </View>
      )]}
    });
    if(error) {
      setError(false);
      setErrorMessage("");
    }
  }


  const deleteLine = () => {
    setFormChap((f) => {
      if(f.nbChapitre > 0) {
        let set1 = [], set2 = [];
        for(let i=0; i<Number(f.nbChapitre) -1; i++){
          set1[i] = f.nbExosByChapitre[i];
          set2[i] = f.linesToRender[i];
        }
        return {...f, nbChapitre: Number(f.nbChapitre) - 1, nbExosByChapitre: [...set1], linesToRender:[...set2]}
      }
      return {...f}
    });
    if(error) {
      setError(false);
      setErrorMessage("");
    }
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

  const validateFormBeforeSendingIt = () => {

    //saving exceptional book forms with exo numbers exceeding 100, etc 
    if (formChap.nbExosByChapitre[formChap.nbChapitre - 1] == "ALL_MIGHT") {
      noFormValidationRef.current = true;

      return true;
    } 

    //saving normal books based on constraints 1 to 100 exos by chapter
    let err=false, errMess="";

    for(let i=0; i<formChap.nbChapitre; i++){
      if((!Number(formChap.nbExosByChapitre[i])) || (Number(formChap.nbExosByChapitre[i]) <= 0)){
        err = true;
        errMess = "Veuillez remplir correctement les nombres d'exos!";
        break;
      }
      else if(Number(formChap.nbExosByChapitre[i]) > 100){
        err = true;
        errMess = "Un chapitre a un nombre d'exo trop grand!";
        break;
      }
    }
    
    setError(err);
    setErrorMessage(errMess);

    if(!err){
      return true;
    }else{
      return false;
    }
  }

  const handlePart5Propos = () => {
    if(validateFormBeforeSendingIt()){
      console.log('Correct Form!');
      setIsLoading(true); setToLoad(<Loading callback={submitBook} infos={"La création du livre prend du temps! Veuillez patienter!"}/>);
    }else{
      console.log('Wait! Incorrect Form!');
    }
  }

  return (
    <View>
        {isLoading && toLoad}
        <HeaderPropos1 navigation={navigation} />
        <ScrollView>
          <View style={styles.container}>
            <Text style={styles.header}>
              Squelette du livre
            </Text>
            <Text style={styles.texte}>
              Indiquez le <Text style={{fontWeight: "bold",}}>nombre d'exercices</Text> de chaque chapitre: 
            </Text>
            <View style={styles.line}>
              <Text style={{...styles.firstColumn, ...styles.texte, fontWeight: "700",}}>Chapitres</Text>
              <Text style={{...styles.firstColumn, ...styles.texte, fontWeight: "700",}}>Nombre d'exos</Text>
            </View>  
            {formChap.linesToRender}
            <View style={{...styles.line, justifyContent: "center"}}>
                <TouchableOpacity onPress={() => addLine()}>
                  <Ionicons name='add-circle-outline' color='gray' size={35}/> 
                </TouchableOpacity>
                <TouchableOpacity onPress={() => deleteLine()}>
                  <Ionicons name='remove-circle-outline' color='gray' size={35}/> 
                </TouchableOpacity>
            </View>
            {error?(<Text style={styles.error}>{errorMessage}</Text>):''}
            <TouchableOpacity style={styles.btn} onPress={() => askConfirmation()}>
                <Text style={styles.btnText}>
                  Finaliser
                </Text>
            </TouchableOpacity>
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
