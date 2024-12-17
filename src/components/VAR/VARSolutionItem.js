import {React, useState} from "react";
import { TouchableOpacity, Text, Pressable, Image, View, StyleSheet, Dimensions, Modal } from "react-native";
import { printNiveau, fullNameUser } from "../../navigation/algos";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { blue, gray } from "../../../assets/constants";
import { estimatedDuration } from "../../navigation/algos";
import ImageViewer from "react-native-image-zoom-viewer";



const VARSolutionItem = ({navigation, solution}) => {
    const livre = solution.exo.chapitre.livre;
    const [isPhotoCouvertureModalVisible, setIsPhotoCouvertureModalVisible] = useState(false);
    const [isPhotoModalVisible, setIsPhotoModalVisible] = useState(false);


    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <TouchableOpacity style={styles.livre} onPress={() => setIsPhotoCouvertureModalVisible(true)}>
                    <Image
                        style={styles.imageLivre}
                        source={{ uri: livre.couverture }}
                        resizeMode="cover"
                    />
                    <Text style={styles.prettySmallText} numberOfLines={2}>{livre.nom}</Text>
                </TouchableOpacity>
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
                    <Text style={styles.prettySmallText} numberOfLines={2}>{fullNameUser(solution.utilisateur)}</Text>
                    <Text style={styles.prettySmallText} numberOfLines={2}>{printNiveau(solution.utilisateur && solution.utilisateur.eleve && solution.utilisateur.eleve.niveau)}</Text>
                </View>  
            </View>    
            <View style={{flexDirection: "row"}}>
                <Text style={{ fontSize: 15 }}>Chapitre {solution.exo.chapitre.numero}</Text>
                <Entypo name="dot-single" size={25} color="black" />
                <Text style={{ fontSize: 15 }}>Exo {solution.exo.numero}</Text>
            </View>
            <View style={{flex:1}}>
                <ImageViewer imageUrls={solution.photos} style={{width: Dimensions.get("window").width -5, height: Dimensions.get("window").width -5}} onClick={() => setIsPhotoModalVisible(true)}
                enableImageZoom={false} saveToLocalByLongPress={false} backgroundColor="white"/>
            </View>
            <Text style={{...styles.prettySmallText, marginBottom: 10, marginTop: 5}}>{estimatedDuration(solution.created_at)}</Text>

            {isPhotoCouvertureModalVisible &&
            <View style={{position: "absolute", flex: 1, elevation: 1000, zIndex: 1000}}>
                <Modal 
                    visible={isPhotoCouvertureModalVisible}
                    onRequestClose={() => setIsPhotoCouvertureModalVisible(false)}
                    transparent={false}
                    animationType="fade"
                >
                    <View style={{flex:1, backgroundColor: "black"}}>

                        {livre.couverture &&
                        <Image source={{uri: livre.couverture}} style={{flex:1}} resizeMode="contain"/>
                        }

                        <View style={{bottom: 50, flexDirection:"row", justifyContent: "center"}}>
                            <TouchableOpacity onPress={() => setIsPhotoCouvertureModalVisible(false)} style={{paddingVertical: 10}}>
                                <Text style={{...styles.normalText, color: "white"}}>
                                    <Ionicons name="arrow-undo-outline" color="white" size={20}/>
                                    {" retour"}
                                </Text>
                            </TouchableOpacity>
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
            >
              <ImageViewer imageUrls={solution.photos} />

                <View style={{bottom: 50, flexDirection:"row", justifyContent: "center"}}>
                        <TouchableOpacity onPress={() => setIsPhotoModalVisible(false)} style={{paddingVertical: 10}}>
                            <Text style={{...styles.normalText, color: "white"}}>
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