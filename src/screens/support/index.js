import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import * as Speech from 'expo-speech';
import * as WebBrowser from 'expo-web-browser';
import { useContext, useEffect, useRef, useState } from "react";
import { Alert, AppState, Image, ImageBackground, Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { API_SERVER, APP_VERSION_IN_STORE, blue, lightBlue, statusRank, studentSpeeches } from '../../../assets/constants';
import Loading from "../../components/loading/loading";
import Diapo1 from "../../components/other/Diapo1";
import ShareApp from '../../components/shareApp/shareApp';
import CallAndBuySomething from "../../components/shop/CallAndBuySomething";
import { chooseRandomlyFromTextList, getSupportSince, passValid } from "../../navigation/algos";
import { AuthContext } from "../../navigation/index";
import { savePaydunyaToken, saveUser } from "../../navigation/UserData";


/* <> </> */
const SupportScreen = ({navigation}) => {
    const { userData, setUserData, pass, setPass, appVersion, setAppVersion, 
      celebrities, setCelebrities, globalData, setGlobalData} = useContext(AuthContext);

    const similarColorToBackgroundImage = globalData?.globalDataObject?.similar_color_to_background_image || "white";
    const fontColorOnBackgroundColor = globalData?.globalDataObject?.font_color_on_background_color || "black";
    const fontColorOnBackgroundImage = globalData?.globalDataObject?.font_color_on_background_image || "black";
    const backgroundColorOnBackgroundImage = globalData?.globalDataObject?.background_color_on_background_image || lightBlue;
    const fontColorOnBackgroundImage2 = globalData?.globalDataObject?.font_color_on_background_image_2 || fontColorOnBackgroundImage;
    const fontColorOnBackgroundImage3 = globalData?.globalDataObject?.font_color_on_background_image_3 || fontColorOnBackgroundImage2;
    const fontColorOnBackgroundColor2 = globalData?.globalDataObject?.font_color_on_background_color_2 || fontColorOnBackgroundColor;
    const fontColorOnBackgroundColor3 = globalData?.globalDataObject?.font_color_on_background_color_3 || fontColorOnBackgroundColor2;
    const backgroundColorOnBackgroundImage2 = globalData?.globalDataObject?.background_color_on_background_image_2 || backgroundColorOnBackgroundImage;
    const backgroundColorOnBackgroundImage3 = globalData?.globalDataObject?.background_color_on_background_image_3 || backgroundColorOnBackgroundImage2;
    
    
    const [isPassModalVisible, setIsPassModalVisible] = useState(false);
    const [isLoading2, setIsLoading2] = useState(false);
    const [toLoad, setToLoad] = useState();
    const paydunyaToken = useRef("");
    const userId = useRef(0);
    const userStatus = useRef(0);
    const browserLaunched = useRef(false);


    useEffect(() => {
        const beingOpened = AppState.addEventListener('change', (nextAppState) => {
            if ((/active|foreground/.test(nextAppState)) && (browserLaunched.current == true) && (paydunyaToken.current) && (userId.current) && (userStatus.current)) {
              console.log('Coming from browser!');
              checkPayment(paydunyaToken.current, userId.current, userStatus.current, 1, 30);
              browserLaunched.current = false;
            }
          });
      
      
          return () => {
            beingOpened.remove();
          }
      
          
    }, [AppState]);


    const redirectToStore = (platform) => {
      fetch(API_SERVER + '/api/storesLink/' 
      , { 
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      })
      .then((response) => {
        if(response.status == 200){
          response.json()
          .then((resp) => {   
                        
              if ((platform == "android") && resp && resp.playStoreLink){
                Linking.openURL(resp.playStoreLink);
              }
              else if ((platform == "ios") && resp && resp.appStoreLink){
                Linking.openURL(resp.appStoreLink);
              }
              else{
                Alert.alert('Infos', "Veuillez aller mettre à jour votre app sur store!", [{text: 'Ok', onPress: () => {}}]);
              }
          }).catch((error) => {
              console.log(error);
              Alert.alert('Echec', "Oups, requête non traitée!", [{text: 'Ok', onPress: () => {}}]);
          })
        }else{
          Alert.alert('Echec', "Oups, requête non traitée!", [{text: 'Ok', onPress: () => {}}]);
        }
      })
      .catch((error) => {
        Alert.alert('Echec', "Oups, requête non traitée!", [{text: 'Ok', onPress: () => {}}]);          
      })
      .finally(()  => {
        setIsLoading2(false);
        setToLoad("");
      });
    } 

    const checkPass = () => {
        //console.log(pass);
        if(pass && pass.user && (pass.user.passPaid) && (passValid(pass.user.passTo))){
            Alert.alert('Supporter', ((userData.user && userData.user.first_name)? userData.user.first_name + ', \n': '') +  
            'Vous êtes supporter de Ecolux !', [{text: 'Ok', onPress: () => {}}]);
        }else{
            setIsPassModalVisible(true);
        }
    }


    const checkPayment = (billToken, userId, userStatus, times, maxTimes) =>{
        if (times <= maxTimes ) {
          fetch(API_SERVER + '/paydunya/check/?billToken=' + billToken + '&userId=' + userId + '&userStatus=' + userStatus
          , { 
            method: "GET",
            headers: {
              "Content-Type": "application/json"
            }
          })
          .then((response) => {
            if(response.status == 200){
              setTimeout(()=>checkPayment(billToken, userId, userStatus, times+1, maxTimes), 10000);
              console.log('checking!')
    
            }else if(response.status == 201){
                response.json()
                .then((resp) => {
                  setUserData((u) => {
                    return {...u, user: resp.user};
                  });
                  setPass((p) => {
                    return {...p, user: resp.user};
                  });
                  saveUser(resp.user);
                }).catch((error) => {
                  console.log(error);
                })
                .finally(() => {
                  Alert.alert('Success', 'Votre Carte Supporter Ecolux a été renouvellée avec succés!', [{text: 'Ok', onPress: () => {}}]);
                  setIsPassModalVisible(false);
                  setIsLoading2(false);
                  setToLoad('');
                  savePaydunyaToken("");
                });
                
            }else{
              Alert.alert('Attention', "La page de paiement ouverte a expiré, veuillez bien fermer cette page. L'activation de votre Carte Supporter Ecolux a échoué!", [{text: 'Ok', onPress: () => {}}]);
            }
          })
          .catch((error) => {
            Alert.alert('Attention', "La page de paiement ouverte a expiré, veuillez bien fermer cette page. L'activation de votre Carte Supporter Ecolux a échoué!", [{text: 'Ok', onPress: () => {}}]);
          })
        }
      }


    const usePaydunya = async(sum, tagline, description) => {
        let myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        myHeaders.append("Authorization", "Token " + userData.token);
        fetch(API_SERVER + "/paydunya/PAYviaPAR/", {
            method: "POST",
            headers: myHeaders,
            body: JSON.stringify({
                'total_amount': sum,
                'tagline': tagline,
                'description': description
            })
        })
        .then((response) => { 
            return response.json();
        })
        .then((result) => {
            //console.log(result);
            if(result.response_text && result.response_text.includes("http") && result.token){
                //On garde le token au cas où il ne revient pas dans l'app afin dé checker à son retour
                savePaydunyaToken(result.token)
                .then(()=>{ 
                  console.log(result.response_text);
                  WebBrowser.openBrowserAsync(result.response_text, { showInRecents: true })
                  .then((resp)=>{
                    browserLaunched.current = true;
                    userId.current = userData.user.id;
                    userStatus.current = userData.user.statut && userData.user.statut.rang;
                    paydunyaToken.current = result.token;
                    if(resp.type != 'opened'){
                      console.log('not opened!');
                      console.log(resp && resp.type);
                      Alert.alert('Echec', "Votre navigateur ne s'est pas ouvert pour le paiement.", [{text: 'Ok', onPress: () => {}}]);
                                      
                      setIsLoading2(false);
                      setToLoad('');
                      savePaydunyaToken("");
                    }else{
                      console.log('opened!');
                    }
                  })
                  .catch((error)=>{
                    setIsLoading2(false);
                    setToLoad('');
                    savePaydunyaToken("");
                    console.log(error);
                    Alert.alert('Echec', "L'activation de votre Carte Supporter Ecolux a échoué!", [{text: 'Ok', onPress: () => {}}]);
                  })
    
                })
                .catch((error)=>{
                  console.log(error);
                  setIsLoading2(false);
                  setToLoad('');
                  Alert.alert('Echec', "L'activation de votre Carte Supporter Ecolux a échoué!", [{text: 'Ok', onPress: () => {}}]);
                })
    
                
                
            }else{
                setIsLoading2(false);
                setToLoad('');
                console.log("unexpected result!");
                Alert.alert('Echec', "L'activation de votre Carte Supporter Ecolux a échoué!", [{text: 'Ok', onPress: () => {}}]);
            }
        })
        .catch((error)=>{
            setIsLoading2(false);
            setToLoad('');
            console.log(error);
        })
    }


    const handleRedirectToWhatsapp = async (phoneNumber= "", message = "") => {
        
        // Create the WhatsApp URL with your business phone number
        // The URL includes the phone number and an optional pre-filled message
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        
        // Check if WhatsApp is installed on the device
        const canOpen = await Linking.canOpenURL(url);
        
        if (canOpen) {
          await Linking.openURL(url);
        } else {
          // WhatsApp is not installed, open in browser instead
          const browserUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
          await Linking.openURL(browserUrl);
        }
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

    return (    
            <View style={{flex: 1, backgroundColor: "white"}}>
              <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                              style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                              resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
                <ScrollView>
                    <TouchableOpacity style={{...styles.item, flexDirection: "column", alignItems: "center", justifyContent: "center", height: 250
                      , backgroundColor: backgroundColorOnBackgroundImage
                      }} 
                      onPress={() => navigation.navigate("actforall_ranking")}>
                        <Image source={require('../../../assets/actforall.jpg')} resizeMode="contain" style={{height: 200, width: 200}}/>
                        <View style={{flexDirection: "row", width: "100%", alignItems: "center"}}>
                          <Ionicons name="stats-chart" color={fontColorOnBackgroundColor} size={35} style={styles.contentItemLeft}/>
                          <Text style={{...styles.text, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor, paddingRight: 20, textAlign: "center"}}> {"Classement des grands acteurs \n de la communauté"} </Text>
                          <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                        </View>
                        <Text style={{...styles.text, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage, textAlign: "center"}}>  </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{...styles.item, flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-end"
                      , backgroundColor: backgroundColorOnBackgroundImage
                    }} 
                      onPress={()=>{
                        try {
                            if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                                let text = chooseRandomlyFromTextList(studentSpeeches["supporters_invitation_eleves"])?.trim();
                                console.log(text);
                                if (text) {
                                  Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                                }
                            }  
                        } catch (error) {
                            console.log(error);
                        }

                        ShareApp({message : "Rejoins-moi sur L'App Ecolux (https://www.ecolux.app).\n\n" + 
                        "Avec Ecolux, nous construisons une grande communauté de solutionneurs d'exos composée d'élèves qui défient des énoncés de tout genre.\n" +
                        "Tu peux aussi te faire livrer des livres à la maison pour s'armer davantage dans la quête d'excellence.\n" +
                        "Et même recruter un prof de soutien pour t'encadrer davantage.\n\n" +
                        "Télécharges l'App tout de suite sur https://www.ecolux.app , rejoins la communauté et transmets le message à tes camarades."});
                      }}>
                        <View style={{flexDirection: "row", width: "100%", alignItems: "center"}}>
                          <Ionicons name="people" color={fontColorOnBackgroundColor} size={35} style={styles.contentItemLeft}/>
                          <Text style={{...styles.text, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}> Partager avec de nouveaux élèves </Text>
                          <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                        </View>
                        <Text style={{...styles.smallText, fontFamily: "OpenSansBold", color: fontColorOnBackgroundImage, alignSelf: "center"}}>{"-->"} Pour faire grandir la communauté </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{...styles.item, flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-end"
                      , backgroundColor: backgroundColorOnBackgroundImage
                    }} 
                      onPress={()=>{

                        try {
                            if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                                let text = chooseRandomlyFromTextList(studentSpeeches["supporters_invitation_profs"])?.trim();
                                console.log(text);
                                if (text) {
                                  Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                                }
                            }  
                        } catch (error) {
                            console.log(error);
                        }


                        ShareApp({message : "Rejoins-moi sur L'App Ecolux (https://www.ecolux.app).\n\n" +
                        "Avec Ecolux, tu peux donner des cours particuliers à des élèves sans commission sur tes gains mensuels.\n" +
                        "Avec Ecolux, le fruit de ton travail est à toi.\n\n" +
                        "Télécharges l'App tout de suite sur https://www.ecolux.app , rejoins la communauté et transmets le message à tes camarades."});
                      }}>
                        <View style={{flexDirection: "row", width: "100%", alignItems: "center"}}>
                          <Ionicons name="people" color={fontColorOnBackgroundColor} size={35} style={styles.contentItemLeft}/>
                          <Text style={{...styles.text, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}> Partager avec de nouveaux profs </Text>
                          <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                        </View>
                        <Text style={{...styles.smallText, fontFamily: "OpenSansBold", color: fontColorOnBackgroundImage, alignSelf: "center"}}>{"-->"} Qui veulent donner des cours </Text>
                    </TouchableOpacity>


                    {
                    (userData && userData.user && userData.user.statut 
                        && (userData.user.statut.rang == statusRank.ELEVE || userData.user.statut.rang == statusRank.ETUDIANT) 
                    ) &&
                        <CallAndBuySomething message={"Appelles pour Cours Particuliers"} isProduct={false} customStyle={{...styles.item, backgroundColor: backgroundColorOnBackgroundImage2, color: fontColorOnBackgroundColor2}}/> 
                    }


                    <TouchableOpacity style={{...styles.item, backgroundColor: backgroundColorOnBackgroundImage}}
                      onPress={() => {
                          try {
                              if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                                  let text = chooseRandomlyFromTextList(studentSpeeches["supporters_boutique"])?.trim();
                                  console.log(text);
                                  if (text) {
                                    Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                                  }
                              }  
                          } catch (error) {
                              console.log(error);
                          }

                          handleRedirectToShop();
                      }}>
                          <Ionicons name="bag" color={fontColorOnBackgroundColor} size={35} style={styles.contentItemLeft}/>
                          <Text style={{...styles.text, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}> Boutique remontada</Text>
                          <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>
                    
                    
                    {
                    (((Platform.OS == 'android') && appVersion && APP_VERSION_IN_STORE && appVersion.GOOGLE_PLAY_STORE && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE && appVersion.GOOGLE_PLAY_STORE.trim() && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim() && (appVersion.GOOGLE_PLAY_STORE.trim().toLowerCase() != APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim().toLowerCase()))) ?
                    (<TouchableOpacity style={{...styles.item, backgroundColor: backgroundColorOnBackgroundImage}} 
                      onPress={()=>{
                          try {
                              if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                                  let text = "Merci de mettre à jour ton application Ecoluxe";
                                  console.log(text);
                                  if (text) {
                                    Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                                  }
                              }  
                          } catch (error) {
                              console.log(error);
                          }

                          setToLoad(<Loading callback={() => redirectToStore('android')}/>); 
                          setIsLoading2(true);
                        }}>
                        <Ionicons name="logo-google-playstore" color={fontColorOnBackgroundColor} size={35} style={styles.contentItemLeft}/>
                        <Text style={{...styles.text, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}> Télécharger la nouvelle version de l'app </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>) : ''
                    }
                    {
                    (((Platform.OS == 'ios') && appVersion && APP_VERSION_IN_STORE && appVersion.APPLE_STORE && APP_VERSION_IN_STORE.APPLE_STORE && appVersion.APPLE_STORE.trim() && APP_VERSION_IN_STORE.APPLE_STORE.trim() && (appVersion.APPLE_STORE.trim().toLowerCase() != APP_VERSION_IN_STORE.APPLE_STORE.trim().toLowerCase()))) ?
                    (<TouchableOpacity style={{...styles.item, backgroundColor: backgroundColorOnBackgroundImage}} 
                        onPress={()=>{

                          try {
                              if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                                  let text = "Merci de mettre à jour ton application Ecoluxe";
                                  console.log(text);
                                  if (text) {
                                    Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                                  }
                              }  
                          } catch (error) {
                              console.log(error);
                          }

                          setToLoad(<Loading callback={() => redirectToStore('ios')}/>); 
                          setIsLoading2(true);
                          }}>
                        <Ionicons name="logo-apple-appstore" color={fontColorOnBackgroundColor} size={35} style={styles.contentItemLeft}/>
                        <Text style={{...styles.text, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}> Télécharger la nouvelle version de l'app </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>) : ''
                    }


                    <TouchableOpacity style={{...styles.item, flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-end"
                      , backgroundColor: backgroundColorOnBackgroundImage2
                    }} 
                      onPress={() => {
                          try {
                              if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                                  let text = chooseRandomlyFromTextList(studentSpeeches["supporters_bibliotheque"])?.trim();
                                  console.log(text);
                                  if (text) {
                                    Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                                  }
                              }  
                          } catch (error) {
                              console.log(error);
                          }
                          handleRedirectToWhatsapp("+221774967072", "Salut, c'est " + userData?.user?.first_name + "(@" + userData?.user?.username + "), je voudrais partager avec la communauté les documents ci-joint ...");
                      }}>
                        <View style={{flexDirection: "row", width: "100%", alignItems: "center"}}>
                          <Ionicons name="document-attach" color={fontColorOnBackgroundColor2} size={35} style={styles.contentItemLeft}/>
                          <Text style={{...styles.text, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor2}}> Joindre de nouveaux documents </Text>
                          <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                        </View>
                        <Text style={{...styles.smallText, fontFamily: "OpenSansBold", color: fontColorOnBackgroundImage, alignSelf: "center"}}>{"-->"} Pour enrichir la bibliothèque d'épreuves </Text>
                    </TouchableOpacity>


                    <TouchableOpacity style={{...styles.item, backgroundColor: backgroundColorOnBackgroundImage}} 
                    onPress={() => {
                      try {
                          if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                              let text = chooseRandomlyFromTextList(studentSpeeches["supporters_IA"])?.trim();
                              console.log(text);
                              if (text) {
                                Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                              }
                          }  
                      } catch (error) {
                          console.log(error);
                      }

                      navigation.navigate("super_box");
                    }}>
                        <Ionicons name="logo-android" color={fontColorOnBackgroundColor} size={35} style={styles.contentItemLeft}/>
                        <Text style={{...styles.text, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}> Intelligence de robots </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>



                    {
                    ((!((userData.user.passPaid) && (passValid(userData.user.passTo)))) && userData.user.statut 
                    && (userData.user.statut.rang == statusRank.ELEVE || userData.user.statut.rang == statusRank.ETUDIANT) 
                    && pass && pass.user && (pass.user.id == userData.user.id)) ?
                    (<TouchableOpacity style={{...styles.item, backgroundColor: backgroundColorOnBackgroundImage}} 
                          onPress={() => {
                              try {
                                  if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                                      let text = chooseRandomlyFromTextList(studentSpeeches["supporters_pass"])?.trim();
                                      console.log(text);
                                      if (text) {
                                        Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                                      }
                                  }  
                              } catch (error) {
                                  console.log(error);
                              }

                              checkPass();
                          }}>
                        <Ionicons name="heart" color={fontColorOnBackgroundColor} size={35} style={styles.contentItemLeft}/>
                        <Text style={{...styles.text, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}> Devenir Supporter de Ecolux  </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>) : ''
                    
                    }

                    {userData.user.passPaid && 
                        <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", marginTop: 100, marginBottom: 50}}>
                          <Image source={require('../../../assets/supporters.png')}
                                style={{height: 150, width: 150}}
                          />             
                          <Text style={{color: fontColorOnBackgroundImage, fontSize: 15, fontFamily: "OpenSansRegular"}}>
                            {userData.user.passSince?
                              "Supporter depuis " + getSupportSince(userData.user.passSince)
                              : "Supporter"
                            }
                          </Text>
                        </View>

                    }


                </ScrollView>

                

                {isPassModalVisible && userData && userData.token && pass && pass.amount_fcfa &&
                    <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                    <Modal 
                        visible={isPassModalVisible} 
                        onRequestClose = {() => setIsPassModalVisible(false)}
                        animationType="slide"
                        transparent={true}
                    >
                    <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                    <View style={{...styles.container}}>
                        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                            <View style={{flexDirection: "row", alignItems: "center"}}>
                              <Ionicons name='heart' color={blue} size={30} />
                              <Text style={{fontSize: 18, fontFamily: "OpenSansBold",}}>
                                  {" Achat de Carte Supporter Ecolux"}
                              </Text>
                            </View>
                            <TouchableOpacity onPress={() => setIsPassModalVisible(false)} 
                              style={{
                              justifyContent: "center",
                              alignItems: "center",
                              padding: 10}}>
                              <Ionicons name='close-outline' color='red' size={40} />
                            </TouchableOpacity>
                        </View>
                        
                        <View style={{justifyContent: "center", alignItems: "center"}}>
                          <Diapo1 

                            celebrity={(celebrities && celebrities.pass && celebrities.pass.id) ? celebrities.pass : null}

                            beforeCelebrityShow={[]}

                            afterCelebrityShow={(celebrities && celebrities.pass && celebrities.pass.id) ? 
                              ["Participes à l'impact positif du projet", "Ecolux, au service de l'éducation."]
                            : ["Deviens Supporter de Ecolux", "Participes à l'impact positif du projet", "Ecolux, au service de l'éducation"]}
                          />
                        </View>
                
                        

              

                        <View style={{flexDirection: "row", justifyContent: "center"}}>
                          <TouchableOpacity
                              onPress={() => {
                                console.log("Good boy!");
                                setIsPassModalVisible(false);
                                setTimeout(() => {
                                  setToLoad(<Loading callback={() =>  usePaydunya(pass.amount_fcfa, "Paiement Carte Supporter Ecolux"
                                    , "Renouvellement Carte Supporter Ecolux à " + pass.amount_fcfa + " FCFA pour " + userData.user.first_name + "!")} 
                                    infos={"En attente de votre Achat de Carte Supporter!"}/>); 
                                  setIsLoading2(true);
                                }, 100);
                                 
                              }}
                              style={{...styles.btn, backgroundColor: 'black'}}
                          >
                            <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                              Supporter
                            </Text>
                          </TouchableOpacity>
                        </View>
                        </View>
                    </View>
                    </Modal>
                    </View>
                }

                {isLoading2 && toLoad}
              </ImageBackground>
            </View>
    );
}

const styles = StyleSheet.create({
    item: { 
        flexDirection: "row",
        alignItems: "center",
        height: 70,
        marginHorizontal: 20, 
        marginVertical: 20,
        borderRadius: 20,
    },
    text:{  
      fontSize: 16,
    },
    contentItemLeft: {
        paddingLeft: 10,
        paddingRight: 10
    },
    contentItemRight: {
        position: "absolute",
        right: 10
    },
    container: {
        flexDirection: 'column',
        backgroundColor: 'white',
        width: '98%',
        borderRadius: 10,
        paddingHorizontal: 5,
        borderWidth: 1,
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
        color: blue
      },
      centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      numero: {
        width: 25,
        height: 25,
        borderColor: "black",
        borderWidth: 1.5,
        marginRight: 10,
        backgroundColor: blue,
      },
      textNumero:{
       alignSelf: "center",
       fontWeight: "700"
      },
      normalText: {
        
        fontSize:18
      },
      smallText: {
        fontSize: 13
      },
      itemList : { 
        flexDirection: "row", 
        alignItems: "flex-start", 
        marginBottom: 10,
      }

    
});
export default SupportScreen;