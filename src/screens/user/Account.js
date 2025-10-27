import { Ionicons } from '@expo/vector-icons';
import * as SecureStore from 'expo-secure-store';
import { useContext, useState } from "react";
import { Alert, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { API_SERVER, blue, green } from '../../../assets/constants';
import PasswordCheck from "../../components/form/PasswordCheck";
import Loading from "../../components/loading/loading";
import { AuthContext } from "../../navigation/index";

/* <> </> */
const AccountScreen = ({navigation}) => {
    const { userData, setUserData } = useContext(AuthContext);
    const [isDeleteAccountModalVisible, setIsDeleteAccountModalVisible] = useState(false);
    const [isCheckPasswordModalVisible, setIsCheckPasswordModalVisible] = useState(false);
    const [isLoading2, setIsLoading2] = useState(false);
    const [toLoad, setToLoad] = useState();

    const logout = async () => {
      try {
        await SecureStore.deleteItemAsync("token");
        await SecureStore.deleteItemAsync("user");
        await SecureStore.deleteItemAsync("eleve");
        await SecureStore.deleteItemAsync("expoNotifTokenSentOnServer");
        await SecureStore.deleteItemAsync("expoNotifToken");
        setUserData({...userData, token: null, user: null});
        console.log("Déconnexion réussie!");
      } catch (error) {
        console.log("Echec déconnexion " + error);
        Alert.alert('Au revoir!', "Ecolux vous remercie!", [{text: 'Ok', onPress: () => {}}]);
      }
    }
  
    const handleLogout = () => {
      logout()
      .then()
      .catch()
    }

    const requestAccountDeletion = () => {
        let myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        myHeaders.append("Authorization", "Token " + userData.token);
        fetch(API_SERVER + "/api/user/delete/"+userData.user.id+"/", {
            method: "DELETE",
            headers: myHeaders
        })
        .then((response) => { 
            if (response.status == 200) {
              handleLogout();
            }else{
              Alert.alert('Echec', "La destruction de votre compte a échoué!", [{text: 'Ok', onPress: () => {}}]);
            }
        })
        .catch((error)=>{
            console.log(error);
            Alert.alert('Echec', "La destruction de votre compte a échoué!", [{text: 'Ok', onPress: () => {}}]);
        })
        .finally(()=>{
          setIsLoading2(false);
        })
    }


    return (    
            <View>
                <ScrollView>
                    <TouchableOpacity style={styles.item} onPress={() => setIsDeleteAccountModalVisible(true)}>
                        <Ionicons name="skull-outline" color="black" size={35} style={styles.contentItemLeft}/>
                        <Text style={{...styles.text, fontFamily: "OpenSansRegular"}}> Fermer définitivement mon compte </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>

                </ScrollView>

                {isLoading2 && toLoad}

                {isCheckPasswordModalVisible &&
                        
                    <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                        <Modal 
                              visible={isCheckPasswordModalVisible} 
                              onRequestClose = {() => setIsCheckPasswordModalVisible(false)}
                              animationType="slide"
                              transparent={true}
                        >
                          <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                          <View style={styles.container}>

                            <ScrollView>
                              <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                                <View style={{flexDirection: "row", alignItems: "center"}}>
                                  <Ionicons name='key' color='black' size={30} />
                                  <Text style={{fontSize: 18, fontFamily: "OpenSansBold",}}>
                                    {" Mon mot de passe"}
                                  </Text>
                                </View>
                                <TouchableOpacity onPress={() => setIsCheckPasswordModalVisible(false)}
                                    style={{
                                          justifyContent: "center",
                                          alignItems: "center",
                                          padding: 10}}>
                                  <Ionicons name='close-outline' color='red' size={40} />
                                </TouchableOpacity>
                              </View>

                              <PasswordCheck identifier={userData.user.email}  
                                  actionInSuccess={() => {
                                    setIsCheckPasswordModalVisible(false);
                                    setToLoad(<Loading callback={() => requestAccountDeletion()} infos={"Destruction compte en cours!"}/>); 
                                    setIsLoading2(true); 
                                  }} 
                                  actionInFailure={() => {}}
                                  actionPwdForgotten={() => {}}
                              />

                            </ScrollView>
                          </View>
                          </View>
                        </Modal>
                  </View>
                }

                {isDeleteAccountModalVisible &&
                        
                  <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                    <Modal 
                        visible={isDeleteAccountModalVisible} 
                        onRequestClose = {() => setIsDeleteAccountModalVisible(false)}
                        animationType="slide"
                        transparent={true}
                    >
                    <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                    <View style={styles.container}>
                      <ScrollView>
                        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                            <View style={{flexDirection: "row", alignItems: "center"}}>
                              <Ionicons name='skull-outline' color="red" size={30} />
                              <Text style={{fontSize: 18, fontFamily: "OpenSansBold",}}>
                                  {" Fermer définitivement mon compte"}
                              </Text>
                            </View>
                            <TouchableOpacity onPress={() => setIsDeleteAccountModalVisible(false)} 
                              style={{
                              justifyContent: "center",
                              alignItems: "center",
                              padding: 10}}>
                              <Ionicons name='close-outline' color='red' size={40} />
                            </TouchableOpacity>
                        </View>
                
                        <View style={{ flexDirection: "column"}}>
                            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
                                {userData.user && userData.user.first_name? "A l'intention de " + userData.user.first_name + ', \n': ''}
                                Vous vous apprétez à fermer définitivement votre compte et cela entraîne: {'\n'}
                            </Text>
            
                            <View style={styles.itemList}>
                                  <View style={{...styles.numero, fontFamily: "OpenSansRegular", backgroundColor: "red"}}>
                                    <Text style={{...styles.textNumero, fontFamily: "OpenSansMedium"}}>
                                        {"1"}
                                    </Text>
                                  </View>
                                  <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", flex: 1}}>la désactivation de votre compte pour toujours;</Text>
                            </View>
                            <View style={styles.itemList}>
                                  <View style={{...styles.numero, fontFamily: "OpenSansRegular", backgroundColor: "red"}}>
                                    <Text style={{...styles.textNumero, fontFamily: "OpenSansMedium"}}>
                                        {"2"}
                                    </Text>
                                  </View>
                                  <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", flex: 1}}>l'impossibilité de re-créer un compte avec ce mail;</Text>
                            </View>
                            <View style={styles.itemList}>
                                  <View style={{...styles.numero, fontFamily: "OpenSansRegular", backgroundColor: "red"}}>
                                    <Text style={{...styles.textNumero, fontFamily: "OpenSansMedium"}}>
                                        {"3"}
                                    </Text>
                                  </View>
                                  <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", flex: 1}}>la suppression de toutes vos propositions de solutions;</Text>
                            </View>
                            <View style={styles.itemList}>
                                  <View style={{...styles.numero, fontFamily: "OpenSansRegular", backgroundColor: "red"}}>
                                    <Text style={{...styles.textNumero, fontFamily: "OpenSansMedium"}}>
                                        {"4"}
                                    </Text>
                                  </View>
                                  <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", flex: 1}}>la suppression de tous vos dépôts de notes;</Text>
                            </View>
                        </View>
                        <View style={{flexDirection: "row", justifyContent: "space-around"}}>
                          <TouchableOpacity
                              onPress={() => {
                                setIsCheckPasswordModalVisible(true); 
                                setIsDeleteAccountModalVisible(false);
                              }}
                              style={{...styles.btn, backgroundColor: 'red'}}
                          >
                            <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                              Détruire mon compte
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity onPress={() => setIsDeleteAccountModalVisible(false)} style={{...styles.btn, backgroundColor: green}}>
                            <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                              Annuler
                            </Text>
                          </TouchableOpacity>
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
       //fontWeight: "700"
      },
      normalText: {
        
        fontSize:18,
      },
      itemList : { 
        flexDirection: "row", 
        alignItems: "flex-start", 
        marginBottom: 10,
      }

    
});
export default AccountScreen;