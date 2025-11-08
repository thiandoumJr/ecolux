//import liraries
import {
  Ionicons
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as FileSystem from "expo-file-system";
import * as MediaLibrary from 'expo-media-library';
import * as Notifications from 'expo-notifications';
import * as SecureStore from 'expo-secure-store';
import { shareAsync } from "expo-sharing";
import * as Speech from 'expo-speech';
import { useContext, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  AppState,
  Dimensions,
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import ImageViewer from "react-native-image-zoom-viewer";
import {
  API_SERVER, blue, cartonBlancheL, cartonBlancheR, cartonRouge, cartonVert, green, moyenneRequiseToVote,
  reputationSolutionDelete, solutionVerte, statusRank, storageExpirationBail, studentSpeeches
} from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";
import HeaderEpreuve from "../../../components/header/HeaderEpreuve";
import Loading from "../../../components/loading/loading";
import RemotePdfShower from "../../../components/pdf/RemotePdfShower";
import CallAndBuySomething from "../../../components/shop/CallAndBuySomething";
import { checkAlertExistence, checkViewExistence, getAlertedPost, getViewedPost, hasExpired, resetStorage, saveUser } from "../../../navigation/UserData";
import { chooseRandomlyFromTextList, getPhotos, printNiveau, printNiveaux, printNomTypeEpreuve, renderHeaderExo } from "../../../navigation/algos";
import { AuthContext } from "../../../navigation/index";


// create a component
const Corrections = ({ route }) => {
  const navigation = useNavigation();
  const { livre, epreuve, partie, chemin, solution, currentUserSolution } = route.params;
  const { userData, setUserData, updateUserData, solutions, setSolutions, votes, setVotes, stats, setStats} = useContext(AuthContext);
  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsloading] = useState(true); 
  const [score, setScore] = useState(solution.score);
  const [currentUserVote, setCurrentUserVote] = useState({carton: null, solution: solution.id});
  const previousUserVote = useRef({carton: null, solution: solution.id});
  const scoreRef = useRef(solution.score);
  const dbDataUpdated = useRef(false);
  const [isVoteAuthorizationModalVisible, setIsVoteAuthorizationModalVisible] = useState(false);
  const [isSignalModalVisible, setIsSignalModalVisible] = useState(false);
  const [isPhotoModalVisible, setIsPhotoModalVisible] = useState(false);
  const [isDeleteSolutionModalVisible, setIsDeleteSolutionModalVisible] = useState(false);
  const [indexPhoto, setIndexPhoto] = useState(0);
  const [isLoading2, setIsLoading2] = useState(false);
  const [toLoad, setToLoad] = useState();

  const [isDocumentModalVisible, setIsDocumentModalVisible] = useState(false);
  const [photosEpreuve, setPhotosEpreuve] = useState([]);

  const [isDocLoadingVisible, setIsDocLoadingVisible] = useState(false);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();


  useEffect(() => {
    //Effet infos chargement image en cours
    if(isDocumentModalVisible || isPhotoModalVisible) {
      setIsDocLoadingVisible(true);

    const timer = setTimeout(() => {
        setIsDocLoadingVisible(false);
      }, 3000); // 3 seconds

      // Cleanup timer if component unmounts
      return () => clearTimeout(timer);
    }else{
      setIsDocLoadingVisible(false);
    }
    
  }, [isDocumentModalVisible, isPhotoModalVisible]);

  useEffect(() => {
    setIsDocLoadingVisible(true);

    const timer = setTimeout(() => {
        setIsDocLoadingVisible(false);
      }, 3000); // 3 seconds

    // Cleanup timer if component unmounts
    return () => clearTimeout(timer);
    
  }, []);
    
  useEffect(() => {
    setPhotosEpreuve(getPhotos(epreuve && epreuve.documents));
  }, []);
  
  

  useEffect(() => {
    if(votes && (votes.length > 0) && currentUserVote && (currentUserVote.carton == null)) {
      let index = -1;
      for(let i=0; i<votes.length; i++) {
        if(votes[i].solution == solution.id){
          index = i;
        }
      }

      if(index != -1){
        setCurrentUserVote(votes[index]);
        previousUserVote.current = votes[index];
      }
    }

    if((photos == null) || (photos.length == 0)){
      requestPhotosSolution();
    }
    
    const beingClose = AppState.addEventListener('change', (nextAppState) => {
      if ((/inactive|background/.test(nextAppState)) && (dbDataUpdated.current == false)) {
        updateVote();
        dbDataUpdated.current = true;
      }
    });

    const didBlur = navigation.addListener('blur', () => {
      if (dbDataUpdated.current == false) {
        updateVote();
        dbDataUpdated.current = true;
      }
    });

    return () => {
      beingClose.remove();
      didBlur;
    }
  }, [navigation, AppState, votes, solutions]);




  useEffect(() => {
  
        try {
          if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
            if(livre) {
                if (solution && solution.id && currentUserSolution && (currentUserSolution.id) && (solution.id == currentUserSolution.id)) {
                      
                    let text = "Voici la solution de ";
                    if (userData && userData.user && (userData.user.first_name || userData.user.last_name)) {
                      if (userData.user.first_name && userData.user.first_name.trim()) {
                        text = text + " " + userData.user.first_name.trim();
                      }

                      if (userData.user.last_name && userData.user.last_name.trim()) {
                        text = text + " " + userData.user.last_name.trim();
                      }
                    }else{
                      text = "Voici ta solution";
                    }

                    Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                      
                }else if (solution && solution.id) {
                    let text = chooseRandomlyFromTextList(studentSpeeches["decouverte_solution_camarade"])?.trim();
                    console.log(text);
                    if (text) {
    
                      if (solution && solution.utilisateur && (solution.utilisateur.first_name || solution.utilisateur.last_name)
                        && solution.utilisateur.eleve && (!solution.utilisateur.eleve.mode_discret)) {
                          if (solution.utilisateur.first_name && solution.utilisateur.first_name.trim()) {
                            text = text + " " + solution.utilisateur.first_name.trim();
                          }
                          if (solution.utilisateur.last_name && solution.utilisateur.last_name.trim()) {
                            text = text + " " + solution.utilisateur.last_name.trim();
                          }
                      }else{
                          text = text + " " + "ton camarade";
                      }

                      text = text + ",   Procures-toi le livre pour lire l'énoncé"
                            
                      Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                    }
                }
            }
          }
        } catch (error) {
          console.log(error);
        }
        
        
     }, [solution, currentUserSolution]);

  const requestPhotosSolution = async () => {
    fetch(API_SERVER + '/api/photosolution/?solutionId=' + solution.id
    , {
      method: 'GET',
      headers: {
        "Content-Type": "application/json",
        //"Authorization": "Token " + userData.token
      }
    })
    .then((response) => response.json())
    .then((objectResponse) => {
      ////console.log(objectResponse);
      setPhotos(objectResponse);
      setIsloading(false);
    })
    .catch((error) => {
      navigation.goBack();
      //navigation.navigate("rechercher");
      /*
      setIsloading(false); 
      Alert.alert('error', error, [{text: 'Ok', onPress: () => {}}]);
      */
    });
  }

  const postVote = (vote) => {
    fetch(API_SERVER + "/api/votes/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      },
      body: JSON.stringify({
          vote: vote,
          partie: partie.id
       }),
    })
    .then((response) => {
        //console.log(response);
        previousUserVote.current = vote;
        setStats((s) => {
          return {...s, nbVotes: s.nbVotes + 1};
        });
    })
    .catch((error) => console.log(error));
  }
 
  const putVote = (vote) => {
    fetch(API_SERVER + "/api/votes/?", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      },
      body: JSON.stringify({
          vote: vote,
          partie: partie.id
       }),
    })
    .then((response) => {
        //console.log(response);
        previousUserVote.current = vote;
    })
    .catch((error) => console.log(error));
  }

  const updateVote = () => {
    setCurrentUserVote((c) => {
      //console.log(previousUserVote.current.carton);
      if (c.carton != previousUserVote.current.carton) {
        if (previousUserVote.current.carton == null) {
          if ((c.carton == cartonVert) || (c.carton == cartonRouge)) {
            postVote(c);
          }
        }else{
            if ((previousUserVote.current.carton == cartonVert) || (previousUserVote.current.carton == cartonRouge)) {
                putVote(c);
            } else if ((previousUserVote.current.carton == cartonBlancheL) || (previousUserVote.current.carton == cartonBlancheR)) {
                if ((c.carton == cartonVert)  || (c.carton ==  cartonRouge)) {
                    postVote(c);
                }
            }
         }
         updateFrontData(c);
       }
       return {...c};
    });
  }
  
  
  const updateFrontData = (c) => {
          if (c.carton != null) {
              let set = []; countPreviousVotes = 0;
              if(votes.length > 0) {
                for (let i=0; i<votes.length; i++) {
                    if (votes[i].solution == c.solution) {
                        countPreviousVotes = countPreviousVotes + 1;
                        //on ne considere qu'un seul vote pour la solution
                        if (countPreviousVotes == 1){
                            set.push(c);
                        }
                    }else {
                        set.push(votes[i]);
                    }
                }
                setVotes([...set]); 
             }else {
                setVotes([c]); 
             }

              let set1 = [];
              for(let i=0; i<solutions.length; i++){
                if(solutions[i].id != solution.id) {
                    set1.push(solutions[i]);
                }else{
                    set1.push({...solutions[i], score: scoreRef.current});
                }
              }
              setSolutions([...set1]);
          }
  }

  const downloadSolution = () => {
     downloadAllImages(photos, 0);
  }

  const downloadAllImages = (photos, i) => {
                  console.log("zzzzzzzzzzzzzoooooooooooooooohhhhh");
                  console.log(FileSystem.Paths.document.uri);
                  let url = photos[i].url;
                  FileSystem.File.downloadFileAsync(url, 
                    FileSystem.Paths.document.uri + (livre ? ('livre' + (livre.nom && livre.nom.trim() && livre.nom.replace(" ", "").substring(0, (livre.nom.length > 10 ? 10 : livre.nom.length)))) : "") 
                    + (epreuve ? ('epreuve' + (epreuve.type_epreuve && epreuve.type_epreuve.nom && epreuve.type_epreuve.nom.trim() && epreuve.type_epreuve.nom.replace(" ", "").substring(0, (epreuve.type_epreuve.nom.length > 10 ? 10 : epreuve.type_epreuve.nom.length)))) : "")
                  + '-partie' + (partie && ((partie.titre && partie.titre.replace(" ", "")) || (partie.nom && partie.nom.replace(" ", "")))) + '-sol' + solution.id  
                  + '-ele' + (solution.utilisateur && solution.utilisateur.first_name && solution.utilisateur.first_name.replace(" ", "").substring(0, (solution.utilisateur.first_name.length > 10 ? 10 : solution.utilisateur.first_name.length))) 
                  + '-votes' + solution.score 
                  + '-' + (i+1) 
                  + url.substring(url.lastIndexOf('.'))
                  )
                  .then(({uri}) => {
                      requestPermission()
                      .then(
                        MediaLibrary.createAssetAsync(uri)
                        .then((album) => {
                          if(i == photos.length -1){
                            Alert.alert('Téléchargée', "La solution a été téléchargée avec succés !"
                          , [{text: 'Ok', onPress: () => {}}]);
                            setIsLoading2(false);
                          }else{
                            downloadAllImages(photos, i+1);
                          }
                          
                        })
                        .catch((error) => {console.log(error); setIsLoading2(false);})
                      )
                      .catch((error) => {console.log(error); setIsLoading2(false);})
            
                  })
                  .catch((error) => {console.log(error); setIsLoading2(false);})
    }

  const downloadFromUrl = async () => {
    var myHeaders = new Headers();
    const filename = "correction.pdf";
    const result = await FileSystem.File.downloadFileAsync(
      API_SERVER + "/api/corrections/" + solution.id + "/pdf",
      FileSystem.Paths.document.uri + filename
    );
    console.log(result);

    save(result.uri, filename, "application/pdf");

    fetch(API_SERVER + "/api/corrections/" + solution.id + "/", {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({
        nb_telechargements: solution.nb_telechargements + 1
      }),
    })
      .then((response) => {
        response.text();
      })
      .then((result) => console.log(result))
      .catch((error) => console.log(error));

    // Ajouter une notification après le téléchargement
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Téléchargement terminé !',
        body: `Le fichier ${filename} a été téléchargé avec succès.`,
      },
      trigger: null,
    });
  };

  const save = async (uri, filename, mimetype) => {
    if (Platform.OS === "android" || Platform.OS === "ios") {
      const permissions = await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
      if (permissions.granted) {
        const base64 = await FileSystem.readAsStringAsync(uri, {
          encoding: FileSystem.EncodingType.Base64,
        });
        await FileSystem.StorageAccessFramework.createFileAsync( 
          permissions.directoryUri,
          filename,
          mimetype
        )
          .then(async (uri) => {
            await FileSystem.writeAsStringAsync(uri, base64, {
              encoding: FileSystem.EncodingType.Base64,
            });
          })
          .catch((e) => console.log(e));
      } else {
        shareAsync(uri);
      }
    } else {
      shareAsync(uri);
    }
  };

  const renderSignalButton = (numero) => {
    if ((numero==1) || multipleDe3(numero)){
        return (
           <TouchableOpacity onPress={() => {setIsSignalModalVisible(true)}} style={{flexDirection: "row", alignItems: "center", alignSelf:"flex-end"}}>
            <Text style={{...styles.signalButton, fontFamily: "OpenSansRegular"}}>
              Signaler
            </Text>
           </TouchableOpacity>
        );
    }else{
        return '';
    }
  }


  const multipleDe3 = (numero) => {
      let reste = (numero%3);
      if(reste == 0){
          return true;
      }else{
        return false; 
      }
  }

  const alertThisPost = async () => {
    getAlertedPost()
    .then((response) => {
      //console.log(response);
        if (response && response.storedSince && response.alerts && Array.isArray(response.alerts)){
            console.log('Good alerts');
            if (hasExpired(response.storedSince, storageExpirationBail)){
                console.log('expired!');
                resetStorage({alerts: [solution.id], views: []})
                .then((response) => {
                  if(response == true){
                    console.log('resetted!');
                    postAlert();
                  }else{
                    console.log('not resetted!');
                    Alert.alert('Oups', 'Votre signalement a échoué.', [{text: 'Ok', onPress: () => {}}]);
                  }
                })
                .finally(()=> {setIsLoading2(false);});
            }else{
                console.log('not expired!');
                if (checkAlertExistence(response.alerts, solution.id)){
                    console.log('exists!');
                    Alert.alert('Déjà signalé', "Vous avez déjà signalé ce post. Il sera supprimé de la plateforme dés qu'il atteint un certain nombre de signalement.", [{text: 'Ok', onPress: () => {}}]);
                    setIsLoading2(false);
                }else{
                    console.log('not exists!');
                    response.alerts.push(solution.id);
                    SecureStore.setItemAsync('alerts', JSON.stringify(response.alerts))
                    .then(()=> {
                        console.log('updated!');
                        postAlert();
                    })    
                    .catch((err) => {
                        console.log('not updated!');
                        Alert.alert("Oups", "Votre signalement a échoué.",
                        [{text: 'Ok', onPress: ()=>{}}]);

                        resetStorage({alerts:[solution.id], views: []})
                        .then((response) => {
                            if(response == true){
                                console.log('resetted!');
                                postAlert();
                            }else{
                              console.log('not resetted!');
                              Alert.alert('Oups', 'Votre signalement a échoué.', 
                              [{text: 'Ok', onPress: () => {}}]);
                            }
                        });
                    })
                    .finally(()=> {setIsLoading2(false);});
                }
            }
        }else{
            resetStorage({alerts:[solution.id], views: []})
            .then((response) => {
                if(response == true){
                    console.log('resetted!');
                    postAlert();
                }else{
                  console.log('not resetted!');
                  Alert.alert('Oups', 'Votre signalement a échoué.', 
                  [{text: 'Ok', onPress: () => {}}]);
                }
            })
            .finally(()=> {setIsLoading2(false);});
        }
    })
}


