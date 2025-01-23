import {React, useState, useContext, useRef, useEffect} from "react";
import {Text, TouchableOpacity, StyleSheet, View, ScrollView, AppState, Alert, Modal, Image, Platform} from "react-native";
import {Ionicons} from '@expo/vector-icons';
import ShareApp from '../../components/shareApp/shareApp'; 
import {API_SERVER, blue, APP_VERSION_IN_STORE, statusRank} from '../../../assets/constants';
import Loading from "../../components/loading/loading";
import { AuthContext } from "../../navigation/index";
import { savePaydunyaToken, saveUser } from "../../navigation/UserData";
import {passValid, getSupportSince, getCustomJMYDateFormat} from "../../navigation/algos";
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import Diapo1 from "../../components/other/Diapo1";
import CallAndBuySomething from "../../components/shop/CallAndBuySomething";

/* <> </> */
const SupportScreen = ({navigation}) => {
    const { userData, setUserData, pass, setPass, appVersion, setAppVersion, celebrities, setCelebrities} = useContext(AuthContext);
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

    const getStoresLink = () => {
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
                  if (resp && (resp.playStoreLink || resp.appStoreLink)){
                    ShareApp({username: userData.user.first_name, linkPlayStore: resp.playStoreLink, linkAppStore: resp.appStoreLink});
                  }else{
                    Alert.alert('Infos', "Partage momentanément impossible!", [{text: 'Ok', onPress: () => {}}]);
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
                  Alert.alert('Success', 'Votre inscription annuelle a été renouvellé avec succés!', [{text: 'Ok', onPress: () => {}}]);
                  setIsPassModalVisible(false);
                  setIsLoading2(false);
                  setToLoad('');
                  savePaydunyaToken("");
                });
                
            }else{
              Alert.alert('Attention', "La page de paiement ouverte a expiré, veuillez bien fermer cette page. L'activation de votre inscription annuelle a échoué!", [{text: 'Ok', onPress: () => {}}]);
            }
          })
          .catch((error) => {
            Alert.alert('Attention', "La page de paiement ouverte a expiré, veuillez bien fermer cette page. L'activation de votre inscription annuelle a échoué!", [{text: 'Ok', onPress: () => {}}]);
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
                    Alert.alert('Echec', "L'activation de votre inscription annuelle a échoué!", [{text: 'Ok', onPress: () => {}}]);
                  })
    
                })
                .catch((error)=>{
                  console.log(error);
                  setIsLoading2(false);
                  setToLoad('');
                  Alert.alert('Echec', "L'activation de votre inscription annuelle a échoué!", [{text: 'Ok', onPress: () => {}}]);
                })
    
                
                
            }else{
                setIsLoading2(false);
                setToLoad('');
                console.log("unexpected result!");
                Alert.alert('Echec', "L'activation de votre inscription annuelle a échoué!", [{text: 'Ok', onPress: () => {}}]);
            }
        })
        .catch((error)=>{
            setIsLoading2(false);
            setToLoad('');
            console.log(error);
        })
    }


    return (    
            <View style={{flex: 1, backgroundColor: "white"}}>
                <ScrollView>
                    <TouchableOpacity style={styles.item} onPress={()=>{setToLoad(<Loading callback={() => getStoresLink()}/>); setIsLoading2(true);}}>
                        <Ionicons name="share-social" color="black" size={35} style={styles.contentItemLeft}/>
                        <Text style={styles.text}> Envoyer l'app à ? </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>
                    {
                    ((!((userData.user.passPaid) && (passValid(userData.user.passTo)))) && userData.user.statut 
                    && (userData.user.statut.rang == statusRank.ELEVE || userData.user.statut.rang == statusRank.ETUDIANT) 
                    && pass && pass.user && (pass.user.id == userData.user.id)) ?
                    (<TouchableOpacity style={styles.item} onPress={() => checkPass()}>
                        <Ionicons name="heart" color="black" size={35} style={styles.contentItemLeft}/>
                        <Text style={styles.text}> Payer votre inscription annuelle </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>) : ''
                    
                    }

                  {
                  (userData && userData.user && userData.user.statut 
                      && (userData.user.statut.rang == statusRank.ELEVE || userData.user.statut.rang == statusRank.ETUDIANT) 
                  ) &&
                      <CallAndBuySomething message={"Appelles pour Cours Particuliers"} isProduct={false} style={styles.item}/> 
                  }
                    
                    
                    {
                    (((Platform.OS == 'android') && appVersion && APP_VERSION_IN_STORE && appVersion.GOOGLE_PLAY_STORE && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE && appVersion.GOOGLE_PLAY_STORE.trim() && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim() && (appVersion.GOOGLE_PLAY_STORE.trim().toLowerCase() != APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim().toLowerCase()))) ?
                    (<TouchableOpacity style={styles.item} onPress={()=>{setToLoad(<Loading callback={() => redirectToStore('android')}/>); setIsLoading2(true);}}>
                        <Ionicons name="logo-google-playstore" color="black" size={35} style={styles.contentItemLeft}/>
                        <Text style={styles.text}> Télécharger la nouvelle version de l'app </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>) : ''
                    }
                    {
                    (((Platform.OS == 'ios') && appVersion && APP_VERSION_IN_STORE && appVersion.APPLE_STORE && APP_VERSION_IN_STORE.APPLE_STORE && appVersion.APPLE_STORE.trim() && APP_VERSION_IN_STORE.APPLE_STORE.trim() && (appVersion.APPLE_STORE.trim().toLowerCase() != APP_VERSION_IN_STORE.APPLE_STORE.trim().toLowerCase()))) ?
                    (<TouchableOpacity style={styles.item} onPress={()=>{setToLoad(<Loading callback={() => redirectToStore('ios')}/>); setIsLoading2(true);}}>
                        <Ionicons name="logo-apple-appstore" color="black" size={35} style={styles.contentItemLeft}/>
                        <Text style={styles.text}> Télécharger la nouvelle version de l'app </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>) : ''
                    }

                    <TouchableOpacity style={styles.item} onPress={() => navigation.navigate("super_box")}>
                        <Ionicons name="cube" color="black" size={35} style={styles.contentItemLeft}/>
                        <Text style={styles.text}> Super Box </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>

                    {userData.user.passPaid && 
                        <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", marginTop: 100}}>
                          <Image source={require('../../../assets/supporters.png')}
                                style={{height: 150, width: 150}}
                          />             
                          <Text style={{color: "gray", fontSize: 15, }}>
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
                              <Text style={{fontSize:19, fontWeight: "bold",}}>
                                  {" Payer inscription"}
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
                              ["Valable toute l'année à 1000 FCFA seulement", "Ecolux, Moins chère qu'une pizza et tout aussi utile."]
                            : ["Payer votre inscription annuelle", "Valable toute l'année à 1000 FCFA seulement", "Ecolux, Moins chère qu'une pizza et tout aussi utile."]}
                          />
                        </View>
                
                        

              

                        <View style={{flexDirection: "row", justifyContent: "center"}}>
                          <TouchableOpacity
                              onPress={() => {
                                console.log("Good boy!");
                                setIsPassModalVisible(false);
                                setTimeout(() => {
                                  setToLoad(<Loading callback={() =>  usePaydunya(pass.amount_fcfa, "Paiement inscription annuelle"
                                    , "Renouvellement inscription annuelle à " + pass.amount_fcfa + " FCFA pour " + userData.user.first_name + "!")} 
                                    infos={"En attente de votre inscription !"}/>); 
                                  setIsLoading2(true);
                                }, 100);
                                 
                              }}
                              style={{...styles.btn, backgroundColor: 'black'}}
                          >
                            <Text style={styles.btnText}>
                              Payer
                            </Text>
                          </TouchableOpacity>
                        </View>
                        </View>
                    </View>
                    </Modal>
                    </View>
                }

                {isLoading2 && toLoad}
            </View>
    );
}

const styles = StyleSheet.create({
    item: { 
        flexDirection: "row",
        alignItems: "center",
        height: 70,
        width: "100%",
        borderBottomWidth: 1,   
    },
    text:{
      
      fontSize: 16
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
      itemList : { 
        flexDirection: "row", 
        alignItems: "flex-start", 
        marginBottom: 10,
      }

    
});
export default SupportScreen;