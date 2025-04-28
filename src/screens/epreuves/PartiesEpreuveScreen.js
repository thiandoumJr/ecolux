//import liraries
import { Ionicons } from "@expo/vector-icons";
import React, { useState, useEffect, useContext } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Alert, Modal, Dimensions 
} from "react-native";
import { API_SERVER, blue, gray } from "../../../assets/constants";
import Parties from "../../components/other/Parties";
import HeaderEpreuve from "../../components/header/HeaderEpreuve";
import CallAndBuySomething from "../../components/shop/CallAndBuySomething"
//import Pdf from 'react-native-pdf';
import ImageViewer from "react-native-image-zoom-viewer";
import * as FileSystem from "expo-file-system";
import * as MediaLibrary from 'expo-media-library';
import WebView  from "react-native-webview";
import { getPhotos, printNomTypeEpreuve } from "../../navigation/algos";


// create a component
const PartiesEpreuveScreen = ({ route, navigation }) => {
  const { challenge } = route.params;
  const [chemin, setChemin] = useState([]);
  const [isDocumentModalVisible, setIsDocumentModalVisible] = useState(false);
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    setPhotos(getPhotos(challenge && challenge.documents));
   }, []);


 
  


  return (
    <SafeAreaView style={styles.content}>
      <HeaderEpreuve epreuve={challenge} navigation={navigation} setIsDocumentModalVisible={setIsDocumentModalVisible}/>

      {(challenge && challenge.composition) ? (
          <ScrollView>
        
            <View style={{ marginVertical: 10, marginHorizontal: 10 }}>
              <Parties
                partie={challenge.composition}
                chemin={chemin}
                setChemin={setChemin}
                finalAction={(item, path) => navigation.navigate("solutions", { epreuve: challenge, livre: null, partie: item, chemin: path})}
              />
            </View>
            
          </ScrollView>
      ) :
          (
              <Text style= {{...styles.consigne, fontSize: 20, fontWeight : "bold", alignSelf: "center", marginVertical: 10}}>
                Les solutions à cette épreuve ne sont pas accessibles pour le moment.
              </Text>
        ) 
    }

    {isDocumentModalVisible && challenge && challenge.documents && (challenge.documents.length > 0) && challenge.documents[0] && 
              (challenge.documents[0].pdf ? (
    
                <WebView
                  style={{ position: 'absolute', flex: 1, width: Dimensions.get("window").width, height: Dimensions.get("window").height }}
                  source={{
                    uri: challenge.documents[0].pdf,
                  }}
                />
                      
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
                      >
                        <ImageViewer 
                            imageUrls={photos} index={0} 
                            onSave={(url) => {
                                FileSystem.downloadAsync(
                                    url, 
                                    FileSystem.documentDirectory + printNomTypeEpreuve(challenge.type_epreuve) + "_" + photos.find((item) => item.url == url).numero + url.substring(url.lastIndexOf('.'))
                                ).then(({uri}) => {
                                    MediaLibrary.requestPermissionsAsync(false)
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
                                <Text style={{ ...styles.normalText, color: "white" }}>
                                <Ionicons name="arrow-undo-outline" color="white" size={24} /> retour
                                </Text>
                            </TouchableOpacity>
                        </View>
    
                      </Modal>
                  </View> : '')
    
    )}


    {/*<CallAndBuySomething message={"Appelles pour acheter un fascicule d'épreuves"} isProduct={true} style={{position: "absolute", bottom: 5, left: 5}}/>*/}

    <TouchableOpacity onPress={() => setIsDocumentModalVisible(true)} style={{position: "absolute", padding: 2, bottom: 5, right: 5}}>
        <Ionicons name="glasses-outline" color='black' size={40} />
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
    fontStyle: "italic",
    textAlign: "center",
    color: 'blue',
  }
});
