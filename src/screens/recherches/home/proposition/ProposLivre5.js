import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { API_SERVER, green, lightBlue } from "../../../../../assets/constants";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";
import Loading from "../../../../components/loading/loading";
import Composition from "../../../../components/other/Composition";
import { deleteListOfAttributeDeeplyFromObject } from "../../../../navigation/algos";
import { AuthContext } from "../../../../navigation/index";


const ProposLivre5 = ({ route, navigation }) => {
  const {userData, setUserData, message, setMessage} = useContext(AuthContext);
  const { form1, couverture } = route.params;
  const [composition, setComposition] = useState({});
  const [contact, setContact] = useState(
    (userData && userData.user && userData.user.indicatif && userData.user.tel && userData.user.indicatif.trim() && userData.user.tel.trim()
     && (userData.user.tel.trim().length > 5))
     ? (userData.user.tel.trim()) 
    : null
  );

  const [isLoading, setIsLoading] = useState(false);
  const [toLoad, setToLoad] = useState(null);
  const [readyToSubmit, setReadyToSubmit] = useState(false);

  useEffect(() => {
    if(readyToSubmit){
      console.log("Oookaayy");
      setIsLoading(true);
      setToLoad(<Loading callback={submitBook} infos={"Proposition en cours de soumission! Veuillez patienter!"}/>);
    }
  }, [readyToSubmit]);
  


  useEffect(() => {
  
        try {
            Speech.speak("Tu vas indiquer étape par étape, les sous-parties s'il existe, les chapitres contenus dans chaque sous-partie, enfin indiquer les exos de chaque chapitre."
                  , {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
        } catch (error) {
            console.log(error);
        } 
          
      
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
 
    const submitBook = async () => {
      try {
        console.log("//////////////////////////////////////");
        
        // First request - submit book data
        const response = await fetch(API_SERVER + "/api/propositions-livres/add/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Token " + userData.token
          },
          body: JSON.stringify({
            nom: form1.nom,
            nbre_pages: form1.nbPage,
            nbre_chapitres: form1.nbChapitre,
            est_corrige: form1.est_corrige,
            niveaux_ids_selected: form1.niveauxIdsSelected,
            matieres_ids_selected: form1.matieresIdsSelected,
            phone_number_author: contact,
            composition: composition && deleteListOfAttributeDeeplyFromObject(
              {
                sousParties: composition.sousParties,
                areTitres: (composition.areTitres || false),
                areNumeros: (composition.areNumeros || false)
              },
              ["toRender", "areTitres", "areNumeros", "label", "autre", "debut", "nombre"],
              "sousParties"
            )
          }),
        });

        console.log("VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV");
        
        if (response.status !== 201) {
          Alert.alert('Echec', 'Oups, requête non traitée. Veuillez soumettre à nouveau.', [
            { text: 'Ok', onPress: () => {} },
          ]);
          setIsLoading(false);
          setToLoad(null);
          setReadyToSubmit(false);
          return;
        }

        const result = await response.json();

        if (result && result.id) {
          // Second request - upload cover image
          const formData = new FormData();
          formData.append('couverture', {
            uri: couverture.uri,
            name: couverture.uri.split('/').pop() || 'couverture.jpg',
            type: getMimeType(couverture.uri),
          });

          const uploadResponse = await fetch(
            API_SERVER + "/api/propositions-livres/add/" + result.id + "/",
            {
              method: 'PUT',
              headers: {
                'Authorization': 'Token ' + userData.token,
                'Content-Type': 'multipart/form-data',
              },
              body: formData,
            }
          );

          if (uploadResponse.ok) {
            try {
              Speech.speak(
                "Bravo pour ta proposition, elle va être étudiée.     Nous vous contacterons au besoin.",
                { language: "fr-FR", rate: 1, pitch: 1, volume: 2 }
              );
            } catch (error) {
              console.log(error);
            }

            Alert.alert(
              "Success",
              "La proposition de livre a été soumise avec succés!",
              [{ text: 'Ok', onPress: () => navigation.navigate("rechercher") }]
            );
          } else {
            console.log("Upload failed:", await uploadResponse.text());
            Alert.alert('Echec', 'Erreur lors du téléchargement de la couverture.', [
              { text: 'Ok', onPress: () => {} },
            ]);
          }
        }
      } catch (error) {
        console.log(error);
        Alert.alert('Erreur', 'Une erreur est survenue. Veuillez réessayer.', [
          { text: 'Ok', onPress: () => {} },
        ]);
        setIsLoading(false);
        setToLoad(null);
        setReadyToSubmit(false);
      }
  };

  // Helper function to detect MIME type
  const getMimeType = (uri) => {
    const extension = uri.split('.').pop().toLowerCase();
    const mimeTypes = {
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
      gif: 'image/gif',
      webp: 'image/webp',
    };
    return mimeTypes[extension] || 'image/jpeg';
  };

  /*const submitBook = () => {
    
    console.log("//////////////////////////////////////");
    fetch(API_SERVER + "/api/propositions-livres/add/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      },
      body: JSON.stringify({
          nom: form1.nom,
          nbre_pages: form1.nbPage,
          nbre_chapitres: form1.nbChapitre,
          est_corrige: form1.est_corrige,
          niveaux_ids_selected: form1.niveauxIdsSelected,
          matieres_ids_selected: form1.matieresIdsSelected,
          phone_number_author: contact,
          composition: composition && deleteListOfAttributeDeeplyFromObject({sousParties: composition.sousParties, areTitres: (composition.areTitres || false), areNumeros: (composition.areNumeros || false)}, ["toRender", "areTitres", "areNumeros", "label", "autre", "debut", "nombre"], "sousParties")
       }),
    })
    .then((response) => {
      console.log("VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV");
      if(response.status == 201) {
          return response.json();
      }else{
          //console.log(response);
          Alert.alert('Echec', 'Oups, requête non traitée. Veuillez soumettre à nouveau.', [
            {text: 'Ok', onPress: () => {}},
          ]);
          setIsLoading(false);
          setToLoad(null);
          setReadyToSubmit(false);
       }
    })
    .then((result) => {
        //console.log(result);
        if (result && result.id) {
          FileSystem.uploadAsync(API_SERVER + "/api/propositions-livres/add/"+ result.id +"/", couverture.uri, {
            fieldName: 'couverture',
            httpMethod: 'PUT',
            uploadType: FileSystem.FileSystemUploadType.MULTIPART,
            headers: {"Authorization": "Token " + userData.token}
          })
          .then((result) => {
                  //console.log(result);
                  try {
                      Speech.speak("Bravo pour ta proposition, elle va être étudiée.     Nous vous contacterons au besoin." 
                            , {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                  } catch (error) {
                      console.log(error);
                  } 

                  Alert.alert("Success", "La proposition de livre a été soumise avec succés!", [{text: 'Ok', onPress: () => navigation.navigate("rechercher")}]);

          })
          .catch((error) => console.log(error))
      }
    })
    .catch((error) => console.log(error));

  }*/



  return (
    <KeyboardAwareScrollView
      enableOnAndroid={true}
      extraScrollHeight={200}
      keyboardShouldPersistTaps="handled"
      style={{ flex: 1 }}
    >
    <View>
        <HeaderPropos1 isLivre={true} navigation={navigation} />
        <ScrollView>
          <View style={styles.container}>
            <Composition composition={composition} setComposition={setComposition} sujet={"du livre"} contact={contact} setContact={setContact} isLoading={isLoading} setIsLoading={setIsLoading} toLoad={toLoad} setToLoad={setToLoad} setReadyToSubmit={setReadyToSubmit}/>
          </View>
        </ScrollView>
    </View>
    </KeyboardAwareScrollView>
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