const postAlert = async () => {
    fetch(API_SERVER + '/api/alertes/?idSolution='+solution.id, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Authorization": "Token "+ userData.token
    },
    body: JSON.stringify({
          partie: partie.id
    }),
    })
    .then((response) => {
        if (response.status == 200){
            Alert.alert('Déjà signalé', "Vous avez déjà signalé ce post! Il sera supprimé de la plateforme dés qu'il atteint un certain nombre de signalements."
            , [{text: 'Ok', onPress: () => {}}]);
        }else if (response.status == 201){
            Alert.alert("Succés", userData.user.first_name + ", votre signalement a été notifié avec succés. Le post sera supprimé dés qu'il atteint un certain nombre de signalements."
            , [{text: 'OK', onPress:()=>{}}]);
        }
    })
    .catch((error) => {
        Alert.alert("Oups", "Votre signalement a échoué.", [{text: "OK", onPress: () => {}}]);
    })
}


const notifyView = async () => {
  getViewedPost()
  .then((response) => {
      //console.log(response);
      if (response && response.storedSince && response.views && Array.isArray(response.views)){
          console.log('Good views');
          if (hasExpired(response.storedSince, storageExpirationBail)){
              console.log('expired!');
              resetStorage({alerts: [], views: [solution.id]})
              .then((response) => {
                if(response == true){
                  console.log('resetted!');
                  postView();
                }else{
                  console.log('not resetted!');
                }
              });
          }else{
              console.log('not expired!');
              if (checkViewExistence(response.views, solution.id)){
                  console.log('exists!');
              }else{
                  console.log('not exists!');          
                  response.views.push(solution.id);
                  SecureStore.setItemAsync('views', JSON.stringify(response.views))
                  .then(()=> {
                      console.log('updated!');
                      postView();
                  })    
                  .catch((err) => {
                      console.log('not updated!');

                      resetStorage({alerts:[], views: [solution.id]})
                      .then((response) => {
                          if(response == true){
                              console.log('resetted!');
                              postView();
                          }else{
                            console.log('not resetted!');
                          }
                      })
                  });
                  
              }
          }
      }else{
          resetStorage({alerts:[], views: [solution.id]})
          .then((response) => {
              if(response == true){
                  console.log('resetted!');
                  postView();
              }else{
                console.log('not resetted!');
              }
          })
      }
  })
}


