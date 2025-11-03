import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import {
  Alert,
  Image,
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { blue, statusRank, studentSpeeches } from "../../../assets/constants";
import { AuthContext } from "../../navigation";
import { chooseRandomlyFromTextList, fullNameUser, phoneNumberAvailable } from "../../navigation/algos";
import WhatsAppButton from "../customButton/WhatsappButton";



const CallAndBuySomething = ({message, isProduct, customStyle = {}}) => {
    const {userData, setUserData, ecoluxCompany, setEcoluxCompany, celebrities, setCelebrities} = useContext(AuthContext);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
      console.log("#################################");
      console.log(ecoluxCompany);
      console.log(celebrities);
    }, [])

    const makeCall = (phoneNumber) => {
      if (phoneNumber) {
        const url = `tel:${phoneNumber}`;
        Linking.canOpenURL(url)
        .then((supported) => {
            if (!supported) {
              Alert.alert("Veuillez appeler au " +phoneNumber);
            } else {
              return Linking.openURL(url);
            }
        })
        .catch((err) => console.error("An error occurred", err));
      }
    };

    return (
        ((isProduct && ecoluxCompany && ecoluxCompany.telephone_shop && ecoluxCompany.telephone_shop.data 
          && (ecoluxCompany.telephone_shop.data.length > 0) 
          && userData && userData.user && userData.user.pays && userData.user.pays.indicatif 
          && phoneNumberAvailable(ecoluxCompany.telephone_shop.data, userData.user.pays.indicatif)) 
            ?
            (showModal ?
                <View style={{position: "absolute", flex: 1, elevation: 2000, zIndex: 2000}}>
                    <Modal 
                        visible={showModal} 
                        onRequestClose = {() => setShowModal(false)}
                        animationType="slide"
                        transparent={true}
                    >
                        <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                        <View style={styles.container}>
                            <ScrollView>
                            <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                            <View style={{flexDirection: "row", alignItems: "center"}}>
                                <Ionicons name="cart" color="black" size={30}/>
                                <Text style={{fontFamily: "OpenSansBold", fontSize: 18,}}>
                                    {" Une commande à faire ?"}
                                </Text>
                            </View>
                            <TouchableOpacity onPress={() => setShowModal(false)}
                                style={{
                                        justifyContent: "center",
                                        alignItems: "center",
                                        padding: 10}}>
                                <Ionicons name='close-outline' color='red' size={40} />
                            </TouchableOpacity>
                            </View>
                        
                            <View style={{ flexDirection: "column"}}>
                           
                                <View style={{ flexDirection: "column", alignItems: "center", justifyContent: "space-around", marginTop: 10}}>
                                    <Text style={{...styles.message, fontFamily: "OpenSansBoldItalic"}}>
                                        {message}
                                    </Text>
                                    <Image source={{uri: celebrities.buy && celebrities.buy.photo}} style={styles.photo} resizeMode="cover"/>
                                </View>


                                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-around", marginVertical: 20}}>

                                  <WhatsAppButton phoneNumber={phoneNumberAvailable(ecoluxCompany.telephone_shop.data, userData.user.pays.indicatif)} 
                                    message={"Salut, c'est " + fullNameUser(userData && userData.user) + " (@" + (userData && userData.user && userData.user.username) + "). Je voudrais ..."}/>
                              
                                  <TouchableOpacity
                                      onPress={() => makeCall(phoneNumberAvailable(ecoluxCompany.telephone_shop.data, userData.user.pays.indicatif))}
                                      style={{...styles.btn, backgroundColor: 'black'}}
                                  >
                                          <Ionicons name="call-outline" color={blue} size={25} />
                                          <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                                              Appeler
                                          </Text>
                                  </TouchableOpacity>
                                </View>
                            </View>
                            </ScrollView>
                            </View>
                            </View>
                    </Modal>
                </View>
            :
            <TouchableOpacity
                onPress={() => setShowModal(true)}
                style={{position: "absolute", padding: 2, bottom: 10, right: 10, flexDirection: "row", alignItems: "center"}}
            >
                <Ionicons name="call-outline" color='black' size={40} />
                <Ionicons name="caret-forward-outline" color='black' size={20} />
                <Ionicons name="bicycle-outline" color='black' size={40} />
            </TouchableOpacity>
          )
        :
        (((!isProduct) && ecoluxCompany && ecoluxCompany.telephone_prof && ecoluxCompany.telephone_prof.data 
          && (ecoluxCompany.telephone_prof.data.length > 0) 
          && userData && userData.user && userData.user.pays && userData.user.pays.indicatif 
          && phoneNumberAvailable(ecoluxCompany.telephone_prof.data, userData.user.pays.indicatif)) &&
          (showModal ?
            <View style={{position: "absolute", flex: 1, elevation: 2000, zIndex: 2000}}>
                <Modal 
                    visible={showModal} 
                    onRequestClose = {() => setShowModal(false)}
                    animationType="slide"
                    transparent={true}
                >
                    <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                    <View style={styles.container}>
                        <ScrollView>
                        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                        <View style={{flexDirection: "row", alignItems: "center"}}>
                            <Ionicons name="person-circle" color="black" size={30}/>
                            <Text style={{fontFamily: "OpenSansBold", fontSize: 18}}>
                                {" Besoin Cours Particuliers ?"}
                            </Text>
                        </View>
                        <TouchableOpacity onPress={() => setShowModal(false)}
                            style={{
                                    justifyContent: "center",
                                    alignItems: "center",
                                    padding: 10}}>
                            <Ionicons name='close-outline' color='red' size={40} />
                        </TouchableOpacity>
                        </View>
                    
                        <View style={{ flexDirection: "column"}}>
                            <View style={{ flexDirection: "column", alignItems: "center", justifyContent: "space-around", marginTop: 10}}>
                                <Text style={{...styles.consigne, fontFamily: "OpenSansBoldItalic", marginHorizontal: 10 }}>
                                  Les professeurs qui donnent des cours particuliers dans Ecolux sont des profs indépendants 
                                  qui ne sont pas sous la responsabilités de Ecolux. Lorsqu’un élève accepte de travailler avec un prof 
                                  indépendant, le prof reconnaît, assure et assume toutes les responsabilités qui découlent de la prestation.
                                </Text>
                                <Text style={{...styles.message, fontFamily: "OpenSansBoldItalic"}}>
                                    {message}
                                </Text>
                                <Image source={{uri: celebrities.buy && celebrities.buy.photo}} style={styles.photo} resizeMode="cover"/>
                            </View>


                            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-around", marginVertical: 20}}>

                                  <WhatsAppButton phoneNumber={phoneNumberAvailable(ecoluxCompany.telephone_prof.data, userData.user.pays.indicatif)} 
                                  message={"Salut, c'est " + fullNameUser(userData && userData.user) + " (@" + (userData && userData.user && userData.user.username) + "). Je voudrais ..."}/>
                              
                                  <TouchableOpacity
                                      onPress={() => makeCall(phoneNumberAvailable(ecoluxCompany.telephone_prof.data, userData.user.pays.indicatif))}
                                      style={{...styles.btn, backgroundColor: 'black'}}
                                  >
                                          <Ionicons name="call-outline" color={blue} size={25} />
                                          <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                                              Appeler
                                          </Text>
                                  </TouchableOpacity>
                            </View>
                        
                        </View>
                        </ScrollView>
                        </View>
                        </View>
                </Modal>
            </View>
        :
        <TouchableOpacity
            onPress={() => {
              try {
                  if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                      let text = chooseRandomlyFromTextList(studentSpeeches["supporters_cours_particuliers"])?.trim();
                      console.log(text);
                      if (text) {
                        Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                      }
                  }  
              } catch (error) {
                  console.log(error);
              }
              
              setShowModal(true);
            }}
            style={customStyle}
        >
            <Ionicons name="person-circle" color={customStyle?.color} size={40} style={{paddingLeft: 10, paddingRight: 10}}/>
            <Text style={{fontSize: 16, color: customStyle?.color, textAlign: "center", fontFamily: "OpenSansRegular"}}>
              {"Besoin de Cours Particuliers ?"}
            </Text>
            <Ionicons name="play" color="gray" size={20} style={{position: "absolute", right: 10}}/>
        </TouchableOpacity>
      )
      )
    )
    );
}

export default CallAndBuySomething;


const styles = StyleSheet.create({
    btn:{
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 10,
      borderColor: 'black',
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'black',
      marginTop: 40,
      marginBottom: 20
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
    message: {
        fontSize: 20,
        //fontWeight: "bold",
        //fontStyle: "italic",
        color: "black",
        textAlign: "center"
    },
    photo: {
        width: 200,
        height: undefined,
        aspectRatio: 1
    },
    consigne: {
      fontSize: 16,
      //fontStyle: "italic",
      //textAlign: "center",
      color: 'blue',
    }
    
  
  });


        