import { Ionicons } from "@expo/vector-icons";
import * as FileSystem from "expo-file-system";
import * as MediaLibrary from 'expo-media-library';
import { useEffect, useState } from "react";
import { Dimensions, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ImageViewer from "react-native-image-zoom-viewer";
import { blue } from "../../../assets/constants";
import { estimatedDuration, fullNameUser, getPhotos, printNiveau, printNomTypeEpreuve, renderCheminPartie } from "../../navigation/algos";
import RemotePdfShower from "../pdf/RemotePdfShower";


const VARSolutionItem = ({navigation, solution}) => {
    const [isPhotoCouvertureModalVisible, setIsPhotoCouvertureModalVisible] = useState(false);
    
    const [isPhotoModalVisible, setIsPhotoModalVisible] = useState(false);
    
    const [isDocumentModalVisible, setIsDocumentModalVisible] = useState(false);
    const [photosEpreuve, setPhotosEpreuve] = useState([]);

    const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();

    let livre = null, epreuve = null;
    let partie = solution && solution.partie;
    if (partie && partie.livre) {
        livre = partie.livre;
    } else if (partie && partie.epreuve) {
       epreuve = partie.epreuve;
    }
       


    useEffect(() => {
        setPhotosEpreuve(getPhotos(epreuve && epreuve.documents));
    }, []);


    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                {livre &&
                    <TouchableOpacity style={styles.livre} onPress={() => setIsPhotoCouvertureModalVisible(true)}>
                        <Image
                            style={styles.imageLivre}
                            source={{ uri: livre.couverture }}
                            resizeMode="cover"
                        />
                        <Text style={{...styles.prettySmallText, fontFamily: "OpenSansRegular"}} numberOfLines={2}>{livre.nom}</Text>
                    </TouchableOpacity>
                }
                
                {epreuve && epreuve.documents && (epreuve.documents.length > 0) && epreuve.documents[0] && 
                        <View style={styles.livre}>
                            {((!epreuve.documents[0].pdf) && (!epreuve.documents[0].image)) ? 
                              <Image
                                style={styles.imageLivre}
                                source={require("../../../assets/file.png")}
                                resizeMode="contain"
                              />
                             : ((epreuve.documents[0].pdf) ?
                                <TouchableOpacity
                                  onPress={() => setIsDocumentModalVisible(true)}
                                >
                                  <Image
                                    style={styles.imageLivre}
                                    source={require("../../../assets/pdf.png")}
                                    resizeMode="contain"
                                  />
                                </TouchableOpacity>
                                  : 
                                <TouchableOpacity onPress={() => setIsDocumentModalVisible(true)}>
                                    <Image style={styles.imageLivre} source={{uri: epreuve.documents[0].image}} resizeMode="cover" />
                                </TouchableOpacity>
                             )
                            }
                           <Text style={{...styles.prettySmallText, fontFamily: "OpenSansRegular"}} numberOfLines={2}>{printNomTypeEpreuve(epreuve.type_epreuve)}</Text>
                        </View>
                }

                <View style={styles.utilisateur} onPress={() => {}}>
                    {(solution.utilisateur.photo == null || solution.utilisateur.eleve.mode_discret)? (
                    <Image
                        style={styles.imageUser}
                        source={require("../../../assets/default-profile.jpg")}
                        resizeMode="cover"
                    />
                    ) : (
                    <Image
                        style={styles.imageUser}
                        source={{ uri: solution.utilisateur.photo }}
                        resizeMode="cover"
                    />
                    )}
                    <Text style={{...styles.prettySmallText, fontFamily: "OpenSansRegular"}} numberOfLines={2}>{fullNameUser(solution.utilisateur)}</Text>
                    <Text style={{...styles.prettySmallText, fontFamily: "OpenSansRegular"}} numberOfLines={2}>{printNiveau(solution.utilisateur && solution.utilisateur.eleve && solution.utilisateur.eleve.niveau)}</Text>
                </View>  
            </View>    
            
            {livre ?
                <Text style={{...styles.normalText, alignSelf: "center", marginVertical: 10, fontFamily: "OpenSansBold", textAlign: "center", color: "blue", paddingHorizontal: 10}}>
                    {solution.partie && renderCheminPartie(solution.partie)}
                </Text>
                : (epreuve ?
                    <Text style={{...styles.normalText, alignSelf: "center", marginVertical: 10, fontFamily: "OpenSansBold", textAlign: "center", color: "blue", paddingHorizontal: 10}}>
                        {solution.partie && renderCheminPartie(solution.partie)}
                    </Text> : ''
                  )
             }

            <View style={{flex:1}}>
                <ImageViewer imageUrls={solution.photos} style={{width: Dimensions.get("window").width -5, height: Dimensions.get("window").width -5}} onClick={() => setIsPhotoModalVisible(true)}
                enableImageZoom={false} saveToLocalByLongPress={false} backgroundColor="white"/>
            </View>
            <Text style={{...styles.prettySmallText, fontFamily: "OpenSansRegular", marginBottom: 10, marginTop: 5}}>{estimatedDuration(solution.created_at)}</Text>

            {isPhotoCouvertureModalVisible &&
            <View style={{position: "absolute", flex: 1, elevation: 1000, zIndex: 1000}}>
                <Modal 
                    visible={isPhotoCouvertureModalVisible}
                    onRequestClose={() => setIsPhotoCouvertureModalVisible(false)}
                    transparent={false}
                    animationType="fade"
                    backdropColor={"black"}
                >
                    <View style={{flex:1, backgroundColor: "black"}}>

                        {livre && livre.couverture &&
                        <Image source={{uri: livre.couverture}} style={{flex:1}} resizeMode="contain"/>
                        }

                        <View style={{bottom: 50, flexDirection:"row", justifyContent: "center"}}>
                            <TouchableOpacity onPress={() => setIsPhotoCouvertureModalVisible(false)} style={{paddingVertical: 10}}>
                                <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", color: "white"}}>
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
                                        <Text style={{ ...styles.normalText, fontFamily: "OpenSansRegular", color: "white" }}>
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
              backdropColor={"black"}
            >
              <ImageViewer imageUrls={solution.photos} />

                <View style={{bottom: 50, flexDirection:"row", justifyContent: "center"}}>
                        <TouchableOpacity onPress={() => setIsPhotoModalVisible(false)} style={{paddingVertical: 10}}>
                            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", color: "white"}}>
                                <Ionicons name="arrow-undo-outline" color="white" size={20}/>
                                {" retour"}
                            </Text>
                        </TouchableOpacity>
                </View>
            </Modal>
          </View>
        }
        </View>
    );
}


export default VARSolutionItem;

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
    }
    ,
    solution: {
        width: "100%",
    }
});