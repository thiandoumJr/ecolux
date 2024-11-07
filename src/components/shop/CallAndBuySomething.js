import React, {useContext,  useState, useEffect } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  Modal, Image
} from "react-native";
import {Ionicons} from '@expo/vector-icons';
import { blue } from "../../../assets/constants";
import { Linking, Alert } from 'react-native';
import { AuthContext } from "../../navigation";



const CallAndBuySomething = ({message}) => {
    const {ecoluxCompany, setEcoluxCompany, celebrities, setCelebrities} = useContext(AuthContext);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
      console.log("#################################");
      console.log(ecoluxCompany);
      console.log(celebrities);
    }, [])

    const makeCall = (phoneNumber) => {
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
      };

    return (
        (ecoluxCompany && ecoluxCompany.telephone_shop && ecoluxCompany.telephone_shop.trim() 
            &&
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
                                <Text style={{fontWeight: "bold", fontSize:20,}}>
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
                                    <Text style={styles.message}>
                                        {message}
                                    </Text>
                                    <Image source={{uri: celebrities.buy && celebrities.buy.photo}} style={styles.photo} resizeMode="cover"/>
                                </View>
                            
                                <TouchableOpacity
                                    onPress={() => makeCall(ecoluxCompany.telephone_shop.trim())}
                                    style={{...styles.btn, backgroundColor: 'black'}}
                                >
                                        <Ionicons name="call-outline" color={blue} size={25} />
                                        <Text style={styles.btnText}>
                                            Appeler
                                        </Text>
                                </TouchableOpacity>
                            </View>
                            </ScrollView>
                            </View>
                            </View>
                    </Modal>
                </View>
            :
            <TouchableOpacity
                onPress={() => setShowModal(true)}
                style={{position: "absolute", padding: 2, bottom: 10, left: 10}}
            >
                <Ionicons name="call-outline" color='black' size={40} />
            </TouchableOpacity>
    ))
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
        fontSize: 28,
        fontWeight: "bold",
        fontStyle: "italic",
        color: "black",
        textAlign: "center"
    },
    photo: {
        width: 200,
        height: undefined,
        aspectRatio: 1
    },
    
  
  });


        