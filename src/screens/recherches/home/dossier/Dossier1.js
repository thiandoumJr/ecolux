//import liraries
import { useContext, useEffect, useState } from "react";

import { AntDesign } from "@expo/vector-icons";
import {
  ActivityIndicator,
  Alert, Dimensions,
  ScrollView,
  StyleSheet,
  Text, TouchableOpacity, View
} from "react-native";
import { API_SERVER, expoCamera, green, moyenneRequiseToVote } from "../../../../../assets/constants";
import CameraMultiShots from "../../../../components/camera/multiShots/CameraMultiShots";
import HeaderTitle from "../../../../components/header/HeaderTitle";
import ListDossier from "../../../../components/list/ListDossier";
import { AuthContext } from "../../../../navigation/index";


// create a component
const Dossier1 = ({ route, navigation }) => {

  const { livre, epreuve } = route.params;
  const [isLoading, setIsloading] = useState(true); 
  const {userData, setUserData} = useContext(AuthContext);
  const [dossiers, setDossiers] = useState([]);

  const [isLoadingCamera, setIsloadingCamera] = useState(false); 
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [tabShots, setTabShots] = useState([]);
  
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
    setDossiers(dossiers.filter((dossier) => dossier.id != idDossier));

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



  /*const submitAlbum = (albums, i, idDossier) =>  {
      FileSystem.uploadAsync(API_SERVER + "/api/dossiers/add/"+ idDossier +"/?numero="+(i+1), albums[i].uri, {
        fieldName: 'photo',
        httpMethod: 'PUT',
        uploadType: FileSystem.FileSystemUploadType.MULTIPART,
        headers: {"Authorization": "Token " + userData.token}
      })
      .then((res) => {
          //console.log(res);
          if(res.status == 201) {
            if(i+1 < albums.length) {
              submitAlbum(albums, i+1, idDossier);
            }else{
              Alert.alert('Success', "Votre dossier a été soumis avec succés!"
                , [{text: 'Ok', 
                  onPress: () => {
                    setIsCameraActive(false);
                  }
              }]);
            } 
          }else{
            deleteDossier(idDossier);
            setIsloadingCamera(false);
          }
      })
      .catch((error) => {
        console.log(error);
        deleteDossier(idDossier);
        setIsloadingCamera(false);
      })
    }*/
  
    const submitAlbum = async (albums, i, idDossier) => {
      try {
        // Create FormData
        const formData = new FormData();
        
        // Add the file to FormData
        formData.append('photo', {
          uri: albums[i].uri,
          type: 'image/jpeg', // or detect mime type from uri
          name: `photo_${i + 1}.jpg`, // or extract from uri
        });

        // Make the request
        const response = await fetch(
          `${API_SERVER}/api/dossiers/add/${idDossier}/?numero=${i + 1}`,
          {
            method: 'PUT',
            headers: {
              'Authorization': `Token ${userData.token}`,
              'Content-Type': 'multipart/form-data',
            },
            body: formData,
          }
        );

        if (response.status === 201) {
          if (i + 1 < albums.length) {
            await submitAlbum(albums, i + 1, idDossier);
          } else {
            Alert.alert('Success', "Votre dossier a été soumis avec succés!", [
              {
                text: 'Ok',
                onPress: () => {
                  setIsCameraActive(false);
                }
              }
            ]);
          }
        } else {
          deleteDossier(idDossier);
          setIsloadingCamera(false);
        }
      } catch (error) {
        console.log(error);
        deleteDossier(idDossier);
        setIsloadingCamera(false);
      }
    };
    

    const submitDossier = (albums) => {
  
      fetch(API_SERVER + "/api/dossiers/add/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Token " + userData.token
        },
        body: JSON.stringify({
          camera: expoCamera,
         }),
      })
      .then((res) => res.json())
      .then((result) => {
          if(result.id != null) {
            
            submitAlbum(albums, 0, result.id);
              
          }else{
            //console.log(result);
            Alert.alert('Echec', 'Oups, requête non traitée. Veuillez soumettre à nouveau.', [
              {text: 'Ok', onPress: () => {}},
            ]);
            setIsloadingCamera(false);
          }
      })
      .catch((error) => {console.log(error); setIsCameraActive(false);})
    }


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
          <Text style={{...styles.header, fontFamily: "OpenSansBold", marginTop: 10, marginLeft: 20}}>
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
              <Text style={{...styles.consigne, marginTop: 10, marginHorizontal: 5, fontFamily: "OpenSansBoldItalic"}}>
                Aucune demande n'a été enregistrée. {'\n\n'}
                Pour en faire une, il vous suffit d'envoyer une photo de votre bulletin de notes d'école avec une note supérieure ou égale à {moyenneRequiseToVote}/20 sur la discipline.
              </Text>
            ) 
          }

          <View style={{flexDirection: "row", flexWrap: 'wrap', justifyContent: "space-around", marginBottom: 50}}>
              <TouchableOpacity style={styles.btn} onPress={() => setIsCameraActive(true)}>
                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>Demander autorisation</Text>
              </TouchableOpacity>
                
              <TouchableOpacity style={styles.btnWhite} onPress={() => navigation.goBack()}>
                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>Retour</Text>
              </TouchableOpacity>
            </View>
        </View>
        </ScrollView> 
      </View>    
    )} 

    {isCameraActive && (
          <View style={{position: "absolute", flex:1, width: Dimensions.get("window").width, height: Dimensions.get("window").height, borderWidth: 0, elevation: 500, zIndex: 500, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <CameraMultiShots tab={tabShots} setTab={setTabShots} showGallery={showGallery} setShowGallery={setShowGallery} 
            isLoadingCamera={isLoadingCamera} setIsLoadingCamera={setIsloadingCamera} finalAction={submitDossier} 
            titreGallery={" Vos notes d'école "}
            titreLoading={"Vos notes sont entrain d'être uploader! Veuillez patienter!"} titreButton={" Envoyer mes notes "}
            consigne={""}
            confirmationQuestion={"Confirmez-vous la soumission de vos notes?"}/>
            
            {!showGallery && 
            <TouchableOpacity
              style={{
                position: "absolute",
                right: 5,
                top: 5,
                elevation: 500,
                zIndex: 500,
              }}
              onPress={() => setIsCameraActive(false)}
            >
              <AntDesign name="close" size={40} color="red" />
            </TouchableOpacity>
            }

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
    //fontWeight: "bold",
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
  consigne: {
    fontSize: 16,
    //fontStyle: "italic",
    textAlign: "center",
    color: 'blue',
  }
  
});
