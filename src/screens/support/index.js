import {React, useState, useContext, useRef, useEffect} from "react";
import {Text, TouchableOpacity, StyleSheet, View, ScrollView, AppState, Alert, Modal, Image, Platform} from "react-native";
import {Ionicons} from '@expo/vector-icons';
import ShareApp from '../../components/shareApp/shareApp'; 
import {API_SERVER, blue, APP_VERSION_IN_STORE} from '../../../assets/constants';
import Loading from "../../components/loading/loading";
import { AuthContext } from "../../navigation/index";
import { savePaydunyaToken, saveUser } from "../../navigation/UserData";
import {passValid, getSupportSince, getCustomJMYDateFormat} from "../../navigation/algos";
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';

/* <> </> */
const SupportScreen = ({navigation}) => {
    const { userData, setUserData, pass, setPass, appVersion, setAppVersion} = useContext(AuthContext);
    const [isPassModalVisible, setIsPassModalVisible] = useState(false);
    const [isLoading2, setIsLoading2] = useState(false);
    const [toLoad, setToLoad] = useState();
    const paydunyaToken = useRef("");
    const userId = useRef(0);
    const browserLaunched = useRef(false);

    useEffect(() => {
        const beingOpened = AppState.addEventListener('change', (nextAppState) => {
            if ((/active|foreground/.test(nextAppState)) && (browserLaunched.current == true) && (paydunyaToken.current) && (userId.current)) {
              console.log('Coming from browser!');
              checkPayment(paydunyaToken.current, userId.current, 1, 30);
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
            'Vous supportez Ecolux !', [{text: 'Ok', onPress: () => {}}]);
        }else{
            setIsPassModalVisible(true);
        }
    }


    const checkPayment = (billToken, userId, times, maxTimes) =>{
        if (times <= maxTimes ) {
          fetch(API_SERVER + '/paydunya/check/?billToken=' + billToken + '&userId=' + userId 
          , { 
            method: "GET",
            headers: {
              "Content-Type": "application/json"
            }
          })
          .then((response) => {
            if(response.status == 200){
              setTimeout(()=>checkPayment(billToken, userId, times+1, maxTimes), 10000);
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
                  Alert.alert('Success', 'Votre pass annuel a été renouvellé avec succés!', [{text: 'Ok', onPress: () => {}}]);
                  setIsPassModalVisible(false);
                  setIsLoading2(false);
                  setToLoad('');
                  savePaydunyaToken("");
                });
                
            }else{
              Alert.alert('Attention', "La page de paiement ouverte a expiré, veuillez bien fermer cette page. L'activation de votre pass supporter a échoué!", [{text: 'Ok', onPress: () => {}}]);
            }
          })
          .catch((error) => {
            Alert.alert('Attention', "La page de paiement ouverte a expiré, veuillez bien fermer cette page. L'activation de votre pass supporter a échoué!", [{text: 'Ok', onPress: () => {}}]);
          })
        }
      }


    const usePaydunya = async(sum) => {
        let myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        myHeaders.append("Authorization", "Token " + userData.token);
        fetch(API_SERVER + "/paydunya/PAYviaPAR/", {
            method: "POST",
            headers: myHeaders,
            body: JSON.stringify({
                'total_amount': sum,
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
                  WebBrowser.openBrowserAsync(result.response_text, { showInRecents: true })
                  .then((resp)=>{
                    browserLaunched.current = true;
                    userId.current = userData.user.id;
                    paydunyaToken.current = result.token;
                    if(resp.type != 'opened'){
                      console.log('not opened!');
                    }else{
                      console.log('opened!');
                    }
                  })
                  .catch((error)=>{
                    savePaydunyaToken("");
                    console.log(error);
                    Alert.alert('Echec', "L'activation de votre pass supporter a échoué!", [{text: 'Ok', onPress: () => {}}]);
                  })
    
                })
                .catch((error)=>{
                  console.log(error);
                  Alert.alert('Echec', "L'activation de votre pass supporter a échoué!", [{text: 'Ok', onPress: () => {}}]);
                })
    
                
                
            }else{
                console.log("unexpected result!");
                Alert.alert('Echec', "L'activation de votre pass supporter a échoué!", [{text: 'Ok', onPress: () => {}}]);
            }
        })
        .catch((error)=>{
            console.log(error);
        })
    }


    return (    
            <View>
                <ScrollView>
                    <TouchableOpacity style={styles.item} onPress={()=>{setToLoad(<Loading callback={() => getStoresLink()}/>); setIsLoading2(true);}}>
                        <Ionicons name="share-social" color="black" size={35} style={styles.contentItemLeft}/>
                        <Text style={styles.text}> Partager l'app avec mes amis </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>
                    {
                    (!((userData.user.passPaid) && (passValid(userData.user.passTo))) && pass && pass.user && (pass.user.id == userData.user.id)) ?
                    (<TouchableOpacity style={styles.item} onPress={() => checkPass()}>
                        <Ionicons name="heart" color="black" size={35} style={styles.contentItemLeft}/>
                        <Text style={styles.text}> Acheter pass supporter </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>) : ''
                    } 
                    
                    <TouchableOpacity style={styles.item} onPress={() => navigation.navigate("shop")}>
                        <Ionicons name="hand-left-outline" color="black" size={35} style={styles.contentItemLeft}/>
                        <Text style={styles.text}> Commander un produit </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>
                    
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
                    <View style={styles.container}>
                        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                            <View style={{flexDirection: "row", alignItems: "center"}}>
                              <Ionicons name='heart' color={blue} size={30} />
                              <Text style={{fontSize:19, fontWeight: "bold",}}>
                                  {" Acheter Pass Supporter"}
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
                
                        <View style={{ flexDirection: "column"}}>
                            <Text style={styles.normalText}>
                                {userData.user && userData.user.first_name? 'Hello ' + userData.user.first_name + ', \n': ''}
                                Ecolux vous supporte t-il?{'\n'}{'\n'}
                                Alors achetez le Pass Supporter pour:{'\n'} 
                            </Text>
            
                            <View style={styles.itemList}>
                                  <View style={styles.numero}>
                                    <Text style={styles.textNumero}>
                                        {"1"}
                                    </Text>
                                  </View>
                                  <Text style={{...styles.normalText, flex: 1}}>Cheminer avec Ecolux pendant l'année scolaire;</Text>
                            </View>
                            <View style={styles.itemList}>
                                  <View style={styles.numero}>
                                     <Text style={styles.textNumero}>
                                        {"2"}
                                    </Text>
                                  </View>
                                  <Text style={{...styles.normalText, flex: 1}}>Gagner le badge de supporter de Ecolux;</Text>
                            </View>
                            <Text style={{fontWeight: "700", paddingHorizontal: 5}}>Le pass vous permet d'avoir le statut de supporter de Ecolux jusqu'au {getCustomJMYDateFormat(new Date().getTime() + 1000*60*60*24*365)}. Et vous revient à 1000 FCFA.</Text>
                        </View>
                        <View style={{flexDirection: "row", justifyContent: "space-around"}}>
                          <TouchableOpacity
                              onPress={() => {
                                console.log("Good boy!");
                                setIsPassModalVisible(false);
                                setTimeout(() => {
                                  setToLoad(<Loading callback={() =>  usePaydunya(pass.amount_fcfa)} infos={"En attente de votre achat de passe !"}/>); 
                                  setIsLoading2(true);
                                }, 100);
                                 
                              }}
                              style={{...styles.btn, backgroundColor: blue}}
                          >
                            <Text style={styles.btnText}>
                              Acheter pass
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity onPress={() => setIsPassModalVisible(false)} style={{...styles.btn, backgroundColor: 'red'}}>
                            <Text style={styles.btnText}>
                              Annuler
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
        width: '94%',
        borderRadius: 10,
        marginHorizontal: '3%',
        paddingHorizontal: '2%',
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
        color: 'black'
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