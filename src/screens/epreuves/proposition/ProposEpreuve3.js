import {React, useState} from "react";
import {
  StyleSheet, Text, TouchableOpacity, ScrollView, View
} from "react-native";
import HeaderPropos1 from "../../../components/header/HeaderPropos1";
import Step from "../../../components/other/Step";
import { API_SERVER, blue, gray, green, lightBlue } from "../../../../assets/constants";
import CameraMultiShots from "../../../components/camera/multiShots/CameraMultiShots";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import { AuthContext } from "../../../navigation";
import * as FileSystem from 'expo-file-system';

const ProposEpreuve3 = ({ route, navigation }) => {
  const { form1 } = route.params;
  const {userData, setUserData} = useContext(AuthContext);
  const [activePays, setActivePays] = useState(userData && userData.user && userData.user.pays);

  const [isLoadingCamera, setIsloadingCamera] = useState(false); 
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [tabShots, setTabShots] = useState([]);


  const deleteEpreuve = (idEpreuve) =>  {
    fetch(API_SERVER + "/api/epreuves/proposition-epreuves/add/"+ idEpreuve +"/", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      }
    })
    .then((response) => {
      console.log(response);
    })
    .catch((error) => console.log(error));
  }

  const submitAlbum = (albums, i, idEpreuve) =>  {
    FileSystem.uploadAsync(API_SERVER + "/api/epreuves/proposition-epreuves/add/"+ idEpreuve +"/?numero="+(i+1), albums[i].uri, {
      fieldName: 'image',
      httpMethod: 'PUT',
      uploadType: FileSystem.FileSystemUploadType.MULTIPART,
      headers: {"Authorization": "Token " + userData.token}
    })
    .then((res) => {
        //console.log(res);
        if(res.status == 201) {
          if(i+1 < albums.length) {
            submitAlbum(albums, i+1, idEpreuve);
          }else{
            Alert.alert('Success', "Votre épreuve a été soumise avec succés!"
              , [{text: 'Ok', 
                onPress: () => {

                  setIsCameraActive(false);

                }
            }]);
          } 
        }else{
          deleteEpreuve(idEpreuve);
          setIsloadingCamera(false);
        }
    })
    .catch((error) => {
      console.log(error);
      deleteEpreuve(idEpreuve);
      setIsloadingCamera(false);
    })
  }

  const submitEpreuveWithPhotos = (albums) => {

    fetch(API_SERVER + "/api/epreuves/proposition-epreuves/add/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      },
      body: JSON.stringify({
        titre: form1.titre,
        nbPage: form1.nbPage,
        typeEpreuve: form1.typeEpreuve,
        numero: form1.numero,
        anneeScolaire: form1.anneeScolaire,
        ecole: form1.ecole,
        matieresIdsSelected: form1.matieresIdsSelected,
        niveauxIdsSelected: form1.niveauxIdsSelected,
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
        <HeaderPropos1 navigation={navigation} />
        <ScrollView>
        <View>
          <Text style={styles.header}>
            Nouvelle proposition d'épreuve:
          </Text>
        </View>
        <Step title={"Etape 2"} backward={()=>navigation.goBack()} forward={() => navigation.navigate("cam_couv", {form1: form1, navigation: navigation})}/> 
        <View style={styles.container}>
        <View>
          <Text style={styles.header2}>
            Caractéristiques d'épreuve
          </Text>
          <Text style={styles.texte}>
              Veuillez joindre l'énoncé de l'épreuve par photos ou par fichier joint.
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginVertical: 10 }}>
              <TouchableOpacity style={styles.btn} onPress={() => setIsCameraActive(true)}>
                  <Ionicons name="camera-outline" size={32} color={blue} />
                  <Text style={styles.btnText}>Photographier</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btn} onPress={() => pickFile()}>
                  <Ionicons name="attach-outline" size={32} color={blue} />
                  <Text style={styles.btnText}>Joindre fichier</Text> 
              </TouchableOpacity>
          </View>
        </View> 
        </View>
        </ScrollView>



        {isCameraActive && (
          <View style={{position: "absolute", flex:1, width: "100%", height: "100%", elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <CameraMultiShots tab={tabShots} setTab={setTabShots} showGallery={showGallery} setShowGallery={setShowGallery} 
            isLoadingCamera={isLoadingCamera} setIsLoadingCamera={setIsloadingCamera} finalAction={submitEpreuveWithPhotos} 
            titreGallery={"Photos de l'épreuve "}
            titreLoading={"L'épreuve est entrain d'être uploader! Veuillez patienter!"} titreButton={" Partager l'épreuve "}
            consigne={"Voici les photos de toutes les parties de l'épreuve. Veuillez vérifier que les photos sont claires, nettes, cadrées et dans le bon ordre avant de partager."}
            confirmationQuestion={"Confirmez-vous la soumission de la proposition d'épreuve?"}/>
            
            {!showGallery && 
            <TouchableOpacity
              style={{
                position: "absolute",
                right: 5,
                top: 5,
                elevation: 50,
                zIndex: 50,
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
    alignItems: 'center',
    borderWidth: 1
  },
  header: {
    fontWeight: 'bold',
    fontSize: 22,
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginVertical: 10,
  },
  header2: {
    fontWeight: 'bold',
    fontSize: 21,
  },
  texte: {
    fontSize: 18
  },
  btn:{
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    flexDirection: "column",
    alignContent: "center",
    justifyContent: "center",
    backgroundColor: "black",
    paddingHorizontal: 5,
    paddingVertical: 5
  },
   btnText:{
    fontSize: 18,
    color: blue
  },
});
export default ProposEpreuve3;
