import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from "react";
import { Alert, Image, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { API_SERVER, blue, green } from "../../../assets/constants";
import { generateCode } from "../../navigation/algos";
import WhatsAppButton from "../customButton/WhatsappButton";
import Link from "../other/Link";

/* <> </> */ 
const EmailValidation = ({email, codeForEmailCheck, actionInSuccess, actionInFailure, customStyle}) => {
    const [inputCode, setInputCode] = useState("");
    const [generatedCode, setGeneratedCode] = useState("");
    const [errorCode, setErrorCode] = useState(false);
    const [errorCodeMessage, setErrorCodeMessage] = useState("");
    const [notReceivedCode, setNotReceivedCode] = useState(false);
    const [isNotReceivedCodeModalVisible, setIsNotReceivedCodeModalVisible] = useState(false);

    const [isLightOn, setIsLightOn] = useState(false);

    useEffect(() => {
        const intervalId = setInterval(() => {
          setIsLightOn(prevState => !prevState);
        }, 2000); // 2000ms = 2 seconds
    
        // Clean up the interval on component unmount
        return () => clearInterval(intervalId);
      
       }, []
    );

    useEffect(() => {
        sendCode();
        setTimeout(() => setNotReceivedCode(true), 10000);
    }, []);


    const sendEmail = async (code) => {
        fetch(API_SERVER + '/api/email/?subject=Ecolux, Code de confirmation&text=Le code à taper est ' + code + '&recipient_list=' + email)
        .then((response) => {
            if(response.status == 200){
                Alert.alert('Email Envoyé', "Le code a été envoyé à "+ email, [{'text': 'Ok', onPress: ()=>{}}]);
            }else{
                Alert.alert('Oups', "Echec d'envoi du code! Veuillez réessayer!", [{'text': 'Ok', onPress: ()=>actionInFailure()}]);
            }
        })
        .catch((error) => {
            console.log(error);
            Alert.alert('Oups', "Echec d'envoi du code! Veuillez réessayer!", [{'text': 'Ok', onPress: ()=>actionInFailure()}]);
        });
      }

    const handlePart3Signup = () => {
        if(inputCode.trim().length > 0){
            if(inputCode.trim().toLowerCase() == generatedCode.trim().toLowerCase()){
                actionInSuccess();
            }else{
                setErrorCode(true);
                setErrorCodeMessage('Le code que vous avez saisi est incorrect!');
            }
        }else{
            setErrorCode(true);
            setErrorCodeMessage('Saisissez le code envoyé à votre mail!');
        }
    }


    const sendCode = () => {
        let code = "";
        if(codeForEmailCheck && codeForEmailCheck.trim()){
            code = codeForEmailCheck;
        }else{
            code = generateCode(6);
        }
        //console.log(code);
        setGeneratedCode(code);
        sendEmail(code);

    }

    const updateInputCode = (text) => {
        setInputCode(text);
        if(errorCode){
            setErrorCode(false);
            setErrorCodeMessage("");
        }
    }



    return (
        <View style={{width: '100%'}}>
                <View style={{width: '100%'}}>
                    <Text style={{...styles.header, fontFamily: "OpenSansBold", fontSize: 20, color: customStyle?.color}}>Code de confirmation Email</Text>
                    <Text style={{...styles.texte, fontFamily: "OpenSansRegular", color: customStyle?.color}}>Vous allez recevoir un code de confirmation dans votre boîte email <Text style={{fontFamily: "OpenSansBold", fontSize: 18, color: customStyle?.color}}>{email}</Text>. Merci de le saisir.</Text>
                </View>
                <View style={styles.section}>
                    <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>Code</Text>
                    <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={updateInputCode} value={inputCode}/>
                    {errorCode?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{errorCodeMessage}</Text>):''}
                    {notReceivedCode &&
                        <TouchableOpacity onPress={() => setIsNotReceivedCodeModalVisible(true)} style={{alignSelf: "center", marginTop: 5}}>
                            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", textAlign: "center", textDecorationLine: "underline", color: (isLightOn ? customStyle?.color : customStyle?.color2)}}>Tu n'as pas reçu le code ? {"cliques sur moi"}</Text>
                        </TouchableOpacity>
                    }
                </View>
                <TouchableOpacity style={{...styles.btn, alignSelf: "center", backgroundColor: customStyle?.color}} onPress={() => handlePart3Signup()}>
                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: customStyle?.color2}}>envoyer</Text>
                </TouchableOpacity>

                {isNotReceivedCodeModalVisible &&
                    <View style={{position: "absolute", flex: 1, elevation: 1000, zIndex: 1000}}>
                        <Modal 
                            visible={isNotReceivedCodeModalVisible}
                            onRequestClose={() => setIsNotReceivedCodeModalVisible(false)}
                            transparent={false}
                            animationType="fade"
                        >
                            <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                                <View style={styles.containerPwd}>
                                <ScrollView>
                                <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                                    <View style={{flexDirection: "row", alignItems: "center"}}>
                                    <Ionicons name='help-circle-outline' color='black' size={30} />
                                    <Text style={{fontSize: 18, fontFamily: "OpenSansBold",}}>
                                        {" Aide"}
                                    </Text>
                                    </View>
                                    <TouchableOpacity onPress={() => setIsNotReceivedCodeModalVisible(false)}
                                        style={{
                                            justifyContent: "center",
                                            alignItems: "center",
                                            padding: 10}}>
                                    <Ionicons name='close-outline' color='red' size={40} />
                                    </TouchableOpacity>
                                </View>
                                
                                <View style={{ flexDirection: "column", marginBottom: 20}}>
                                    <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
                                        Installes l'application Gmail ou Mail sur Play Store ou AppStore. Ensuite, ouvres-la et connectes-toi avec l'email indiqué à l'inscription pour lire le code à taper envoyé par Ecolux à <Text style={{fontFamily: "OpenSansBold", fontSize: 18}}>{email}</Text> {"\n\n\n"}
                                        Si vous avez des difficultés à le trouver, vérifiez dans les messages spams, indésirables, junks.{"\n"}
                                    </Text>
                                    <View style={styles.itemListContainer}>
                                        <View style={styles.itemList}>
                                            <View style={styles.numero}>
                                                <Text style={{...styles.textNumero, fontFamily: "OpenSansMedium"}}>
                                                    {"1"}
                                                </Text>
                                            </View>
                                            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>Boîte principale</Text>
                                        </View>
                                        <Image source={require("../../../assets/gmail-1.jpg")} style={styles.imageGoogle} resizeMode="contain"/>
                                    </View>
                                    <View style={styles.itemListContainer}>
                                        <View style={styles.itemList}>
                                            <View style={styles.numero}>
                                                <Text style={{...styles.textNumero, fontFamily: "OpenSansMedium"}}>
                                                    {"2"}
                                                </Text>
                                            </View>
                                            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>les spams (indésirables ou junks)</Text>
                                        </View>   
                                        <Image source={require("../../../assets/gmail-2.jpg")} style={styles.imageGoogle} resizeMode="contain"/> 
                                    </View>
                                </View>
                                <View style={{flexDirection: "column", marginTop: 10, marginBottom: 20}}>
                                    <View style={styles.numero}>
                                        <Text style={{...styles.textNumero, fontFamily: "OpenSansMedium"}}>
                                            {"Pas de mail ?"}
                                        </Text>
                                    </View>
                                    <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>Vous n'avez pas de mail ou ne le connaissez pas? Créez-en un en cliquant sur le bouton ci-dessous. Puis recommencez l'inscription:{"\n"}</Text>
                                    <Link label={"Créer nouveau mail"} url={"https://workspace.google.com/intl/fr/gmail/"} styleBtn={true}/>
                                </View>
                                <View style={{flexDirection: "column", marginTop: 10, marginBottom: 20}}>
                                    <View style={styles.numero}>
                                        <Text style={{...styles.textNumero, fontFamily: "OpenSansMedium"}}>
                                            {"Dernier recours"}
                                        </Text>
                                    </View>
                                    <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>Contactez-nous sur WhatsApp en cliquant ci-dessous:{"\n"}</Text>
                                    <WhatsAppButton phoneNumber={"+221774967072"}
                                    message={"Salut, j'ai consulté ma boîte email " + email + " pour lire le code de confirmation Mais je n’arrive pas à le trouver."}/>
                                </View>
                                </ScrollView>
                                </View>
                            </View>
                        </Modal>
                    </View>
                    }
        </View>
    );
}

