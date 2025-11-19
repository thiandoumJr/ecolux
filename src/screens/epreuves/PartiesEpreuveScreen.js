//import liraries
import { Ionicons } from "@expo/vector-icons";
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { blue } from "../../../assets/constants";
import HeaderEpreuve from "../../components/header/HeaderEpreuve";
import Parties from "../../components/other/Parties";
//import Pdf from 'react-native-pdf';
import * as FileSystem from "expo-file-system";
import * as MediaLibrary from 'expo-media-library';
import ImageViewer from "react-native-image-zoom-viewer";
import RemotePdfShower from "../../components/pdf/RemotePdfShower";
import { AuthContext } from "../../navigation";
import { getPhotos, printNomTypeEpreuve } from "../../navigation/algos";
import { saveChallenges, saveIdChallenge } from "../../navigation/UserData";

  
// create a component
const PartiesEpreuveScreen = ({ route, navigation }) => {
  const {challenges, setChallenges, updateChallenges} = useContext(AuthContext);

  const { challenge } = route.params;
  const [chemin, setChemin] = useState([]);
  const [isDocumentModalVisible, setIsDocumentModalVisible] = useState(false);
  const [photos, setPhotos] = useState([]);

  const [isDocLoadingVisible, setIsDocLoadingVisible] = useState(false);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();
    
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
    setPhotos(getPhotos(challenge && challenge.documents));
   }, []);


 
  


  return (
    <SafeAreaView style={styles.content}>
      <HeaderEpreuve epreuve={challenge} navigation={navigation} setIsDocumentModalVisible={setIsDocumentModalVisible}/>

      {(challenge && challenge.composition) ? (
          <ScrollView>
        
            <View style={{ flexDirection: "column", alignItems: "center", marginVertical: 10, marginHorizontal: 10, marginBottom: 20 }}>
              <Parties
                partie={challenge.composition}
                chemin={chemin}
                setChemin={setChemin}
                finalAction={(item, path) => navigation.navigate("solutions", { epreuve: challenge, livre: null, partie: item, chemin: path})}
              />

              {((!(challenges && challenges.onGoing && challenges.onGoing.id)) || (challenges && challenges.onGoing && challenges.onGoing.id && challenge && challenge.id && (challenge.id != challenges.onGoing.id)))
                && <TouchableOpacity style={styles.btn} 
                   onPress={() => 
                           {
                               if (saveChallenges({onGoing: challenge})) {
                                   console.log("wwwwwwwwwwwwwwwwwwweeeeeeeeeeeeeeeeeeeeeeeeee");
                                   updateChallenges({onGoing: challenge});
                                   navigation.navigate('challenge_welcome');
                               }else{
                                   saveIdChallenge((challenge && challenge.id) || 0);
                                   saveChallenges(null);
                                   console.log("qqqqqqqqqqqqqqqqqqqqqrrrrrrrrrrrrrrrrrrrrrrrrr");
                                   updateChallenges({onGoing: challenge});
                                   navigation.navigate('challenge_welcome');
                               }
                           }
                       }
                   >
                       <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                           Challenger
                       </Text>
                  </TouchableOpacity>
              }
            </View>
            
          </ScrollView>
      ) :
          (
              <Text style= {{...styles.consigne, fontSize: 18, fontFamily: "OpenSansBoldItalic", alignSelf: "center", marginVertical: 10}}>
                Les solutions à cette épreuve ne sont pas accessibles pour le moment.
              </Text>
        ) 
    }

    {isDocumentModalVisible && challenge && challenge.documents && (challenge.documents.length > 0) && challenge.documents[0] && 
              (challenge.documents[0].pdf ? (
    
                <RemotePdfShower remoteLink={challenge.documents[0].pdf} isDocumentModalVisible={isDocumentModalVisible} setIsDocumentModalVisible={setIsDocumentModalVisible}/>
                      
              ) : (challenge.documents[0].image ?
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
                            <Text style={{fontSize: 18, fontFamily: "OpenSansRegularItalic", textAlign: "center", alignSelf: "center",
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
                                    FileSystem.Paths.document.uri + printNomTypeEpreuve(challenge.type_epreuve) + "_" + photos.find((item) => item.url == url).numero + url.substring(url.lastIndexOf('.'))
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
                                <Text style={{ ...styles.normalText, fontFamily: "OpenSansRegular", color: "white" }}>
                                <Ionicons name="arrow-undo-outline" color="white" size={24} /> retour
                                </Text>
                            </TouchableOpacity>
                        </View>
    
                      </Modal>
                  </View> : '')
    
    )}


    {/*<CallAndBuySomething message={"Appelles pour acheter un fascicule d'épreuves"} isProduct={true} style={{position: "absolute", bottom: 5, left: 5}}/>*/}


    <TouchableOpacity onPress={() => 
                           {
                               if (saveChallenges({onGoing: challenge})) {
                                   console.log("wwwwwwwwwwwwwwwwwwweeeeeeeeeeeeeeeeeeeeeeeeee");
                                   updateChallenges({onGoing: challenge});
                                   navigation.navigate('challenge_welcome');
                               }else{
                                   saveIdChallenge((challenge && challenge.id) || 0);
                                   saveChallenges(null);
                                   console.log("qqqqqqqqqqqqqqqqqqqqqrrrrrrrrrrrrrrrrrrrrrrrrr");
                                   updateChallenges({onGoing: challenge});
                                   navigation.navigate('challenge_welcome');
                               }
                           }
                       } style={{position: "absolute", padding: 10, backgroundColor: "black", borderRadius: 100, opacity: 0.7, bottom: 10, left: 5}}>
        <Ionicons name="pin-outline" color="white" size={40} />
    </TouchableOpacity>

    <TouchableOpacity onPress={() => setIsDocumentModalVisible(true)} style={{position: "absolute", padding: 10, backgroundColor: "black", borderRadius: 100, opacity: 0.7, bottom: 10, right: 5}}>
        <Ionicons name="glasses-outline" color="white" size={40} />
    </TouchableOpacity>

    {/*<Pdf 
          source={{ uri: challenge.documents[0].pdf }} 
          onError={(error) => Alert.alert(
                      "Erreur de chargement", 
                      "Le fichier ne s'est pas ouvert avec succès!"
          )}
          style={{ position: 'absolute', flex: 1, width: Dimensions.get("window").width, height: Dimensions.get("window").height }}
      />*/}

    </SafeAreaView>
  );
};
//make this component available to the app
export default PartiesEpreuveScreen;

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  item: {
    flexDirection: "row",
  },
  itemTitle: {
    fontSize: 15,
    marginBottom: 4,
    marginLeft: 20,
  },
  i404: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '50%'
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
  normalText: {
    fontSize: 18,
    color: 'black'
  },
  btn:{
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    backgroundColor: 'black',
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
   btnText:{
    fontSize: 18,
    color: blue
  },
  consigne: {
    fontSize: 16,
    //fontStyle: "italic",
    textAlign: "center",
    color: 'blue',
  }
});