const postView = async () => {
  fetch(API_SERVER + '/api/vues/?idSolution='+solution.id, {
  method: "POST",
  headers: {
      "Content-Type": "application/json",
      "Authorization": "Token "+ userData.token
  }
  })
  .then((response) => {
      if (response.status == 200){
          console.log("Déjà vu!");
      }else if (response.status == 201){
          console.log("Posted vu!");
          setStats((s) => {
            return {...s, nbVues: s.nbVues + 1};
          });
      }
  })
  .catch((error) => {
    console.log(error);
  });
}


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

const disableSolution = () =>  {
  fetch(API_SERVER + "/api/solutions/add/"+ solution.id +"/", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Token " + userData.token
    },
    body: JSON.stringify({
      disable: true
    }),
  })
  .then((response) => {
    if(response.status == 200){

      requestReputationAdjustment(reputationSolutionDelete, "-1 point pour la suppression de la solution " + (livre? (renderHeaderExo(livre.composition, chemin) + " du livre " + livre.nom) : (epreuve ? (renderHeaderExo(epreuve.composition, chemin) + " de l'épreuve " + printNomTypeEpreuve(epreuve.type_epreuve) + " " + printMatieresSelected(epreuve.matieres) + " " + printNiveaux(epreuve.niveaux) + " " + epreuve.annee_scolaire): "")));
      
      Alert.alert('Success', "Votre solution n'est plus accessible au public!", [{text: 'Ok', onPress: () => {
          if (livre) {
            navigation.navigate('livre_scene', {idLivre: livre.id});
          }else if (epreuve) {
            navigation.navigate('challenge_scene', {challenge: epreuve});
          }
      } 
    }]);
    }else if(response.status == 400){
      Alert.alert('Echec', "Oups, requête non traitée!");
    }
    
  })
  .catch((error) => console.log(error))
  .finally(() => {
    setIsLoading2(false); 
    setToLoad('');
  });
};



