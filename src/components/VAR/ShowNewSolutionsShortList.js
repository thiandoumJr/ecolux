import { Ionicons } from "@expo/vector-icons";
import { useContext, useEffect, useState } from "react";
import { ActivityIndicator, Dimensions, FlatList, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ImageViewer from "react-native-image-zoom-viewer";
import WebView from "react-native-webview";
import { API_SERVER, blue, gray } from "../../../assets/constants";
import { AuthContext } from "../../navigation";
import { estimatedDuration, fullNameUser, getPhotos, printNiveau, printNomTypeEpreuve, renderCheminPartie } from "../../navigation/algos";


const ShowNewSolutionsShortList = ({livres = false, epreuves = false})  => {

    const {userData, setUserData} = useContext(AuthContext);

    const [solutions, setSolutions] = useState(null);
    const [item, setItem] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const [isPhotoCouvertureModalVisible, setIsPhotoCouvertureModalVisible] = useState(false);
        
    const [isPhotoModalVisible, setIsPhotoModalVisible] = useState(false);
        
    const [isDocumentModalVisible, setIsDocumentModalVisible] = useState(false);
    const [photosEpreuve, setPhotosEpreuve] = useState([]);


    useEffect (() => {
      console.log("((((((((((((((((((((((((");
      console.log(livres);
      console.log(epreuves);

      if (livres) {
        requestNewSolutionsShortList(API_SERVER + "/api/solutions/VAR/AutomatedShortList/?fromLivres=True");
      } else if(epreuves) {
        requestNewSolutionsShortList(API_SERVER + "/api/solutions/VAR/AutomatedShortList/?fromEpreuves=True");
      }
    }, []);


    const requestNewSolutionsShortList = (link) => {
      console.log(link);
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
          console.log(objectResponse);
          if (objectResponse && objectResponse.solutions && (objectResponse.solutions.length > 0)) {
              setSolutions(objectResponse.solutions.reverse());
              setIsLoading(false);
          }
          setIsLoading(false);
      })
      .catch((error) => {
          setIsLoading(false); 
          console.log(error);
      });
    }


    const renderShortList = ({item}) => {
      return (
        <View style={{...styles.container, backgroundColor: gray}}>
            <View style={styles.headerContainer}>
                <View style={styles.utilisateur} onPress={() => {}}>
                    {(item.utilisateur.photo == null || item.utilisateur.eleve.mode_discret)? (
                        <Image 
                          style={styles.imageUser}
                          source={require("../../../assets/default-profile.jpg")}
                          resizeMode="cover"
                        />
                      ) : (
                        <Image
                          style={styles.imageUser}
                          source={{ uri: item.utilisateur.photo }}
                          resizeMode="cover"
                        />
                    )}
                    <Text style={{...styles.prettySmallText, fontFamily: "OpenSansRegular"}} numberOfLines={2}>{fullNameUser(item.utilisateur)}</Text>
                    <Text style={{...styles.prettySmallText, fontFamily: "OpenSansRegular"}} numberOfLines={2}>{printNiveau(item.utilisateur && item.utilisateur.eleve && item.utilisateur.eleve.niveau)}</Text>
                </View> 

                {item && item.partie && item.partie.livre &&
                    <TouchableOpacity style={styles.livre} onPress={() => {setIsPhotoCouvertureModalVisible(true); setItem(item);}}>
                        <Image
                            style={styles.imageLivre}
                            source={{ uri: item && item.partie && item.partie.livre && item.partie.livre.couverture }}
                            resizeMode="cover"
                        />
                        <Text style={{...styles.prettySmallText, fontFamily: "OpenSansRegular"}} numberOfLines={2}>{item.partie.livre.nom}</Text>
                    </TouchableOpacity>
                }
                        
                {item && item.partie && item.partie.epreuve && item.partie.epreuve.documents && (item.partie.epreuve.documents.length > 0) && item.partie.epreuve.documents[0] && 
                    <View style={styles.livre}>
                        {((!item.partie.epreuve.documents[0].pdf) && (!item.partie.epreuve.documents[0].image)) ? 
                            <Image
                                style={styles.imageLivre}
                                source={require("../../../assets/file.png")}
                                resizeMode="contain"
                            />
                        : ((item.partie.epreuve.documents[0].pdf) ?
                            <TouchableOpacity onPress={() => {setIsDocumentModalVisible(true); setItem(item);}}>
                                <Image
                                  style={styles.imageLivre}
                                  source={require("../../../assets/pdf.png")}
                                  resizeMode="contain"
                                />
                            </TouchableOpacity>
                              : 
                            <TouchableOpacity onPress={() => {setIsDocumentModalVisible(true); setItem(item);}}>
                                <Image style={styles.imageLivre} source={{uri: item.partie.epreuve.documents[0].image}} resizeMode="cover" />
                            </TouchableOpacity>
                        )}
                        <Text style={{...styles.prettySmallText, fontFamily: "OpenSansRegular"}} numberOfLines={2}>{printNomTypeEpreuve(item.partie.epreuve.type_epreuve)}</Text>
                    </View>
                }                                
        </View>
        <Text style={{...styles.normalText, fontFamily: "OpenSansRegularItalic", paddingHorizontal: 10}}> a proposé une nouvelle solution </Text>
        <Text style={{...styles.normalText, fontFamily: "OpenSansBold", textAlign: "center", color: "blue", paddingHorizontal: 10}}>{renderCheminPartie(item.partie)}</Text>
        <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}> {item && item.created_at && estimatedDuration(item.created_at)}</Text>

      </View>
    );
    }
      


    return (
      <View> 
        {isLoading  ?
          <ActivityIndicator style={{ marginVertical: 10, alignSelf: "center" }} />
        : (solutions && (solutions.length > 0) && 
            <View style={{flexDirection: "column", width: "100%", alignItems: "center"}}>
              <View style={{flexDirection: "row", width: "100%", justifyContent: "flex-start", alignItems: "center", marginVertical: 20, paddingHorizontal: 10}}>
                  <Ionicons name="star" color="blue" size={25} />
                  <Text style={{...styles.consigne, fontSize: 18, fontFamily: "OpenSansBoldItalic", alignSelf: "flex-start", paddingHorizontal: 10}}>
                    Cracks en activité :
                  </Text>
              </View>

              <FlatList data={solutions} renderItem={renderShortList} keyExtractor={(item) => item.id}/>

              {isPhotoCouvertureModalVisible && item && item.partie && item.partie.livre && item.partie.livre.couverture &&
                <View style={{position: "absolute", flex: 1, elevation: 1000, zIndex: 1000}}>
                    <Modal 
                        visible={isPhotoCouvertureModalVisible}
                        onRequestClose={() => setIsPhotoCouvertureModalVisible(false)}
                        transparent={false}
                        animationType="fade"
                    >
                        <View style={{flex:1, backgroundColor: "black"}}>

                            {item && item.partie && item.partie.livre && item.partie.livre.couverture &&
                            <Image source={{uri: item.partie.livre.couverture}} style={{flex:1}} resizeMode="contain"/>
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

            {isDocumentModalVisible && item && item.partie && item.partie.epreuve && item.partie.epreuve.documents && (item.partie.epreuve.documents.length > 0) && item.partie.epreuve.documents[0] && 
                          (item.partie.epreuve.documents[0].pdf ? (
                
                            <WebView
                              style={{ position: 'absolute', flex: 1, width: Dimensions.get("window").width, height: Dimensions.get("window").height }}
                              source={{
                                uri: item.partie.epreuve.documents[0].pdf,
                              }}
                            />
                                  
                          ) : (item.partie.epreuve.documents[0].image ?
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
                                        imageUrls={getPhotos(item.partie.epreuve && item.partie.epreuve.documents)} index={0} 
                                        onSave={() => {}}
                                    />
                                    <View style={{ bottom: 50, flexDirection: "row", justifyContent: "center" }}>
                                        <TouchableOpacity onPress={() => setIsDocumentModalVisible(false)} style={{ paddingVertical: 10 }}>
                                            <Text style={{ ...styles.normalText, color: "white", fontFamily: "OpenSansRegular"}}>
                                            <Ionicons name="arrow-undo-outline" color="white" size={24} /> retour
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                
                                  </Modal>
                              </View> : '')
                
            )}

            {isPhotoModalVisible &&           
              <View style={{position: "absolute", flex:1, elevation: 2000, zIndex: 2000, backgroundColor: "black"}}> 
                <Modal 
                  visible={isPhotoModalVisible} 
                  onRequestClose = {() => setIsPhotoModalVisible(false)}
                  animationType="slide"
                  transparent={false}
                >
                  <ImageViewer imageUrls={item.photos} />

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
            </View>
          )
        }

      </View>
    );      


}


export default ShowNewSolutionsShortList;

const styles = StyleSheet.create({
    container: {
        width: "100%",
        backgroundColor: "white",
        flexDirection: "column",
        alignItems: "center",
        borderTop: 1,
        borderWidth: 1,
        borderColor: blue,
    },
    headerContainer: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems : "flex-start",
        paddingTop: 10,
        paddingHorizontal: 10,
    },
    livre: {
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        maxWidth: 150,
    },
    utilisateur: {
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        maxWidth: 150,
    },
    imageLivre: {
        width: 70,
        height: 90,
        borderRadius: 10,
    },
    imageUser: {
        width: 70,
        height: 70,
        borderRadius: 80,
    },
    prettySmallText: {
        fontSize: 15,
    },
    normalText: {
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
     
    