export default EmailValidation;

const styles = StyleSheet.create({
      header: {
        //fontWeight: "bold",
        fontSize: 23
      },
      texte: {
        fontSize: 18
      },
      section: {
        marginTop: 20,
        width: '100%'
      },
      btn:{
        width: '30%',
        height: 40,
        borderRadius: 10,
        borderColor: 'black',
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: green,
        marginTop: 40,
        marginBottom: 20
      },
       btnText:{
        fontSize: 18,
        color: 'black'
      },
       sectionHeader: {
        fontSize: 18,
        color: 'black'  
       },
       sectionField: {
        width: '100%',
        height: 40,
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: 'black',
        fontSize: 18,
        color: 'black',
        paddingHorizontal: 10
      },
      error: {
        fontSize: 14,
        color: 'red'
      },
      centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      containerPwd: {
        flexDirection: 'column',
        backgroundColor: 'white',
        width: '94%',
        borderRadius: 10,
        marginHorizontal: '3%',
        paddingHorizontal: '2%',
        borderWidth: 1,
      },
      numero: {
        paddingHorizontal: 15,
        paddingVertical: 5,
        alignSelf: "flex-start",
        borderColor: "black",
        borderWidth: 1.5,
        marginRight: 10,
        backgroundColor: blue,
      },
      textNumero:{
       alignSelf: "center",
       fontSize: 18,
       //fontWeight: "700"
      },
      normalText: {
        fontSize:18
      },
      itemList : { 
        flexDirection: "row", 
        alignItems: "flex-start", 
        marginBottom: 10,
      },
      itemListContainer: {
        flexDirection: "column",
        marginBottom: 10,
      },
      imageGoogle: {
        width: 250, 
        height: 200, 
        alignSelf: "center", 
        borderColor: "gray", 
        borderWidth: 2
      },
      lightOn: {
          backgroundColor: blue,
          color: 'black'
      },
      lightOff: {
          backgroundColor: 'black',
          color: 'green'
      }
});