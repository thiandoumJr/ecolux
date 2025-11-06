import { AntDesign, Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from 'expo-document-picker';
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import {
  Alert, Dimensions,
  ScrollView,
  StyleSheet, Text, TouchableOpacity,
  View
} from "react-native";
import { API_SERVER, blue, expoCamera, lightBlue } from "../../../../assets/constants";
import CameraMultiShots from "../../../components/camera/multiShots/CameraMultiShots";
import HeaderPropos1 from "../../../components/header/HeaderPropos1";
import Loading from "../../../components/loading/loading";
import Step from "../../../components/other/Step";
import { AuthContext } from "../../../navigation";



const ProposEpreuve3 = ({ route, navigation }) => {
  const { form1 } = route.params;
  const {userData, setUserData} = useContext(AuthContext);
  const [activePays, setActivePays] = useState(userData && userData.user && userData.user.pays);

  const [isLoading, setIsLoading] = useState(false);
  const [toLoad, setToLoad] = useState(null);
  const [isLoadingCamera, setIsloadingCamera] = useState(false); 
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [tabShots, setTabShots] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [epreuveId, setEpreuveId] = useState(0);


  useEffect(() => {
      
        try {
            Speech.speak("Maintenant, il faut prendre en photos l'épreuve au complet ou joindre un fichier de l'épreuve."
              , {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
        } catch (error) {
            console.log(error);
        } 
        
    
    }, []);
  
  const deleteEpreuve = (idEpreuve) =>  {
    fetch(API_SERVER + "/api/epreuves/propositions-epreuves/add/"+ idEpreuve +"/", {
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


  const submitAlbum = async (albums, i, idEpreuve) => {
    try {
      // Create FormData
      const formData = new FormData();
      
      // Add the file to FormData
      formData.append('image', {
        uri: albums[i].uri,
        type: 'image/jpeg', // or detect mime type from uri
        name: `image_${i + 1}.jpg`, // or extract from uri
      });

      // Make the request
      const response = await fetch(
        `${API_SERVER}/api/epreuves/propositions-epreuves/add/${idEpreuve}/?numero=${i + 1}`,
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
          await submitAlbum(albums, i + 1, idEpreuve);
        } else {
          setSubmitted(true);
          setEpreuveId(idEpreuve);
          Alert.alert('Success', "Votre épreuve a été soumise avec succés!", [
            {
              text: 'Ok',
              onPress: () => {
                setIsCameraActive(false);
                setTabShots([]);
                setIsloadingCamera(false);
                setShowGallery(false);
                navigation.navigate('prop_epreuve4', {
                  form1: { ...form1, idEpreuve: idEpreuve }
                });
              }
            }
          ]);
        }
      } else {
        deleteEpreuve(idEpreuve);
        setIsloadingCamera(false);
        Alert.alert('Echec', 'Oups, requête non traitée. Veuillez soumettre à nouveau.', [
          { text: 'Ok', onPress: () => {} },
        ]);
      }
    } catch (error) {
      console.log(error);
      deleteEpreuve(idEpreuve);
      setIsloadingCamera(false);
      Alert.alert('Echec', 'Oups, requête non traitée. Veuillez soumettre à nouveau.', [
        { text: 'Ok', onPress: () => {} },
      ]);
    }
  };



  /*const submitAlbum = (albums, i, idEpreuve) =>  {
    FileSystem.uploadAsync(API_SERVER + "/api/epreuves/propositions-epreuves/add/"+ idEpreuve +"/?numero="+(i+1), albums[i].uri, {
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
            setSubmitted(true);
            setEpreuveId(idEpreuve);
            Alert.alert('Success', "Votre épreuve a été soumise avec succés!"
              , [{text: 'Ok', 
                onPress: () => {
                  setIsCameraActive(false);
                  setTabShots([]);
                  setIsloadingCamera(false); 
                  setShowGallery(false);
                  navigation.navigate('prop_epreuve4', {
                    form1: {...form1, idEpreuve: idEpreuve}
                  });

                }
            }]);
          } 
        }else{
          deleteEpreuve(idEpreuve);
          setIsloadingCamera(false);
          Alert.alert('Echec', 'Oups, requête non traitée. Veuillez soumettre à nouveau.', [
            {text: 'Ok', onPress: () => {}},
          ]);
        }
    })
    .catch((error) => {
      console.log(error);
      deleteEpreuve(idEpreuve);
      setIsloadingCamera(false);
      Alert.alert('Echec', 'Oups, requête non traitée. Veuillez soumettre à nouveau.', [
        {text: 'Ok', onPress: () => {}},
      ]);
    })
  } */

  const submitEpreuveWithPhotos = (albums) => {

    fetch(API_SERVER + "/api/epreuves/propositions-epreuves/add/", {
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
    .catch((error) => {console.log(error); setIsCameraActive(false); setTabShots([]); setIsloadingCamera(false); setShowGallery(false);})
  }

  const submitFile = async (file, idEpreuve) => {
    try {
      console.log(file);
      console.log("tttttttttyyyyyyyyyyyy");

      // Create FormData
      const formData = new FormData();
      
      // Add the PDF file to FormData
      formData.append('pdf', {
        uri: file.uri,
        name: file.uri.split('/').pop() || 'document.pdf',
        type: 'application/pdf',
      });

      // Make the fetch request
      const response = await fetch(
        API_SERVER + "/api/epreuves/propositions-epreuves/add/" + idEpreuve + "/?numero=0",
        {
          method: 'PUT',
          headers: {
            'Authorization': 'Token ' + userData.token,
            'Content-Type': 'multipart/form-data',
          },
          body: formData,
        }
      );

      console.log("pppppppppyyyyyyyyyyyy");
      console.log(response);

      if (response.status === 201) {
        setSubmitted(true);
        setEpreuveId(idEpreuve);
        
        Alert.alert(
          'Success',
          "Votre épreuve a été soumise avec succés. Il reste maintenant à définir la hierarchisation de l'épreuve.",
          [{
            text: "OK",
            onPress: () => {
              setIsLoading(false);
              setToLoad(null);
              navigation.navigate('prop_epreuve4', {
                form1: { ...form1, idEpreuve: idEpreuve }
              });
            }
          }]
        );
      } else {
        deleteEpreuve(idEpreuve);
        setIsLoading(false);
        setToLoad(null);
        
        Alert.alert(
          'Echec',
          'Oups, requête non traitée. Veuillez soumettre à nouveau.',
          [{ text: 'Ok', onPress: () => {} }]
        );
      }
    } catch (error) {
      console.log(error);
      deleteEpreuve(idEpreuve);
      setIsLoading(false);
      setToLoad(null);
      
      Alert.alert(
        'Echec',
        'Oups, requête non traitée. Veuillez soumettre à nouveau.',
        [{ text: 'Ok', onPress: () => {} }]
      );
    }
  };

  /* const submitFile = async (file, idEpreuve) => {
    console.log(file);
    console.log("tttttttttyyyyyyyyyyyy");
    FileSystem.uploadAsync(
      API_SERVER + "/api/epreuves/propositions-epreuves/add/" + idEpreuve + "/?numero=0", file.uri, {
            fieldName: 'pdf',
            httpMethod: 'PUT',
            uploadType: FileSystem.FileSystemUploadType.MULTIPART,
            headers: {"Authorization": "Token " + userData.token}
        }
    )
    .then((res) => {
        console.log("pppppppppyyyyyyyyyyyy");
        console.log(res);
        if (res.status == 201) {
            setSubmitted(true);
            setEpreuveId(idEpreuve);
            Alert.alert('Success', "Votre épreuve a été soumise avec succés. Il reste maintenant à définir la hierarchisation de l'épreuve.", 
              [{text: "OK", onPress: () => {
                  setIsLoading(false);
                  setToLoad(null);
                  navigation.navigate('prop_epreuve4', {
                    form1: {...form1, idEpreuve: idEpreuve}
                  });
                }
              }]);
        }
        else {
            deleteEpreuve(idEpreuve);
            setIsLoading(false);
            setToLoad(null);
            Alert.alert('Echec', 'Oups, requête non traitée. Veuillez soumettre à nouveau.', [
              {text: 'Ok', onPress: () => {}},
            ]);
        }
    }).catch((error) => {
        console.log(error);
        deleteEpreuve(idEpreuve);
        setIsLoading(false);
        setToLoad(null);
        Alert.alert('Echec', 'Oups, requête non traitée. Veuillez soumettre à nouveau.', [
          {text: 'Ok', onPress: () => {}},
        ]);
    });
  } */

  const submitEpreuveWithFile = (file) => {
    console.log(file);
    fetch(API_SERVER + "/api/epreuves/propositions-epreuves/add/", {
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
        console.log("tttttttttyyyyyyyyyyyy");
        if (result.id != null) {
            console.log("tttttttttyyyyyyyyyyyy");
            submitFile(file, result.id);
        } else {
            //console.log(result);
            Alert.alert('Echec', 'Oops, requête non traitée. Veuillez soumettre à nouveau.');
            setIsLoading(false);
            setToLoad(null);
        }
    }).catch((error) => { 
      console.log(error); 
      setIsLoading(false);
      setToLoad(null); 
    });
  };


  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf', // Allow all file types
        copyToCacheDirectory: true, // Copies the file to app's cache directory
        multiple: false
      });

      if (result.assets && result.assets.length == 1) {
        console.log("oooooooooopppppppppppppppppp");
        setIsLoading(true);
        setToLoad(<Loading callback={() => submitEpreuveWithFile(result.assets && (result.assets.length == 1) && result.assets[0])} infos={"L'épreuve est entrain d'être uploader! Veuillez patienter!"}/>);  
      } else {
        Alert.alert('Echec', 'Oups, requête non traitée. Veuillez soumettre à nouveau.', [
          {text: 'Ok', onPress: () => {}},
        ]);
        console.log(result);
      }

      /*if (result.type === 'success') {
        submitEpreuveWithFile(result);
      } else {
        console.log(result);
      }*/
    } catch (err) {
      console.log('Error picking document:', err);
      setIsLoading(false);
      setToLoad(null); 
    }
  };



  return (
    <View>
        <HeaderPropos1 isLivre={false} navigation={navigation} />
        <ScrollView>
        <View>
          <Text style={{...styles.header, fontFamily: "OpenSansBold"}}>
            Nouvelle proposition d'épreuve:
          </Text>
        </View>
        <Step title={"Etape 2"} backward={()=>navigation.goBack()} forward={() => {!submitted ? setIsCameraActive(true) : navigation.navigate('prop_epreuve4', {form1: form1})}}/> 
        <View style={styles.container}>
        {!submitted ?
          <View style={{ width: '100%' }}>
              <Text style={{...styles.header2, fontFamily: "OpenSansBold"}}>
                Photos ou Fichier de l'épreuve
              </Text>
              <Text style={{...styles.texte, fontFamily: "OpenSansRegular"}}>
                  Veuillez joindre l'énoncé de l'épreuve par photos ou par fichier joint.
              </Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginTop: 30, marginBottom: 10 }}>
                  <TouchableOpacity style={styles.btn} onPress={() => setIsCameraActive(true)}>
                      <Ionicons name="camera-outline" size={32} color={blue} />
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>Photographier</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.btn} onPress={() => pickDocument()}>
                      <Ionicons name="attach-outline" size={32} color={blue} />
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>Joindre fichier</Text> 
                  </TouchableOpacity>
              </View>
          </View> :
          <View style={{ flexDirection: 'column', width: '100%' }}>
              <View style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name="checkmark-circle-sharp" size={70} color="green" />
                  <Text style={{...styles.texte, fontFamily: "OpenSansRegular"}}>
                      Enoncé soumis avec succès
                  </Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginTop: 30, marginBottom: 10 }}>
                  <TouchableOpacity style={styles.btn} onPress={() => {
                      navigation.navigate('prop_epreuve4', {
                        form1: {...form1, idEpreuve: epreuveId}
                      });
                  }}>
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>Continuer</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.btn} onPress={() => {
                      setSubmitted(false);
                      deleteEpreuve(epreuveId);
                  }}>
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>Supprimer</Text>
                  </TouchableOpacity>
              </View>
          </View>
        }
        </View>
        </ScrollView>

        {isLoading && toLoad}



        {isCameraActive && (
          <View style={{position: "absolute", width: Dimensions.get("window").width, height: Dimensions.get("window").height, borderWidth: 0, elevation: 500, zIndex: 500, backgroundColor: "rgba(0,0,0,0.3)"}}>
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
                elevation: 500,
                zIndex: 500,
              }}
              onPress={() => {setIsCameraActive(false); setTabShots([]); setIsloadingCamera(false); setShowGallery(false);}}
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
    //fontWeight: 'bold',
    fontSize: 22,
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginVertical: 10,
  },
  header2: {
    //fontWeight: 'bold',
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
    alignItems: "center",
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