const isHisClassBook = () => {
  if(livre && livre.niveaux && (livre.niveaux.length > 0)){
      if(livre.niveaux.find((niveau) => niveau && (niveau.id == userData.user.eleve.niveau.id))){
          return true;
      }
  }
  return false;
}


const isHisEpreuve = () => {
  if(epreuve && epreuve.niveaux && (epreuve.niveaux.length > 0)){
      if(epreuve.niveaux.find((niveau) => niveau && (niveau.id == userData.user.eleve.niveau.id))){
          return true;
      }
  }
  return false;
}


const checkVoteFlag = () => {
  let hasAuthorization = false;
  for (let i=0; i<userData.user.eleve.authorizations.length; i++){
    if(livre) {
      for(let j=0; j<livre.matieres.length; j++){
          if(userData.user.eleve.authorizations[i].id == livre.matieres[j].id){
              hasAuthorization = true;
          }
      }
    } else if(epreuve) {
      for(let j=0; j<epreuve.matieres.length; j++){
          if(userData.user.eleve.authorizations[i].id == epreuve.matieres[j].id){
              hasAuthorization = true;
          }
      }
    }
  }

  if(hasAuthorization){
      if(solution.utilisateur && (solution.utilisateur.id != userData.user.id)){
          if((!currentUserSolution) || (!currentUserSolution.id)) {
              if(userData.user.eleve.reputation >=0){
                  if((livre && isHisClassBook()) || (epreuve && isHisEpreuve())){
                      return true;
                  }else{
                    if(livre) {
                      Alert.alert('Autorisation de vote', 'Vous ne pouvez voter que pour les solutions des livres de votre classe.',
                        [{text: 'Ok', onPress: () => {}}]);
                    } else if(epreuve) {
                      Alert.alert('Autorisation de vote', 'Vous ne pouvez voter que pour les solutions des epreuves de votre classe.',
                        [{text: 'Ok', onPress: () => {}}]);
                    }
                    
                    return false;
                  }
              }else{
                  Alert.alert('Autorisation de vote', 'Pour voter, il faut vous refaire un bon score en postant des solutions bien appréciées.',
                  [{text: 'Ok', onPress: () => {}}]);
                  return false;
              }
          }else{
              Alert.alert('Oups', 'Vous ne pouvez plus voter après avoir posté une solution.',
              [{text: 'Ok', onPress: () => {}}]);
              return false;
          }
      }else{
          Alert.alert('Oups', 'Vous ne pouvez pas voter pour vous-même.',
          [{text: 'Ok', onPress: () => {}}]);
          return false;
      }
  }else{
      setIsVoteAuthorizationModalVisible(true);
      return false;
  }
}

  const Item = ({ item, navigation }) => (
    <View style={{ flexDirection: "column" }}>
      <Text style={{marginLeft: 10, fontSize: 25, fontFamily: "OpenSansBold"}}>{item.numero}.</Text>
      <TouchableOpacity
        onPress={() =>
          {
            setIsPhotoModalVisible(true);
            setIndexPhoto(item.numero -1);
            notifyView();
          }
        }
      >
        <View style={{ marginBottom: 20, marginLeft: 20, marginRight: 20}}>
          {(item.url != null) && (
            <Image
              style={{ height: Dimensions.get('window').width, borderRadius: 10 }}
              source={{ uri: item.url }}
              resizeMode="cover"
            /> 
          )}
        </View>
      </TouchableOpacity>
      {(!solution.champion) && (userData && userData.user && userData.user.statut && ((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT))) && renderSignalButton(item.numero)}
    </View>
  );
  const render = ({ item }) => {
    return <Item item={item} navigation={navigation} />;
  };


  return (
    <View>
      {livre &&
      <HeaderCorr livre={livre} navigation={navigation} />}

      {epreuve &&
      <HeaderEpreuve epreuve={epreuve} navigation={navigation} setIsDocumentModalVisible={setIsDocumentModalVisible}/>}

      {isLoading ? (
        <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} />
      ) : (
        <ScrollView style={{backgroundColor: "white"}}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 10, marginHorizontal: 10}}>
            <View style={{width: 15}}></View>
            <View style={{flexDirection: "column", alignItems: "center"}}>

              {livre &&
                  <Text style={{...styles.normalText, textAlign: "center", fontFamily: "OpenSansBold", fontSize: 22, alignSelf: "center", marginVertical: 10, paddingHorizontal: 10, color: "blue"}}>
                      {renderHeaderExo(livre.composition, chemin)}
                  </Text>}

              {epreuve &&
                  <Text style={{...styles.normalText, textAlign: "center", fontFamily: "OpenSansBold", fontSize: 22, alignSelf: "center", marginVertical: 10, paddingHorizontal: 10, color: "blue"}}>
                      {renderHeaderExo(epreuve.composition, chemin)}
                  </Text>}
           

              {(!solution.champion) ?
                ((userData && userData.user && userData.user.statut && ((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT))) 
                  ?
                <View style={styles.boussole}>
                  <TouchableOpacity  style={[{paddingHorizontal: 5}, currentUserVote && (currentUserVote.carton == cartonVert) && {...styles.active, backgroundColor: 'green'}]} 
                      onPress={() => {
                        if (checkVoteFlag()){
                          if(currentUserVote.carton != cartonVert){
                            if(currentUserVote.carton == null){
                              setScore(score + 1);
                              scoreRef.current = score + 1; 
                            }else{
                                if(currentUserVote.carton == cartonRouge){
                                    setScore(score + 2);
                                    scoreRef.current = score + 2; 
                                }else if ((currentUserVote.carton == cartonBlancheL) || (currentUserVote.carton == cartonBlancheR)) {
                                    setScore(score + 1);
                                    scoreRef.current = score + 1; 
                                }
                            }

                            setCurrentUserVote({...currentUserVote, carton: cartonVert});

                            if(dbDataUpdated.current == true){
                              dbDataUpdated.current = false;
                            }
                          }
                      }
                    }}>
                    <Ionicons name='caret-up-outline' color="black" size={30}/>
                  </TouchableOpacity>
                  <View style={{flexDirection: "row", alignItems: "center"}}>
                    <TouchableOpacity  style={[{paddingHorizontal: 5}, currentUserVote && (currentUserVote.carton == cartonBlancheL) && styles.active]} 
                      onPress={() => {
                        if (checkVoteFlag()){
                        if(currentUserVote.carton != cartonBlancheL){

                          if(currentUserVote.carton != null){
                            if(currentUserVote.carton == cartonVert){
                                setScore(score - 1);
                                scoreRef.current = score - 1; 
                            }else if(currentUserVote.carton == cartonRouge){
                                setScore(score + 1);
                                scoreRef.current = score + 1; 
                            }
                          }

                          setCurrentUserVote({...currentUserVote, carton: cartonBlancheL});

                          if(dbDataUpdated.current == true){
                            dbDataUpdated.current = false;
                          }
                        }
                      }
                    }}>
                      <Ionicons name='remove-outline' color="black" size={30}/>
                    </TouchableOpacity>
                    <Text style={{...styles.score, fontFamily: "OpenSansBold"}}>{score}</Text>
                    <TouchableOpacity  style={[{paddingHorizontal: 5}, currentUserVote && (currentUserVote.carton == cartonBlancheR) && styles.active]} 
                        onPress={() => {
                          if (checkVoteFlag()){
                            if(currentUserVote.carton != cartonBlancheR){
                              if(currentUserVote.carton != null){
                                if(currentUserVote.carton == cartonVert){
                                    setScore(score - 1);
                                    scoreRef.current = score - 1; 
                                }else if(currentUserVote.carton == cartonRouge){
                                    setScore(score + 1);
                                    scoreRef.current = score + 1; 
                                }
                              }
                              setCurrentUserVote({...currentUserVote, carton: cartonBlancheR});

                              if(dbDataUpdated.current == true){
                                dbDataUpdated.current = false;
                              }
                            }
                        }
                        }}>
                      <Ionicons name='remove-outline' color="black" size={30}/>
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity  style={[{paddingHorizontal: 5}, currentUserVote && (currentUserVote.carton == cartonRouge) && {...styles.active, backgroundColor: 'red'} ]} 
                    onPress={() => {
                      if (checkVoteFlag()){
                        if(currentUserVote.carton != cartonRouge){
                          if(currentUserVote.carton == null) {
                              setScore(score - 1);
                              scoreRef.current = score - 1; 
                          }else {
                              if (currentUserVote.carton == cartonVert){
                                  setScore(score - 2);
                                  scoreRef.current = score - 2; 
                              }else if ((currentUserVote.carton == cartonBlancheL) || (currentUserVote.carton == cartonBlancheR)){
                                  setScore(score - 1);
                                  scoreRef.current = score - 1; 
                              }
                          }

                          setCurrentUserVote({...currentUserVote, carton: cartonRouge});

                          if(dbDataUpdated.current == true){
                            dbDataUpdated.current = false;
                          }
                        }
                      }
                    }}>
                    <Ionicons name='caret-down-outline' color="black" size={30}/>  
                  </TouchableOpacity>
                </View>
                  :
                  <View style={{...styles.boussole, justifyContent: "center", alignItems: "center"}}>
                      <Text style={{...styles.score, fontFamily: "OpenSansBold"}}>{score}</Text>
                      <Text style={{fontSize: 13, fontFamily: "OpenSansRegular"}}>
                          {"votes"}
                      </Text>
                  </View>
                )
                  :
                <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", marginTop: 5}}>
                    <Image source={require("../../../../assets/solution-etoile.png")} style={{width:70, height:70}}/>

                    <Text style={{fontSize: 13, fontFamily: "OpenSansRegular"}}>
                          {"+1000 votes"}
                    </Text>
                </View>
                }


                {currentUserVote.carton == cartonVert ?
                    <Text style={{...styles.txtBoussole , color: 'green', fontFamily: "OpenSansRegular"}}>Solution correcte!</Text>
                : ((currentUserVote.carton == cartonRouge) ? 
                    <Text style={{...styles.txtBoussole , color: 'red', fontFamily: "OpenSansRegular"}}>Solution incorrecte!</Text>
                  :(((currentUserVote.carton == cartonBlancheL) || (currentUserVote.carton == cartonBlancheR)) ?
                    <Text style={{...styles.txtBoussole, fontFamily: "OpenSansRegular"}}>Incertain!</Text>
                    : ''
                  )
                )}

            </View>

            <View style={{flexDirection: "column", alignSelf: "flex-start"}}>
              {/*<TouchableOpacity  style={{marginBottom: 20}} onPress={() => {
                setToLoad(<Loading callback={downloadSolution}/>); 
                setIsLoading2(true);
              }}>
                <Ionicons name='cloud-download-outline' color="black" size={30}/>
              </TouchableOpacity>*/}

              {/*<TouchableOpacity  style={{}} onPress={() => {}}>
                <Ionicons name='share-social' color="black" size={30}/>
              </TouchableOpacity>*/}
            </View>
          </View>
          

          <View style={{flexDirection: "row", alignItems: "center", justifyContent: "space-between"}}>
              {(solution.utilisateur && (solution.utilisateur.id == userData.user.id) && (solution.nb_vues > 0)) ?
                <View style={{flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 3, paddingHorizontal: 5, paddingTop: 5, marginLeft: 5}}>
                    <Ionicons name="glasses" color="black" size={30} />
                    <Text style={{fontSize: 20, fontFamily: "OpenSansRegular"}}>
                      {" "}{solution.nb_vues + (solution.nb_vues == 1 ? " vue" : " vues")} 
                    </Text>
                </View>
                : <Text></Text>
              }

                

              {(solution.utilisateur && (solution.utilisateur.id == userData.user.id) && (solution.carton != solutionVerte) && (!solution.champion) && (solution.active)) ?
                <TouchableOpacity onPress={() => setIsDeleteSolutionModalVisible(true)} 
                  style={{
                    paddingHorizontal: 5,
                    paddingTop: 5,
                    marginRight: 5
                  }}>
                  <Ionicons name='trash' color="black" size={30} />
                </TouchableOpacity>
        
                : <Text></Text>
              }
          </View>



          {isDocLoadingVisible &&
            <View style={{ position: 'absolute', elevation: 2000, zIndex: 2000, alignSelf: "center", flexDirection: "column", alignItems: "center", justifyContent: "center", top: Number(Dimensions.get("window").height / 2) - 50}}>
               <ActivityIndicator color={blue} size={50} style={{alignSelf: "center"}}/>
               <Text style={{fontSize: 20, fontFamily: "OpenSansRegularItalic", textAlign: "center", alignSelf: "center",
                 paddingHorizontal: 10, paddingVertical: 10, color: blue}}>
                Chargement en cours selon la qualité de votre connexion internet!
               </Text> 
            </View>
          }

          <FlatList
            data={photos}
            renderItem={render}
            keyExtractor={(item) => item && item.id}
            style={{marginBottom: 10}}
          />

          <Text style={{...styles.normalText, alignSelf: "flex-end", textAlign: "right", marginVertical: 10, marginRight: 10, fontFamily: "OpenSansBold", color: "blue"}}>
              {solution.utilisateur && ((solution.utilisateur.eleve && (!solution.utilisateur.eleve.mode_discret)) ? 
                  ("By " + (solution.utilisateur.first_name + " " + solution.utilisateur.last_name + "\n" + printNiveau(solution.utilisateur.eleve.niveau)))
                    : 
                  ("By un élève anonyme" + "\n" + printNiveau(solution.utilisateur && solution.utilisateur.eleve && solution.utilisateur.eleve.niveau))
              )}
          </Text>

          <Text style={{fontSize: 15, fontFamily: "OpenSansRegularItalic", color: "gray", textAlign: "center", marginBottom: 150}}>Solution à utiliser avec précautions</Text>


          {isLoading2 && toLoad}

          {livre &&
          <CallAndBuySomething message={"Appelles pour acheter à partir de 2000 FCFA et vous faire livrer à la maison ces livres riches de connaissances à découvrir"} isProduct={true} style={{position: "absolute", elevation: 1000, zIndex: 1000, bottom: 5, left: 5}}/>}

          {/*epreuve &&
            <CallAndBuySomething message={"Appelles pour acheter un fascicule d'épreuves"} isProduct={true} style={{position: "absolute", elevation: 1000, zIndex: 1000, bottom: 5, left: 5}}/>*/}

          {epreuve &&
              <TouchableOpacity onPress={() => setIsDocumentModalVisible(true)} style={{position: "absolute", padding: 10, backgroundColor: "black", borderRadius: 100, opacity: 0.7, bottom: 10, right: 5}}>
                  <Ionicons name="glasses-outline" color="white" size={40} />
              </TouchableOpacity>}
          

          {isVoteAuthorizationModalVisible && 
          
          <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <Modal 
              visible={isVoteAuthorizationModalVisible} 
              onRequestClose = {() => setIsVoteAuthorizationModalVisible(false)}
              animationType="slide"
              transparent={true}
            >
            <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
              <View style={styles.container}>
                <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                  <Text style={{fontSize:18, fontFamily: "OpenSansBold",}}>
                    <Ionicons name='flag' color='green' size={30} />
                    {" Autorisation de vote"}
                  </Text>
                  <TouchableOpacity onPress={() => setIsVoteAuthorizationModalVisible(false)} 
                    style={{
                    justifyContent: "center",
                    alignItems: "center",
                    padding: 10}}>
                    <Ionicons name='close-outline' color='red' size={40} />
                  </TouchableOpacity>
                </View>
              
                <Text style={{marginTop:10, fontFamily: "OpenSansBold", fontSize:18}}>
                  Pour voter, il vous faut une autorisation de vote sur la discipline. Vous pouvez 
                  l'obtenir en postant des solutions bien appréciées sur la plateforme. Oubien en envoyant à Ecolux vos notes 
                  d'école avec une note supérieure ou égale à {moyenneRequiseToVote}/20 sur la discipline.
                </Text>
                <View style={{flexDirection: "row", justifyContent: "space-around"}}>
                  <TouchableOpacity
                      onPress={() => {
                        setIsVoteAuthorizationModalVisible(false); 
                        if(livre) {
                          navigation.navigate('dossier1', {livre: livre}); 
                        } else if(epreuve) {
                          navigation.navigate('dossier1', {epreuve: epreuve}); 
                        }
                        
                      }}
                      style={{...styles.btn, backgroundColor: blue}}
                  >
                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                      Mon Bulletin
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setIsVoteAuthorizationModalVisible(false)} style={{...styles.btn, backgroundColor: 'red'}}>
                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                      Annuler
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            </Modal>
          </View>
        }

          
          {isSignalModalVisible && 
          
            <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
              <Modal 
                visible={isSignalModalVisible} 
                onRequestClose = {() => setIsSignalModalVisible(false)}
                animationType="slide"
                transparent={true}
              >
              <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <View style={styles.container}>
                  <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                    <Text style={{fontSize: 18, fontFamily: "OpenSansBold",}}>
                      <Ionicons name='megaphone-outline' color='red' size={30} />
                      {" Signalement"}
                    </Text>
                    <TouchableOpacity onPress={() => setIsSignalModalVisible(false)} 
                    style={{
                    justifyContent: "center",
                    alignItems: "center",
                    padding: 10}}>
                    <Ionicons name='close-outline' color='red' size={40} />
                  </TouchableOpacity>
                  </View>
                
                  {livre &&
                    <Text style={{marginTop:10, fontSize:18, fontFamily: "OpenSansRegular"}}>
                      En signalant ce post, vous affirmez qu'il n'a rien à voir avec l'exercice du livre. {"\n"}
                      Des sanctions peuvent en découler.
                    </Text>}

                  {epreuve &&
                    <Text style={{marginTop:10, fontSize:18, fontFamily: "OpenSansRegular"}}>
                      En signalant ce post, vous affirmez qu'il n'a rien à voir avec l'exercice de l'épreuve. {"\n"}
                      Des sanctions peuvent en découler.
                    </Text>}

                  
                  <View style={{flexDirection: "row", justifyContent: "space-around"}}>
                    <TouchableOpacity
                        onPress={() => {setIsSignalModalVisible(false); setToLoad(<Loading callback={alertThisPost}/>); setIsLoading2(true); }}
                        style={{...styles.btn, backgroundColor: blue}}
                    >
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                        Confirmer
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setIsSignalModalVisible(false)} style={{...styles.btn, backgroundColor: 'red'}}>
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                        Annuler
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
              </Modal>
            </View>
          }

          {isPhotoModalVisible &&           
          <View style={{position: "absolute", flex:1, elevation: 2000, zIndex: 2000, backgroundColor: "black"}}> 
            <Modal 
              visible={isPhotoModalVisible} 
              onRequestClose = {() => setIsPhotoModalVisible(false)}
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

              <ImageViewer imageUrls={photos} index={indexPhoto} 

                onSave = {(url) => {
                  FileSystem.File.downloadFileAsync(url, 
                    FileSystem.Paths.document.uri + (livre && ('livre' + (livre.nom && livre.nom.substring(0, (livre.nom.length > 10 ? 10 : livre.nom.length))))) 
                    + (epreuve && ('epreuve' + (epreuve.type_epreuve && epreuve.type_epreuve.nom && epreuve.type_epreuve.nom.substring(0, (epreuve.type_epreuve.nom.length > 10 ? 10 : epreuve.type_epreuve.nom.length)))))
                    + '-partie' + (partie && (partie.titre || partie.nom)) + '-sol' + solution.id  
                    + '-ele' + (solution.utilisateur && solution.utilisateur.first_name.substring(0, (solution.utilisateur.first_name.length > 10 ? 10 : solution.utilisateur.first_name.length))) 
                    + '-votes' + solution.score 
                    + '-' + photos.find((item) => item.url == url).numero 
                    + url.substring(url.lastIndexOf('.'))
                  )
                  .then(({uri}) => {
                      requestPermission()
                      .then(
                        MediaLibrary.createAssetAsync(uri)
                        .then((album) => {
                          Alert.alert('Téléchargé', "L'image a été téléchargé avec succés !"
                          , [{text: 'Ok', onPress: () => {}}]);
                        })
                        .catch((error) => console.log(error))
                      )
                      .catch((error) => console.log(error))
            
                  })
                  .catch((error) => console.log(error))
                }}
                />

                <View style={{bottom: 50, flexDirection:"row", justifyContent: "center"}}>
                        <TouchableOpacity onPress={() => setIsPhotoModalVisible(false)} style={{paddingVertical: 10}}>
                            <Text style={{...styles.normalText, color: "white", fontFamily: "OpenSansRegular"}}>
                                <Ionicons name="arrow-undo-outline" color="white" size={20}/>
                                {" retour"}
                            </Text>
                        </TouchableOpacity>
                </View>
            </Modal>
          </View>
          }

          {isDeleteSolutionModalVisible && 
          
          <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <Modal 
              visible={isDeleteSolutionModalVisible} 
              onRequestClose = {() => setIsDeleteSolutionModalVisible(false)}
              animationType="slide"
              transparent={true}
            >
            <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
              <View style={styles.container}>
                <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                  <Text style={{fontSize: 18, fontFamily: "OpenSansBold",}}>
                    <Ionicons name='trash-outline' color='red' size={30} />
                    {" Supprimer ma solution"}
                  </Text>
                  <TouchableOpacity onPress={() => setIsDeleteSolutionModalVisible(false)} 
                    style={{
                    justifyContent: "center",
                    alignItems: "center",
                    padding: 10}}>
                    <Ionicons name='close-outline' color='red' size={40} />
                  </TouchableOpacity>
                </View>
              
                <Text style={{marginTop:10, fontSize:18, fontFamily: "OpenSansRegular"}}>
                  Voulez-vous supprimer votre solution?
                </Text>
                <View style={{flexDirection: "row", justifyContent: "space-around"}}>
                  <TouchableOpacity
                      onPress={() => {setIsDeleteSolutionModalVisible(false); setToLoad(<Loading callback={disableSolution}/>); setIsLoading2(true); }}
                      style={{...styles.btn, backgroundColor: green}}
                  >
                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                      Confirmer
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setIsDeleteSolutionModalVisible(false)} style={{...styles.btn, backgroundColor: 'red'}}>
                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                      Annuler
                    </Text>
                  </TouchableOpacity>
                </View>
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
                            imageUrls={photosEpreuve} index={0} 
                            onSave={(url) => {
                                FileSystem.File.downloadFileAsync(
                                    url, 
                                    FileSystem.Paths.document.uri + printNomTypeEpreuve(epreuve.type_epreuve) + "_" + photosEpreuve.find((item) => item.url == url).numero + url.substring(url.lastIndexOf('.'))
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

        </ScrollView>
      )}
    </View>
  );
};
//make this component available to the app
export default Corrections;

