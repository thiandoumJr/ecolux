//import liraries
import { AntDesign, Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import * as FileSystem from "expo-file-system";
import * as Linking from 'expo-linking';
import * as MediaLibrary from 'expo-media-library';
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";

import {
  ActivityIndicator,
  Alert,
  Dimensions,
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import ImageViewer from "react-native-image-zoom-viewer";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  API_SERVER, blue,
  expoCamera,
  globalImages,
  learningTips,
  lightBlue,
  maxPropositionParDay,
  reputationSolutionAdd,
  seuilGiveHimAChance, statusRank,
  studentSpeeches,
  visitedExosExpirationBail
} from "../../../../assets/constants";
import CameraMultiShots from "../../../components/camera/multiShots/CameraMultiShots";
import HeaderCorr from "../../../components/header/HeaderCorr";
import HeaderEpreuve from "../../../components/header/HeaderEpreuve";
import Diapo from "../../../components/other/Diapo";
import TreeContentShow from "../../../components/other/TreeContentShow";
import RemotePdfShower from "../../../components/pdf/RemotePdfShower";
import ShareApp from "../../../components/shareApp/shareApp";
import {
  chooseRandomlyFromTextList,
  estimatedDuration, getPhotos, isHisClassDocumentation, printMatieresSelected, printNiveau,
  printNiveaux, printNomTypeEpreuve, renderHeaderExo, renderMiniHeaderExo,
} from "../../../navigation/algos";
import { AuthContext } from "../../../navigation/index";
import { checkExistence, getVisitedExos, hasExpired, resetVisitedExos, saveUser } from "../../../navigation/UserData";




// create a component
const ListeSolutions = ({ route, navigation }) => {
  const { livre, epreuve, partie, chemin } = route.params;
  const { userData, setUserData, updateUserData, solutions, setSolutions, celebrities, setCelebrities, votes, setVotes, propositionCounter, setPropositionCounter
    , stats, setStats, appVersion, setAppVersion, globalData, setGlobalData
    , isDeepLinkActive, setIsDeepLinkActive, updateIsDeepLinkActive} = useContext(AuthContext);
  const [currentUserSolution, setCurrentUserSolution] = useState(null);
  const [data, setData] = useState(null);
  const [isHere, setIsHere] = useState(false);
  const [isLoading, setIsloading] = useState(true); 
  const [selectedOrderingStrategy, setSelectedOrderingStrategy] = useState(1); 
  const [activePays, setActivePays] = useState(userData && userData.user && userData.user.pays);
  const [previousPage, setPreviousPage] = useState("");
  const [nextPage, setNextPage] = useState("");

  const [cheminLearningTips, setCheminLearningTips] = useState([]);

  const [isConfirmationModalVisible, setIsConfirmationModalVisible] = useState(false);
  const [isInfosModalVisible, setIsInfosModalVisible] = useState(false);
  const [isBonusPointVisible, setIsBonusPointVisible] = useState(false);
  const [isTipsModalVisible, setIsTipsModalVisible] = useState(false);
  const [isPhotoCouvertureModalVisible, setIsPhotoCouvertureModalVisible] = useState(false);
  
  const [isDocumentModalVisible, setIsDocumentModalVisible] = useState(false);
  const [photos, setPhotos] = useState([]);
  
  
  const [isLightOn, setIsLightOn] = useState(false);

  const [isLoadingCamera, setIsloadingCamera] = useState(false); 
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [tabShots, setTabShots] = useState([]);

  const [visitsNotified, setVisitsNotified] = useState(false);
  const [audienceChercheurs, setAudienceChercheurs] = useState(null);

  const [isDocLoadingVisible, setIsDocLoadingVisible] = useState(false);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();
  
  const [actionButtonsItems, setActionButtonsItems] = useState(null);

  useEffect(() => {
      //Effet infos chargement image en cours
      if(isDocumentModalVisible) {
        setIsDocLoadingVisible(true);
  
      const timer = setTimeout(() => {
          setIsDocLoadingVisible(false);
        }, 3000); // 3 seconds
  
        // Cleanup timer if component unmounts
        return () => clearTimeout(timer);
      }else{
        setIsDocLoadingVisible(false);
      }
      
  }, [isDocumentModalVisible]);

  useEffect(() => {
    if (epreuve && epreuve.documents) {
      setPhotos(getPhotos(epreuve && epreuve.documents));
    }

   }, []);


   useEffect(() => {

      try {
        if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
          if(livre) {
              if (data && currentUserSolution && (currentUserSolution.id)) {
                  if (currentUserSolution.active) {
                    let text = chooseRandomlyFromTextList(studentSpeeches["presence_propre_solution"])?.trim();
                    console.log(text);
                    if (text) {
                      if (userData && userData.user && userData.user.first_name && userData.user.first_name.trim()) {
                            text = userData.user.first_name.trim() + ", " + text;
                      } 

                      Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                    }
                  }
              }else if (data && solutions && (solutions.length > 0)) {
                  let text = chooseRandomlyFromTextList(studentSpeeches["presence_autres_solutions"])?.trim();
                  console.log(text);
                  if (text) {

                    if (userData && userData.user && userData.user.first_name && userData.user.first_name.trim()) {
                          text = userData.user.first_name.trim() + ", " + text;
                    }
      
                    text = text + "   " + chooseRandomlyFromTextList(studentSpeeches["appel_a_resolution_exo_livre"])?.trim();
                    
                    Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                  }
              }else if (data) {
                  let text = chooseRandomlyFromTextList(studentSpeeches["appel_a_resolution_exo_livre"])?.trim();
                  console.log(text);
                  if (text) {
                          
                    Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                  }
              }
          }else if (epreuve) {
              if (data && currentUserSolution && (currentUserSolution.id)) {
                  if (currentUserSolution.active) {
                    let text = chooseRandomlyFromTextList(studentSpeeches["presence_propre_solution"])?.trim();
                    console.log(text);
                    if (text) {
                      if (userData && userData.user && userData.user.first_name && userData.user.first_name.trim()) {
                            text = userData.user.first_name.trim() + ", " + text;
                      } 

                      Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                    }
                  }
              }else if (data && solutions && (solutions.length > 0)) {
                  let text = chooseRandomlyFromTextList(studentSpeeches["presence_autres_solutions"])?.trim();
                  console.log(text);
                  if (text) {

                    if (userData && userData.user && userData.user.first_name && userData.user.first_name.trim()) {
                          text = userData.user.first_name.trim() + ", " + text;
                    }
      
                    text = text + "   " + chooseRandomlyFromTextList(studentSpeeches["appel_a_resolution_exo_document"])?.trim();
                    
                    Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                  }
              }else if (data) {
                  let text = chooseRandomlyFromTextList(studentSpeeches["appel_a_resolution_exo_document"])?.trim();
                  console.log(text);
                  if (text) {
                          
                    Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                  }
              }
          }
        }
      } catch (error) {
        console.log(error);
      }
      
      
   }, [data, solutions, currentUserSolution]);



  useEffect(() => {
    if(!data) {
      console.log("ààààààààààààààààààààà");
      requestSolutions(selectedOrderingStrategy);
    }else{
      //console.log(solutions);
      //console.log(votes);
    }

    if (!visitsNotified) {
      setTimeout(() => {
        notifyVisitedExos();
      }, 1000);
      setVisitsNotified(true);
    }

    const intervalId = setInterval(() => {
      setIsLightOn(prevState => !prevState);
    }, 2000); // 2000ms = 2 seconds

    // Clean up the interval on component unmount
    return () => clearInterval(intervalId);
  
   }, [votes, solutions]
  );


  useEffect(() => {
    
    setActionButtonsItems(
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false} 
      style={{marginVertical: 10, marginHorizontal: 10}}>
          {userData && userData.user && userData.user.statut && ((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT)) && (((!currentUserSolution) || (currentUserSolution && (!currentUserSolution.id))) &&
            data && ((data.nbSolutions < data.maxSolutions) || userData.user.eleve.green_card) && (!(userData.user.eleve.reputation < seuilGiveHimAChance))) &&
              <TouchableOpacity
                style={{padding: 10, borderRadius: 70, margin: 10
                  , flexDirection: "column", alignItems: "center", justifyContent: "center"
                  , borderColor: "black", borderWidth: 1
                  }}
                onPress={() => {
                      posterSolutionHandler();
                }}
              >
                <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 10}}>
                  <Image source={require('../../../../assets/solve.png')} style={{height: 60, width: 60}} />
                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: "black", paddingHorizontal: 5}}>Poster ma solution</Text>
                </View>
              </TouchableOpacity>
            }
        
            <TouchableOpacity
                style={{padding: 10, borderRadius: 70, margin: 10
                  , flexDirection: "column", alignItems: "center", justifyContent: "center"
                  , borderColor: "black", borderWidth: 1
                }}
                onPress={() => handleLaunchDefi()}
              >
                <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 10}}>
                  <Image source={require('../../../../assets/trophee.png')} style={{height: 60, width: 60}} />
                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: "black"}}>Lancer un défi</Text>
                </View>
            </TouchableOpacity>

            {epreuve ?
            <TouchableOpacity
                style={{padding: 10, borderRadius: 70, margin: 10
                  , flexDirection: "column", alignItems: "center", justifyContent: "center"
                  , borderColor: "black", borderWidth: 1
                }}
                onPress={() => setIsDocumentModalVisible(true)}
              >
                <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 10}}>
                  <Image source={require('../../../../assets/jumelle.png')} style={{height: 60, width: 60}} />
                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: "black"}}>Voir le document</Text>
                </View>
            </TouchableOpacity> : 
            (livre && 
              <TouchableOpacity
                style={{padding: 10, borderRadius: 70, margin: 10
                  , flexDirection: "column", alignItems: "center", justifyContent: "center"
                  , borderColor: "black", borderWidth: 1
                }}
                onPress={() => handleRedirectToShop()}
              >
                <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 10}}>
                  <Image source={require('../../../../assets/shopify.png')} style={{height: 60, width: 60}} />
                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: "black"}}>Commander un livre</Text>
                </View>
              </TouchableOpacity>
            )}


            <TouchableOpacity
                style={{padding: 10, borderRadius: 70, margin: 10
                  , flexDirection: "column", alignItems: "center", justifyContent: "center"
                  , borderColor: "black", borderWidth: 1
                }}
                onPress={() => setIsTipsModalVisible(true)}
              >
                <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 10}}>
                  <Image source={require('../../../../assets/chess.png')} style={{height: 60, width: 60}} />
                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: "black"}}>Conseils apprentissage</Text>
                </View>
            </TouchableOpacity>
      </ScrollView>
    );

   }, [userData, data, currentUserSolution, epreuve, livre]);


  const  handleLaunchDefi = () => {
        let message = "🚨🚨🚨 ";
        message = message + "Je lance un défi de 24H sur Ecolux voir";
        if(livre) {
          message = message + " le livre " + livre.nom;
          message = message + " => " + renderHeaderExo(livre.composition, chemin); 
        }else if (epreuve) {
          message = message + " le doc " + printNomTypeEpreuve(epreuve.type_epreuve) + " " + epreuve.numero + " " + printMatieresSelected(epreuve.matieres);
          message = message + " => " + renderHeaderExo(epreuve.composition, chemin);
        }
        message = message + "\n\n";

        //preparing the deep link
        let link = "https://ecolux.app/defi-exo?l=" + (livre ? livre.id : 0) + "&e=" + (epreuve ? epreuve.id : 0)
        + "&p=" + (partie ? partie.id : 0) + "&c=" + chemin; 
        message = message + link;

        ShareApp({message : message});
  };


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



  const  requestReputationAdjustment = (reputationAdjust, motif) => {
      fetch(API_SERVER + '/api/profil/change/',
      {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
              'Authorization': 'Token ' + userData.token
          },
          body: JSON.stringify({
            reputation_adjust: reputationAdjust,
            motif: motif
          })
      })
      .then((response) => {
          if(response.status == 200){
              console.log('Success Reputation Adjustment');
              response.json()
              .then((resp) => {
                  if(!saveUser(resp.user)){
                    ;
                  }else{
                      updateUserData((u) => {return {...u, user: resp.user}});
                  }
              })
              .catch((err) => console.log(err));
          }
          else{
              console.log('Echec Reputation Adjustment');
          }
      })
      .catch((err) => {
          console.log(err);
      });
  }
  



  const deleteSolution = (idSolution) =>  {
    fetch(API_SERVER + "/api/solutions/add/"+ idSolution +"/", {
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



  const submitAlbum = async (albums, i, idSolution) => {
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
      `${API_SERVER}/api/solutions/add/${idSolution}/?numero=${i + 1}`,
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
        await submitAlbum(albums, i + 1, idSolution);
      } else {
        // Success handling (your existing code)
        requestReputationAdjustment(
          reputationSolutionAdd,
          "+1 point pour la solution " + 
          (livre ? (renderHeaderExo(livre.composition, chemin) + " du livre " + livre.nom) : 
          (epreuve ? (renderHeaderExo(epreuve.composition, chemin) + " de l'épreuve " + 
          printNomTypeEpreuve(epreuve.type_epreuve) + " " + 
          printMatieresSelected(epreuve.matieres) + " " + 
          printNiveaux(epreuve.niveaux) + " " + 
          epreuve.annee_scolaire) : ""))
        );
        
        setIsBonusPointVisible(true);

        try {
          let text = chooseRandomlyFromTextList(studentSpeeches["bravo_solution"])?.trim();
          if (text) {
            if (userData?.user?.first_name?.trim()) {
              text = "+" + reputationSolutionAdd + " point,     " + text + " " + userData.user.first_name.trim();
            }
            Speech.speak(text, { language: "fr-FR", rate: 1, pitch: 1, volume: 2 });
          }
        } catch (error) {
          console.log(error);
        }

        Alert.alert('Success', "Bravo, Votre solution a été soumise avec succés!", [
          {
            text: 'Ok',
            onPress: () => {
              setPropositionCounter(propositionCounter + 1);
              setStats((s) => ({ ...s, nbPosts: s.nbPosts + 1 }));
              setIsCameraActive(false);
              setIsloading(true);
              setData(null);
              setSolutions(null);
              setVotes(null);
            }
          }
        ]);
      }
    } else {
      deleteSolution(idSolution);
      setIsloadingCamera(false);
    }
  } catch (error) {
    console.log(error);
    deleteSolution(idSolution);
    setIsloadingCamera(false);
  }
};

  /*const submitAlbum = (albums, i, idSolution) =>  {
    FileSystem.uploadAsync(API_SERVER + "/api/solutions/add/"+ idSolution +"/?numero="+(i+1), albums[i].uri, {
      fieldName: 'photo',
      httpMethod: 'PUT',
      uploadType: FileSystem.FileSystemUploadType.MULTIPART,
      headers: {"Authorization": "Token " + userData.token}
    })
    .then((res) => {
        //console.log(res);
        if(res.status == 201) {
          if(i+1 < albums.length) {
            submitAlbum(albums, i+1, idSolution);
          }else{

            requestReputationAdjustment(reputationSolutionAdd, "+1 point pour la solution " + (livre? (renderHeaderExo(livre.composition, chemin) + " du livre " + livre.nom) : (epreuve ? (renderHeaderExo(epreuve.composition, chemin) + " de l'épreuve " + printNomTypeEpreuve(epreuve.type_epreuve) + " " + printMatieresSelected(epreuve.matieres) + " " + printNiveaux(epreuve.niveaux) + " " + epreuve.annee_scolaire): "")));
            setIsBonusPointVisible(true);


            try {
              let text = chooseRandomlyFromTextList(studentSpeeches["bravo_solution"])?.trim();
              console.log(text);
              if (text) {
                if (userData && userData.user && userData.user.first_name && userData.user.first_name.trim()) {
                    text = "+" + reputationSolutionAdd + " point,     " + text + " " + userData.user.first_name.trim();
                } 
                
                Speech.speak(text
                  , {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
              }  
            } catch (error) {
              console.log(error);
            }
              

            Alert.alert('Success', "Bravo, Votre solution a été soumise avec succés!"
              , [{text: 'Ok', 
                onPress: () => {
                  setPropositionCounter(propositionCounter + 1);
                  setStats((s) => {
                    return {...s, nbPosts: s.nbPosts + 1};
                  });
                  setIsCameraActive(false);

                  setIsloading(true);
                  setData(null);
                  setSolutions(null);
                  setVotes(null);
                }
            }]);
          } 
        }else{
          deleteSolution(idSolution);
          setIsloadingCamera(false);
        }
    })
    .catch((error) => {
      console.log(error);
      deleteSolution(idSolution);
      setIsloadingCamera(false);
    })
  }*/

  const submitSolution = (albums) => {

    fetch(API_SERVER + "/api/solutions/add/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      },
      body: JSON.stringify({
        partieId: partie.id,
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


  const updateOrderingStrategy = (value) => {
    setSelectedOrderingStrategy(value);
    setIsloading(true);
    requestSolutions(value);
  }

  

  const requestSolutions = async (orderingStrategy) => {
    console.log("solutions");
    fetch(API_SERVER + '/api/solutions/?partie=' + partie.id + '&orderingStrategy=' + orderingStrategy + (livre ? '&fromLivre=True' : (epreuve && '&fromEpreuve=True')) + '&pays=' + activePays.id
    , {
      method: 'GET',
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      }
    })
    .then((response) => response.json())
    .then((objectResponse) => {
      
      if(JSON.stringify(objectResponse).includes("Token non valide")){
        console.log("Token invalide");
        navigation.navigate("logout");
      }

      if (objectResponse && objectResponse.results){
          console.log("results");
          console.log(objectResponse.results.solutions);
          console.log("celebrity");
          console.log(objectResponse.results.celebrity);
          setData(objectResponse.results);
          setSolutions(objectResponse.results.solutions);
          setCurrentUserSolution(objectResponse.results.currentUserSolution);
          setNextPage(objectResponse.next);
          setPreviousPage(objectResponse.previous);

          setAudienceChercheurs(getAudienceChercheursSolutions((objectResponse.results.partie && objectResponse.results.partie.extra_data && objectResponse.results.partie.extra_data.visiteurs) || null, activePays) || "La communauté cherche une solution à cet exercice et à d'autres");
          
          if (celebrities) {
            if (celebrities.solution && celebrities.solution.id) {
              console.log("Nooooo Celebrity update !!!!!!!!!!!!!!!!!!!!");
              
              ; //no action
            } else {
              console.log("1 Celebrity update !!!!!!!!!!!!!!!!!!!!");
              setCelebrities((c) => ({...c, solution: objectResponse.results.celebrity}));
            }
          } else {
            console.log("2 Celebrity update !!!!!!!!!!!!!!!!!!!!");
            setCelebrities((c) => ({...c, solution: objectResponse.results.celebrity}));
          }
          
          

          //update user's data
          if(saveUser(objectResponse.results.user)){
            setUserData((u) => {
              return {...u, user: objectResponse.results.user};
            });
          }

          //update app version infos, DO NOT TOUCH !!
          setAppVersion(objectResponse.results.APP_VERSION_IN_STORE);

      }

      setIsloading(false);

      if(objectResponse && objectResponse.results && objectResponse.results.solutions) {
        return objectResponse.results.solutions
      }else{
        return null;
      }
    })
    .then((solutions) => {
      requestCurrentUserVotes(solutions);
    })
    .catch((error) => {
      setIsloading(false); 
      console.log(error);
    });
  }

  const requestPaginatedBooks = async (link) => {
    fetch(link
      , {
        method: 'GET',
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Token " + userData.token
        }
      })
    .then((response) => response.json())
    .then((objectResponse) => {

      if (objectResponse && objectResponse.results){
          console.log("results");
          console.log(objectResponse.results.solutions);
          console.log("celebrity");
          console.log(objectResponse.results.celebrity);
          setData(objectResponse.results);
          setSolutions(objectResponse.results.solutions);
          setCurrentUserSolution(objectResponse.results.currentUserSolution);
          setNextPage(objectResponse.next);
          setPreviousPage(objectResponse.previous);
      }

      setIsloading(false);
      
      if(objectResponse && objectResponse.results && objectResponse.results.solutions) {
        return objectResponse.results.solutions
      }else{
        return null;
      }
      
    })
    .then((solutions) => {
      requestCurrentUserVotes(solutions);
    })
    .catch((error) => {
      setIsloading(false); 
      console.log(error);
    });
  };

  const requestCurrentUserVotes = async (solutions) => {
    if(solutions && solutions.length > 0) {
      let solutionIds = [];
      for(let i=0; i<solutions.length; i++){
        if(!solutions[i].champion){
          solutionIds.push(solutions[i].id);
        }
      }

      fetch(API_SERVER + '/api/votes/?solutionIds=' + JSON.stringify(solutionIds) + '&userId=' + userData.user.id + (livre ? '&fromLivre=True' : (epreuve && '&fromEpreuve=True'))
        , {
          method: 'GET',
          headers: {
            "Content-Type": "application/json",
          },
        })
      .then((response) => response.json())
      .then((objectResponse) => {
        console.log("votes");
        //console.log(objectResponse);
        setVotes(objectResponse);
      })
      .catch((error) => console.log(error))
    }
  };


  const getAudienceChercheursSolutions = (visiteurs, pays) => {
    if (visiteurs && pays && pays.id) {
      let visite = visiteurs.find((v) => v.idPays == pays.id);
      if (visite && visite.nbVisiteurs) {
        if (visite.nbVisiteurs == 1) {
          return "1 personne est venue chercher la solution (" + pays.nom + ")";
        } else if (visite.nbVisiteurs > 1) {
          return `${visite.nbVisiteurs} personnes sont venues chercher la solution (${pays.nom})`;
        }
      }

    }
    
    return null;
  };



  const notifyVisitedExos  = async () => {
    getVisitedExos()
    .then((response) => {
        console.log(response);
        if (response && response.visitedExosStoredSince && response.visitedExos && Array.isArray(response.visitedExos)){
            console.log('Good visits!');
            if (hasExpired(response.visitedExosStoredSince, visitedExosExpirationBail)) {
                console.log('expired!');
                resetVisitedExos({visitedExos: [partie.id]})
                .then((resp) => {
                  if (resp == true) {
                    console.log('Resetted!');
                    postVisitedExos(response.visitedExos);
                  }else {
                    console.log('not resetted!');
                  }
                })
            }else{
                console.log('not expired!');
                if (checkExistence(response.visitedExos, partie.id)){
                    console.log('exists!');
                }else{
                    console.log('not exists!');          
                    response.visitedExos.push(partie.id);
                    SecureStore.setItemAsync('visitedExos', JSON.stringify(response.visitedExos))
                    .then(()=> {
                        console.log('updated!');
                    })    
                    .catch((err) => {
                        console.log('not updated!');
  
                        resetVisitedExos({visitedExos: [partie.id]})
                        .then((resp) => {
                          if (resp == true) {
                            console.log('Resetted!');
                          }else {
                            console.log('not resetted!');
                          }
                        })
                    });
                    
                }
            }
        }else{
          resetVisitedExos({visitedExos: [partie.id]})
          .then((resp) => {
            if (resp == true) {
              console.log('Resetted!');
            }else {
              console.log('not resetted!');
            }
          })
        }
    })
  }
  
  
  const postVisitedExos = async (visitedExos) => {
    fetch(API_SERVER + '/api/exos-visited/?ids='+JSON.stringify(visitedExos), {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Authorization": "Token "+ userData.token
    }
    })
    .then((response) => {
        if (response.status == 201){
            console.log("Posted visit!");
        }
    })
    .catch((error) => {
      console.log(error);
    });
  }



  const ItemProp = ({ item, navigation }) => {
    if (currentUserSolution && (item.id == currentUserSolution.id)) {
      setIsHere(true);
    }
    return (<Pressable
      onPress={() =>
        navigation.navigate("correction", {
          solution: item,
          livre: livre,
          epreuve: epreuve,
          partie: partie,
          chemin: chemin,
          currentUserSolution: currentUserSolution
        })
      }
      style={()  => (currentUserSolution && (currentUserSolution.id == item.id)) ? styles.itemUser : styles.item}
    >
      <View style={{ flexDirection: "row" }}>
          <View style={styles.imagediv}>
            {item && item.utilisateur && item.utilisateur.eleve? 
             ((item.utilisateur.photo == null || item.utilisateur.eleve.mode_discret) ? (
              <Image
                style={styles.image}
                source={require("../../../../assets/default-profile.jpg")}
                resizeMode="cover"
              />
            ) : (
              <Image
                style={styles.image}
                source={{ uri: item.utilisateur.photo }}
                resizeMode="cover"
              />
            )) : 
                <Image
                  style={styles.image}
                  source={require("../../../../assets/default-profile.jpg")}
                  resizeMode="cover"
                />
            }

            {(item && item.utilisateur && (item.utilisateur.id == userData.user.id) && (item.nb_vues > 0)) &&
                <View style={{flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 3}}>
                    <Ionicons name="glasses-outline" color="black" size={25} />
                    <Text style={{fontSize: 15, fontFamily: "OpenSansRegular"}}>
                      {" "}{item.nb_vues} 
                    </Text>
                </View>
            }
          </View>
          <View style={styles.milieudiv}>
            <Text numberOfLines={2} style={{...styles.itemTitle, fontFamily: "OpenSansBold"}}>
              {(item && item.utilisateur && item.utilisateur.first_name && item.utilisateur.last_name && (!item.utilisateur.eleve.mode_discret))? (
                item.utilisateur.first_name + " " + item.utilisateur.last_name
              ) : 'un élève anonyme'
              }
            </Text>
            {(item && item.utilisateur && item.utilisateur.username && (!item.utilisateur.eleve.mode_discret))? (
                <Text style={{...styles.itemUsername, fontFamily: "OpenSansRegular"}}>@{item.utilisateur.username}</Text>
              ) : (item && item.utilisateur && item.utilisateur.eleve.mode_discret?
                    <Text style={{...styles.itemUsername, fontFamily: "OpenSansRegular"}}>@anonymous{item.utilisateur.id}</Text>
                    : ''
                  )
            }
            <Text numberOfLines={1} style={{ fontSize: 15, marginTop: 5, fontFamily: "OpenSansRegular" }}>
              {printNiveau(item && item.utilisateur && item.utilisateur.eleve && item.utilisateur.eleve.niveau)}
            </Text>

            <Text numberOfLines={1} style={{ fontSize: 15, marginTop: 5, fontFamily: "OpenSansRegular" }}>
            {item.created_at ? estimatedDuration(item.created_at) : ''}
            </Text>

          </View>
         
          <View style={styles.endDiv}>
            {item.champion ?
              <Image source={require("../../../../assets/solution-etoile.png")} style={{width:70, height:70}}/>
            :
            <View style={styles.pointdiv}>
                <Text style={{...styles.pointNote, fontFamily: "OpenSansMedium"}}>
                   {item.score}
                </Text>
            </View>
            }
            <Text style={{fontSize: 13}}>
                  {item.champion ? "+1000 votes" : "votes"}
            </Text>
          </View>
      </View>
    </Pressable>
  );
 };

  const ItemUser = ({item}) => {
    return (<Pressable
      onPress={() =>
        navigation.navigate("correction", {
          solution: item,
          livre: livre,
          epreuve: epreuve,
          partie: partie,
          chemin: chemin,
          currentUserSolution: currentUserSolution
        })
      }
      style={[styles.itemUser, !item.active && {backgroundColor: "rgba(255,0,0,0.7)"}]}
      key={item.id}
    >
      <View style={{ flexDirection: "row" }}>
          <View style={styles.imagediv}>
            {item && item.utilisateur && item.utilisateur.eleve ? 
             ((item.utilisateur.photo == null || item.utilisateur.eleve.mode_discret)? (
              <Image
                style={styles.image}
                source={require("../../../../assets/default-profile.jpg")}
                resizeMode="cover"
              />
            ) : (
              <Image
                style={styles.image}
                source={{ uri: item.utilisateur.photo }}
                resizeMode="cover"
              />
            )) : <Image
                  style={styles.image}
                  source={require("../../../../assets/default-profile.jpg")}
                  resizeMode="cover"
                />
          }

            {(item && item.utilisateur && (item.utilisateur.id == userData.user.id) && (item.nb_vues > 0)) &&
                <View style={{flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 3}}>
                    <Ionicons name="glasses-outline" color="black" size={25} />
                    <Text style={{fontSize: 15}}>
                      {" "}{item.nb_vues} 
                    </Text>
                </View>
            }
          </View>
          <View style={styles.milieudiv}>
            <Text numberOfLines={2} style={{...styles.itemTitle, fontFamily: "OpenSansBold"}}>
              {(item && item.utilisateur && item.utilisateur.first_name && item.utilisateur.last_name && item.utilisateur.eleve && (!item.utilisateur.eleve.mode_discret))? (
                item.utilisateur.first_name + " " + item.utilisateur.last_name
              ) : 'un élève anonyme'
              }
            </Text>
            {(item && item.utilisateur && item.utilisateur.username && item.utilisateur.eleve && (!item.utilisateur.eleve.mode_discret))? (
                <Text style={{...styles.itemUsername, fontFamily: "OpenSansRegular"}}>@{item.utilisateur.username}</Text>
              ) : (item && item.utilisateur && item.utilisateur.eleve && item.utilisateur.eleve.mode_discret?
                    <Text style={{...styles.itemUsername, fontFamily: "OpenSansRegular"}}>@anonymous{item.utilisateur.id}</Text>
                    : ''
                  )
            }
              
            <Text numberOfLines={1} style={{ fontSize: 15, marginTop: 5, fontFamily: "OpenSansRegular" }}>
              {printNiveau(item && item.utilisateur && item.utilisateur.eleve && item.utilisateur.eleve.niveau)}
            </Text>

            <Text numberOfLines={1} style={{ fontSize: 15, marginTop: 5, fontFamily: "OpenSansRegular" }}>
            {item.created_at ? estimatedDuration(item.created_at) : ''}
            </Text>
          </View>
         
          <View style={styles.endDiv}>
            {item.champion ?
              <Image source={require("../../../../assets/solution-etoile.png")} style={{width:70, height:70}}/>
            :
            <View style={styles.pointdiv}>
                <Text style={{...styles.pointNote, fontFamily: "OpenSansMedium"}}>
                   {item.score}
                </Text>
            </View>
            }
            <Text style={{fontSize: 13, fontFamily: "OpenSansRegular"}}>
                  {item.champion ? "+1000 votes" : "votes"}
            </Text>
          </View>
      </View>
    </Pressable>
  );
 };

  const renderProp = ({ item }) => {
    return <ItemProp item={item} navigation={navigation} />;
  };

  const posterSolutionHandler = () => {
    if ((livre && isHisClassDocumentation(livre, userData.user)) || (epreuve && isHisClassDocumentation(epreuve, userData.user)) || ((livre || epreuve) && userData.user.eleve.green_card)) {
        if ((propositionCounter < maxPropositionParDay) || userData.user.eleve.green_card) {
          setIsConfirmationModalVisible(true);
          try {
              let text = chooseRandomlyFromTextList(studentSpeeches["poster_solution"])?.trim();
              console.log(text);
              if (text) {
                Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
              }   
          } catch (error) {
              console.log(error);
          }
        }else{
          Alert.alert('Bravo', "Vous avez atteint le max de proposition par jour.", [
            {text: 'Ok', onPress: () => {}},
          ]);
        }
    }else{
      Alert.alert('Infos', "Des " + (livre ? "livres" : "épreuves") +" de votre classe sont disponibles pour poster vos solutions! Allons les chercher!", [
        {text: 'Ok', onPress: () => {}},
      ]);
    }
  }



  return (
    <SafeAreaView style={{ flexDirection: 'column', flex: 1 }}>
      {livre &&
      <HeaderCorr livre={livre} navigation={navigation} 
        handleGoBack={() => {
          if(isDeepLinkActive) {
            updateIsDeepLinkActive(false);
          }else{
            navigation.goBack();
          }
        }}
      />}

      {epreuve &&
      <HeaderEpreuve epreuve={epreuve} navigation={navigation} setIsDocumentModalVisible={setIsDocumentModalVisible} 
        handleGoBack={() => {
          if(isDeepLinkActive) {
            updateIsDeepLinkActive(false);
          }else{
            navigation.goBack();
          }
        }}
      />}
      
      {isLoading ? (
        <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} color={"black"}/>
      ) : (data ? (
        <ScrollView>

        {(solutions && solutions.length>0) ? (
      
          <View>
            {livre &&
            <Text style={{...styles.normalText, textAlign: "center", fontSize: 22, alignSelf: "center", marginVertical: 10, paddingHorizontal: 10, fontFamily: "OpenSansBold", color: "blue"}}>
              {renderHeaderExo(livre.composition, chemin)}
            </Text>}

            {epreuve &&
            <Text style={{...styles.normalText, textAlign: "center", fontSize: 22, alignSelf: "center", marginVertical: 10, paddingHorizontal: 10, fontFamily: "OpenSansBold", color: "blue"}}>
              {renderHeaderExo(epreuve.composition, chemin)}
            </Text>}

            <Picker style={styles.fieldChoice}
            selectedValue={selectedOrderingStrategy}
            onValueChange={(itemValue, itemIndex) => updateOrderingStrategy(itemValue)}>
              <Picker.Item label="par score" value={1} key={1}/>
              <Picker.Item label="par hasard" value={2} key={2}/>
              <Picker.Item label="par récence" value={3} key={3}/>
              <Picker.Item label="par réputation" value={4} key={4}/>
            </Picker>

            <FlatList 
              data={solutions}
              renderItem={renderProp}
              keyExtractor={(item) => item.id}
              extraData={[currentUserSolution, isHere]}
            />

            {(previousPage || nextPage) && (
            <View style={styles.pagination}>
              {previousPage ? (
              <TouchableOpacity onPress={() => {setIsloading(true); requestPaginatedBooks(previousPage);}} style={styles.btnPagination}>
                <Ionicons name='chevron-back-outline' color='gray' size={20}/><Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}> Précedent</Text>
              </TouchableOpacity> ) : <View></View>}
              {nextPage ? (
              <TouchableOpacity onPress={() => {setIsloading(true); requestPaginatedBooks(nextPage);}} style={styles.btnPagination}>
                <Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}>Suivant </Text><Ionicons name='chevron-forward-outline' color='gray' size={20}/>
              </TouchableOpacity> ) : <View></View>}
            </View> )}  

            {actionButtonsItems}

          </View>  
          ) : ((userData && userData.user && userData.user.statut && ((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT)) && ((!currentUserSolution) || (currentUserSolution && (!currentUserSolution.id))) &&
          data && ((data.nbSolutions < data.maxSolutions) || userData.user.eleve.green_card) && (!(userData.user.eleve.reputation < seuilGiveHimAChance))) ?
            <View style={{ flex: 1, backgroundColor: 'white', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: 10, marginTop: 0 }}>
              {/*<Diapo
                celebrity={(celebrities && celebrities.solution && celebrities.solution.id) ? celebrities.solution : null}
                beforeCelebrityShow={[[...getSteps(livre.composition, chemin)], "Proposes une solution à l'exo", 
                
                ]}
                afterCelebrityShow={[{imageSource: require("../../../../assets/solution-etoile.png"), imageStyle:{width: 70, height: 70}
                  , imageResizeMode: "cover", text: "Youp"}]}
              />*/}
              
              {livre &&
              <Text style={{...styles.normalText, textAlign: "center", fontSize: 22, alignSelf: "center", marginVertical: 10, paddingHorizontal: 10, fontFamily: "OpenSansBold", color: "blue"}}>
                {renderHeaderExo(livre.composition, chemin)}
              </Text>}

              {epreuve &&
              <Text style={{...styles.normalText, textAlign: "center", fontSize: 22, alignSelf: "center", marginVertical: 10, paddingHorizontal: 10, fontFamily: "OpenSansBold", color: "blue"}}>
                {renderHeaderExo(epreuve.composition, chemin)}
              </Text>}


              {livre &&
                <Diapo
                  celebrity={(celebrities && celebrities.solution && celebrities.solution.id) ? celebrities.solution : null}
                  beforeCelebrityShow={[{
                        imageSource: globalData?.globalDataObject?.desk_image ? {uri: globalData?.globalDataObject?.desk_image} : (globalImages?.find((im) => im.id == "desk")?.image),
                        text: "En position pour résoudre cet exercice?",
                        imageStyle: {width: 270, height: 270},
                        imageResizeMode: "contain"
                    }, {
                        imageSource: {uri: livre?.couverture},
                        text: "Procures-toi le livre pour lire les énoncés d'exos, résoudre et poster des solutions (Protection droits d'auteurs)",
                        imageStyle: {width: 200, height: 140},
                        imageResizeMode: "contain"
                    } , {
                        imageSource: (globalImages?.find((im) => im.id == "community")?.image),
                        text: audienceChercheurs,
                        imageStyle: {width: 270, height: 270},
                        imageResizeMode: "contain"
                    }, {
                      imageSource: (globalImages?.find((im) => im.id == "papier")?.image) || null,
                      text: "Résous cet exercice ou un autre exo sur lequel tu travailles actuellement",
                      imageStyle: {height: 100, width: 100},
                      imageResizeMode: "contain"
                    } 
                  ]}
                  afterCelebrityShow={[{
                        imageSource: (globalImages?.find((im) => im.id == "pratiquer")?.image) || null,
                        text: "Se challenger est la clé pour devenir plus fort",
                        imageStyle: {width: 128, height: 128},
                        imageResizeMode: "contain"
                    }]}
                />
              }

              {epreuve &&
                <Diapo
                  celebrity={(celebrities && celebrities.solution && celebrities.solution.id) ? celebrities.solution : null}
                  beforeCelebrityShow={[{
                        imageSource: globalData?.globalDataObject?.desk_image ? {uri: globalData?.globalDataObject?.desk_image} : (globalImages?.find((im) => im.id == "desk")?.image),
                        text: "En position pour résoudre cet exercice?",
                        imageStyle: {width: 270, height: 270},
                        imageResizeMode: "contain"
                    }, {
                        imageSource: (globalImages?.find((im) => im.id == "community")?.image),
                        text: audienceChercheurs,
                        imageStyle: {width: 270, height: 270},
                        imageResizeMode: "contain"
                    } , {
                      imageSource: (globalImages?.find((im) => im.id == "papier")?.image) || null,
                      text: "Résous cet exercice ou un autre exo sur lequel tu travailles actuellement",
                      imageStyle: {height: 100, width: 100},
                      imageResizeMode: "contain"
                    }
                  ]}
                  afterCelebrityShow={{
                        imageSource: (globalImages?.find((im) => im.id == "pratiquer")?.image) || null,
                        text: "Se challenger est la clé pour devenir plus fort",
                        imageStyle: {width: 128, height: 128},
                        imageResizeMode: "contain"
                    }}
                />
              }

              {actionButtonsItems}
              
            </View>
          : ((userData && userData.user && userData.user.statut && (userData.user.statut.rang == statusRank.PROFESSEUR) && ((!currentUserSolution) || (currentUserSolution && (!currentUserSolution.id))) &&
          data && (data.nbSolutions < data.maxSolutions)) ?
            <View style={{ flex: 1, backgroundColor: 'white', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: 10, marginTop: 0 }}>
              {/*<Diapo
                celebrity={(celebrities && celebrities.solution && celebrities.solution.id) ? celebrities.solution : null}
                beforeCelebrityShow={[[...getSteps(livre.composition, chemin)], "Proposes une solution à l'exo", 
                
                ]}
                afterCelebrityShow={[{imageSource: require("../../../../assets/solution-etoile.png"), imageStyle:{width: 70, height: 70}
                  , imageResizeMode: "cover", text: "Youp"}]}
              />*/}
              
              {livre &&
              <Text style={{...styles.normalText, textAlign: "center", fontSize: 22, alignSelf: "center", marginVertical: 10, paddingHorizontal: 10, fontFamily: "OpenSansBold", color: "blue"}}>
                {renderHeaderExo(livre.composition, chemin)}
              </Text>}

              {epreuve &&
              <Text style={{...styles.normalText, textAlign: "center", fontSize: 22, alignSelf: "center", marginVertical: 10, paddingHorizontal: 10, fontFamily: "OpenSansBold", color: "blue"}}>
                {renderHeaderExo(epreuve.composition, chemin)}
              </Text>}


              {livre &&
                <Diapo
                  celebrity={(celebrities && celebrities.solution && celebrities.solution.id) ? celebrities.solution : null}
                  beforeCelebrityShow={[audienceChercheurs , "Invitez vos élèves à proposer la solution", "Ils doivent se procurer le livre pour lire l'énoncé (Protection droits d'auteurs)"]}
                  afterCelebrityShow={"Challenger vos élèves, est la clé pour les rendre plus forts"}
                />
              }

              {epreuve &&
                <Diapo
                  celebrity={(celebrities && celebrities.solution && celebrities.solution.id) ? celebrities.solution : null}
                  beforeCelebrityShow={[audienceChercheurs , "Invitez vos élèves à proposer la solution", 
                  
                  ]}
                  afterCelebrityShow={"Challenger vos élèves, est la clé pour les rendre plus forts"}
                />
              }

              {actionButtonsItems}
              
            </View>

            : 
            (livre ?
                <Text style={{...styles.normalText, textAlign: "center", alignSelf: "center", marginTop: 10, paddingHorizontal: 10, fontFamily: "OpenSansBold", color: "blue"}}>
                  {renderHeaderExo(livre.composition, chemin)}
                </Text>
                : (epreuve ?
                    <Text style={{...styles.normalText, textAlign: "center", alignSelf: "center", marginTop: 10, paddingHorizontal: 10, fontFamily: "OpenSansBold", color: "blue"}}>
                      {renderHeaderExo(epreuve.composition, chemin)}
                    </Text> : ''
                  )
              )
            )
        )}

        


        {(!isHere) && currentUserSolution && (currentUserSolution.id) && (
          <View style={{flexDirection: "column", justifyContent: "flex-start", marginTop: 10}}>
            <Text style={{fontSize: 15, marginLeft: 10, marginBottom: 5, fontFamily: "OpenSansRegular"}}>
              Votre solution:
            </Text>
            <ItemUser item = {currentUserSolution}/>
            {!currentUserSolution.active &&
              <Text style={{...styles.smallText, marginHorizontal: 10, marginTop: 5, fontFamily: "OpenSansRegular"}}>
                <Text style={{color: "red", fontFamily: "OpenSansBold",}}>Désactivée: {"\n"}</Text>
                Cette solution n'est plus accessible au public et sera supprimée définitivement.
              </Text>
            }
          </View>
        )}

        {/*livre &&
          <CallAndBuySomething message={"Contactes-nous pour négocier, te faire livrer à la maison et découvrir les connaissances cachées dans ces livres"} isProduct={true} style={{position: "absolute", bottom: 10, right: 10}}/>*/}

        {/*epreuve &&
          <CallAndBuySomething message={"Appelles pour acheter un fascicule d'épreuves"} isProduct={true} style={{position: "absolute", bottom: 5, left: 5}}/>*/}

        {livre && 
          <TouchableOpacity
              onPress={() => handleRedirectToShop()}
              style={{position: "absolute", padding: 2, bottom: 10, right: 10, flexDirection: "row", alignItems: "center"}}
          >
              <Ionicons name="cart-outline" color='black' size={40} />
              <Ionicons name="caret-forward-outline" color='black' size={20} />
              <Ionicons name="bicycle-outline" color='black' size={40} />
          </TouchableOpacity>
        }

        {epreuve &&
            <TouchableOpacity onPress={() => setIsDocumentModalVisible(true)} style={{position: "absolute", padding: 10, backgroundColor: "black", borderRadius: 100, opacity: 0.7, bottom: 10, right: 10}}>
                <Ionicons name="glasses-outline" color="white" size={40} />
            </TouchableOpacity>}

        <View style={{flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-end", position: "absolute", bottom: 10, left: 10}}>
          <TouchableOpacity onPress={() => setIsTipsModalVisible(true)} style={{paddingHorizontal: 5, paddingVertical: 3}}>
              <Ionicons name="alarm-outline" color="black" size={40} />
          </TouchableOpacity>
        </View>

        {isConfirmationModalVisible && 
          
          <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <Modal 
              visible={isConfirmationModalVisible} 
              onRequestClose = {() => setIsConfirmationModalVisible(false)}
              animationType="slide"
              transparent={true}
            >
            <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
              <View style={styles.container}>
                <ScrollView>
                <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                  <Text style={{fontSize: 18, fontFamily: "OpenSansBold"}}>
                    <Ionicons name="sunny" color="orange" size={30} />
                    {" Nouvelle solution"}
                  </Text>
                  <TouchableOpacity onPress={() => setIsConfirmationModalVisible(false)} 
                  style={{
                  justifyContent: "center",
                  alignItems: "center",
                  padding: 10}}>
                  <Ionicons name='close-outline' color='red' size={40} />
                  </TouchableOpacity>
                </View>
                <View>
                  <Text style={{ marginTop: 10, fontSize: 18, fontFamily: "OpenSansRegular"}}>
                    Prenez en photo toutes les parties de votre résolution de <Text style={{...styles.normalText, fontFamily: "OpenSansBold"}}>
                      {livre ? renderHeaderExo(livre.composition, chemin) : (epreuve ? renderHeaderExo(epreuve.composition, chemin) : '')}</Text>, du début à la fin. 
                    Veuillez prendre des photos claires et nettes.
                  </Text>
                </View>
                <View style={{flexDirection: "row", justifyContent: "center"}}>
                  <TouchableOpacity
                      onPress={() => {
                        setIsConfirmationModalVisible(false);
                        setIsCameraActive(true);
                      }}
                      style={styles.btn}
                  >
                    <Ionicons name="camera-outline" color={blue} size={25}/>
                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                      Prendre en photo
                    </Text>
                  </TouchableOpacity>
                </View>
                </ScrollView>
              </View>
            </View>
            </Modal>
          </View>
        }

        <View style={{marginBottom: 100}}></View>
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


    {isPhotoCouvertureModalVisible &&
        <View style={{position: "absolute", flex: 1, elevation: 2000, zIndex: 2000}}>
            <Modal 
                visible={isPhotoCouvertureModalVisible}
                onRequestClose={() => setIsPhotoCouvertureModalVisible(false)}
                transparent={false}
                animationType="fade"
                backdropColor={"black"}
            >
                <View style={{flex:1, backgroundColor: "black"}}>

                    {livre.couverture &&
                      <Image source={{uri: livre.couverture}} style={{flex:1}} resizeMode="contain"/>
                    }

                    <View style={{bottom: 50, flexDirection:"row", justifyContent: "center"}}>
                        <TouchableOpacity onPress={() => setIsPhotoCouvertureModalVisible(false)} style={{paddingVertical: 10}}>
                            <Text style={{...styles.normalText, color: "white", fontFamily: "OpenSansRegular"}}>
                                <Ionicons name="arrow-undo-outline" color="white" size={20}/>
                                {" retour"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    }

    {isDocumentModalVisible && epreuve && epreuve.documents && (epreuve.documents.length > 0) && epreuve.documents[0] && 
              (epreuve.documents[0].pdf ? (


                <RemotePdfShower remoteLink={epreuve.documents[0].pdf} isDocumentModalVisible={isDocumentModalVisible} setIsDocumentModalVisible={setIsDocumentModalVisible}/>                
                
              
              ) : (epreuve.documents[0].image ?
                  <View style={{
                      position: 'absolute', flex: 1, elevation: 1000, zIndex: 1000, backgroundColor: 'black'
                  }}>
                      <Modal
                          visible={isDocumentModalVisible}
                          onRequestClose={() => { 
                              setIsDocumentModalVisible(false); 
                          }}
                          animationType="slide"
                          transparent={false}
                          backdropColor={"black"}
                      >
                        {isDocLoadingVisible &&
                            <View style={{ position: 'absolute', elevation: 2000, zIndex: 2000, alignSelf: "center", flexDirection: "column", alignItems: "center", justifyContent: "center", top: Number(Dimensions.get("window").height / 2) - 50}}>
                              <ActivityIndicator color={"white"} size={50} style={{alignSelf: "center"}}/>
                              <Text style={{fontSize: 20, fontFamily: "OpenSansRegularItalic", textAlign: "center", alignSelf: "center",
                                           paddingHorizontal: 10, paddingVertical: 10, color: "white"}}>
                                 Chargement en cours selon la qualité de votre connexion internet!
                              </Text> 
                            </View>
                        }

                        <ImageViewer 
                            imageUrls={photos} index={0} 
                            onSave={(url) => {
            
                                FileSystem.File.downloadFileAsync(
                                    url, 
                                    FileSystem.Paths.document.uri + printNomTypeEpreuve(epreuve.type_epreuve) + "_" + photos.find((item) => item.url == url).numero + url.substring(url.lastIndexOf('.'))
                                ).then(({uri}) => {
                                    requestPermission()
                                    .then(
                                        MediaLibrary.createAssetAsync(uri)
                                        .then((album) => {
                                            Alert.alert('Téléchargé', "L'image a été téléchargé avec succés !"
                                                              , [{text: 'Ok', onPress: () => {}}]);
                                            })
                                        .catch((error) => console.log(error))
                                    ).catch((error) => console.log(error))
                                            
                                })
                                .catch((error) => console.log(error))
                            }}
                        />
                        <View style={{ bottom: 50, flexDirection: "row", justifyContent: "center" }}>
                            <TouchableOpacity onPress={() => setIsDocumentModalVisible(false)} style={{ paddingVertical: 10 }}>
                                <Text style={{ ...styles.normalText, color: "white", fontFamily: "OpenSansRegular" }}>
                                <Ionicons name="arrow-undo-outline" color="white" size={24} /> retour
                                </Text>
                            </TouchableOpacity>
                        </View>

    
                      </Modal>
                  </View> : '')
    
    )}

    {isCameraActive && (
          <View style={{position: "absolute", flex:1, width: Dimensions.get("window").width, height: Dimensions.get("window").height, borderWidth: 0, elevation: 500, zIndex: 500, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <CameraMultiShots tab={tabShots} setTab={setTabShots} showGallery={showGallery} setShowGallery={setShowGallery} 
            isLoadingCamera={isLoadingCamera} setIsLoadingCamera={setIsloadingCamera} finalAction={submitSolution} 
            titreGallery={"Votre solution pour " + (livre ? renderMiniHeaderExo(livre.composition, chemin) : (epreuve ? renderMiniHeaderExo(epreuve.composition, chemin) : ''))}
            titreLoading={"Votre solution est entrain d'être uploader! Veuillez patienter!"} titreButton={" Partager la solution "}
            consigne={"Voici les photos de toutes les parties de votre résolution de l'exo. Veuillez vérifier que les photos sont claires, nettes, cadrées et dans le bon ordre avant de partager."}
            confirmationQuestion={"Confirmez-vous la soumission de la proposition de solution?"}/>
            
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


    {isBonusPointVisible &&           
              <View style={{position: "absolute", flex:1, elevation: 2000, zIndex: 2000, backgroundColor: "black"}}> 
                <Modal 
                  visible={isBonusPointVisible} 
                  onRequestClose = {() => setIsBonusPointVisible(false)}
                  animationType="slide"
                  transparent={false}
                  backdropColor={"black"}
                >
                    <View style={{flex: 1, backgroundColor: "black"}}>
                      <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                        <View style={{flexDirection: "row", justifyContent: "flex-start", alignItems: "center", marginLeft: 10, marginTop: 10}}>
                          <Ionicons name="rocket" color={blue} size={30} />
                          <Text style={{fontSize: 18, fontFamily: "OpenSansBold", color: blue}}>
                            {" Total score: " + (userData && userData.user && userData.user.eleve && userData.user.eleve.reputation)}
                          </Text>
                        </View>

                        <TouchableOpacity onPress={() => setIsBonusPointVisible(false)} 
                          style={{
                          justifyContent: "center",
                          alignItems: "center",
                          padding: 10}}>
                          <Ionicons name='close-outline' color='red' size={40} />
                        </TouchableOpacity>
                      </View>
                
                      <Image source={require("../../../../assets/1fondu-min.gif")} style={{width: Dimensions.get("window").width, height: Dimensions.get("window").height - 100}} resizeMode="contain" />

                      <View style={{bottom: 50, flexDirection:"row", justifyContent: "center"}}>
                              <TouchableOpacity onPress={() => setIsBonusPointVisible(false)} style={{paddingVertical: 10}}>
                                  <Text style={{...styles.normalText, color: "white", fontFamily: "OpenSansBold"}}>
                                      <Ionicons name="arrow-undo-outline" color="white" size={20}/>
                                      {" retour"}
                                  </Text>
                              </TouchableOpacity>
                      </View>
                    </View>
                </Modal>
              </View>
    }


    {isTipsModalVisible &&           
              <View style={{position: "absolute", flex:1, elevation: 3000, zIndex: 3000, backgroundColor: "white"}}> 
                <Modal 
                  visible={isTipsModalVisible} 
                  onRequestClose = {() => setIsTipsModalVisible(false)}
                  animationType="slide"
                  transparent={false}
                  backdropColor={"white"}
                >
                    <View style={{flex: 1, backgroundColor: "white"}}>
                      <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                        <View style={{flexDirection: "row", justifyContent: "flex-start", alignItems: "center", marginLeft: 10}}>
                          <Ionicons name="alarm-outline" size={30} />
                          <Text style={{fontSize: 18, fontFamily: "OpenSansBold"}}>
                            {" Méthodologie de travail: "}
                          </Text>
                        </View>

                        <TouchableOpacity onPress={() => setIsTipsModalVisible(false)} 
                          style={{
                          justifyContent: "center",
                          alignItems: "center",
                          padding: 10}}>
                          <Ionicons name='close-outline' color='red' size={40} />
                        </TouchableOpacity>
                      </View>
                
                      <TreeContentShow partie={learningTips} chemin={cheminLearningTips} setChemin={setCheminLearningTips} />

                      <View style={{marginTop: 10, flexDirection:"row", justifyContent: "center", alignSelf: "center"}}>
                              <TouchableOpacity onPress={() => setIsTipsModalVisible(false)} style={{paddingVertical: 10}}>
                                  <Text style={{...styles.normalText, color: "black", fontFamily: "OpenSansBold"}}>
                                      <Ionicons name="arrow-undo-outline" color="black" size={20}/>
                                      {" retour"}
                                  </Text>
                              </TouchableOpacity>
                      </View>
                    </View>
                </Modal>
              </View>
    }
    


    </SafeAreaView>
  );
};
//make this component available to the app 
export default ListeSolutions;

const styles = StyleSheet.create({
  item: {
    borderColor: "gray", 
    borderTopWidth : 1, 
    borderBottomWidth : 1, 
    paddingVertical: 10,
  },
  itemUser: {
    borderColor: "gray", 
    borderTopWidth : 1, 
    borderBottomWidth : 1, 
    paddingVertical: 10,
    backgroundColor: "rgba(255,255,0,0.3)",
  },
  pointNote: {
    //fontWeight: "700",
    fontSize: 17,
  },
  pointMesure: {
    //fontWeight: "700",
    fontSize: 15,
    alignSelf: "center"
  },
  pointdiv: {
    borderColor: "black",
    borderRadius: 50,
    backgroundColor: blue,
    height: 70,
    minWidth: 80,
    paddingHorizontal: 5,
    borderWidth: 1,
    marginBottom: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  imagediv: {
    width: 90,
    marginLeft: 5
  },
  endDiv: {
    width: 90, 
    flexDirection: 'column', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginRight: 5
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 80,
  },
  milieudiv: {
    flex: 1,
    justifyContent: "center"
  },
  itemTitle: {
    //fontWeight: "bold",
    fontSize: 17,
  },
  itemUsername: {
    fontSize: 12
  },
  button: {
    backgroundColor: blue,
    alignSelf: "center",
    borderRadius: 10,
    width: 180,
    marginVertical: 15,
    borderWidth: 1,
    borderColor: "black",
    padding: 5,
    height: 70,
    justifyContent: "center",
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
  fieldChoice: {
    backgroundColor: lightBlue,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10,
    marginVertical: 10,
    marginHorizontal: 10,
  },
  pagination: {
    flexDirection: 'row',
    marginTop: 10,
    marginHorizontal: 5,
    justifyContent: 'space-between'
  },
  btnPagination: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderColor: 'gray',
    borderRadius: 10,
    borderWidth: 1,
    color: 'gray',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 15,
  },
  bord: {
    marginHorizontal: 10,
  },
  btn:{
    flexDirection: "row",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
    marginTop: 40,
    marginBottom: 20,
    alignSelf: "center"
  },
   btnText:{
    fontSize: 18,
    color: blue
  },
  lightOn: {
    backgroundColor: blue,
    color: 'black'
  },
  lightOff: {
    backgroundColor: 'black',
    color: blue
  },
  numero: {
    width: 25,
    height: 25,
    borderColor: "black",
    borderWidth: 1.5,
    marginRight: 10,
    marginBottom: 15,
    backgroundColor: blue,
  },
  textNumero:{
   //fontWeight: "700",
   alignSelf: "center",
  },
  smallBoldText: {
    //fontWeight: "700",
    fontSize: 16, 
  },
  smallText: {
    fontSize: 16, 
  },
  normalText: {
    fontSize: 18, 
    color: "black"
  },
  container: {
    flexDirection: 'column',
    backgroundColor: 'white',
    width: '94%',
    borderRadius: 10,
    marginHorizontal: '3%',
    paddingHorizontal: '2%',
    borderWidth: 1
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  consigne: {
    fontSize: 16,
    //fontStyle: "italic",
    textAlign: "center",
    color: 'blue',
  }
  

});