const styles = StyleSheet.create({
  boussole: {
    flexDirection: "column", 
    alignSelf: "center", 
    alignItems: "center", 
    borderWidth: 1, 
    borderRadius: 50, 
    backgroundColor: blue,
    marginTop: 5,
    minWidth: 100,
    minHeight: 100,
  },
  txtBoussole: {
    fontSize: 12, 
    alignSelf: "center",
    marginTop: 5,
  },
  score:{
    //fontWeight: "700",
    fontSize: 30, 
    marginHorizontal: 10
  },
  active:{
    borderRadius: 30,
    backgroundColor: 'white',
  }, 
  signalButton: {
    fontSize: 14, 
    alignSelf: 'flex-end', 
    color: 'red', 
    marginRight: 20, 
    textDecorationLine: 'underline'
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
  btn:{
    height: 40,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
    paddingHorizontal: 5
  },
   btnText:{
    fontSize: 18,
    color: 'black'
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagediv: {
    marginLeft: 5,
    flex: 1,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 80,
  },
  milieudiv: {
    flex: 2,
  },
  itemTitle: {
    marginTop: 10,
    fontSize: 17,
    fontWeight: "bold",
  },
  itemUsername: {
    fontSize: 12
  },
  normalText: {
    fontSize: 18,
    color: 'black'
  },
});
