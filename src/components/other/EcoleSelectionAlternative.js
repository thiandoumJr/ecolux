import { Ionicons } from "@expo/vector-icons";
import { useContext, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { API_SERVER, blue, green, lightBlue } from "../../../assets/constants";
import { AuthContext } from "../../navigation";
import { printLocaliteEcole } from "../../navigation/algos";
import LocaliteSelection from "../form/LocaliteSelection";

const EcoleSelectionAlternative = () => {

  const {userData, setUserData} = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(true);
  const [isEcoleModalVisible, setIsEcoleModalVisible] = useState(false);
  const [isAddEcoleModalVisible, setIsAddEcoleModalVisible] = useState(false);
  const [activePays, setActivePays] = useState(userData && userData.user && userData.user.pays);


  const [localiteSearch, setLocaliteSearch] = useState({
    localite: null,
    error: false,
    errorMessage: ""
  });
  


  const requestEcole = ({link='', text=''}) => {
    fetch((link ? link : API_SERVER + '/api/ecoles/?idPays=' + activePays.id + '&textEcole=' + (text ? text : '')))
    .then((response) => response.json())
    .then((objectResponse) => {
        console.log("{{{{{{{{{{{{{{{{{{{{{{{{{{{{{{");
        console.log(objectResponse);
        setEcoleSearch((e) => ({
          ...e,
          ...objectResponse,
          results: null,
          ...(objectResponse.results)
        }));
        
        setIsLoading(false);
    })
    .catch((error) => console.log(error))
    .finally(() => setIsLoading(false));
  }



  const requestPrincipalesInfosUpdate = () => {
    fetch(API_SERVER + '/api/profil/change/', {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Token ' + userData.token
      },
      body: JSON.stringify({
        principalesInfosUpdate: true,
        first_name: form1.prenom,
        last_name: form1.nom,
        email: form1.email,
        tel: form1.phoneNumber,
        indicatif: form1.pays.indicatif,
        statut: form1.selectedStatus.id,
        niveau: (form1.selectedNiveau? form1.selectedNiveau.id : null),
        classe: (form1.selectedClasse? form1.selectedClasse.id : null),
        branche: (form1.selectedBranche? form1.selectedBranche.id : null),
      })
    })
    .then((response) => {
      if (response.status == 200){
        Alert.alert('Success', 'Vos infos principales ont été modifié avec succés!', [
          {text: 'Ok', onPress: () => {}},
        ]);
        setIsLoading2(false);
        setToLoad('');
        setIsPrincipalesInfosModalVisible(false);
        response.json()
        .then((resp) => {
          if (!saveUser(resp.user)){
            navigation.navigate('logout');
          }else{
            updateUserData((u) => {return {...u, user: resp.user}});
          }
        })
        .catch((err) => navigation.navigate('logout'))
      }else{
        Alert.alert('Echec', 'Oups, requête non traitée!', [
          {text: 'Ok', onPress: () => {}},
        ]);
        setIsLoading2(false);
        setToLoad('');
        cancelInfosPrincipalesUpdate();
      }
    })
    .catch((err) => {
      Alert.alert('Echec', 'Oups, requête non traitée!', [
      {text: 'Ok', onPress: () => {}},
      ]);
      setIsLoading2(false);
      setToLoad('');
      cancelInfosPrincipalesUpdate();
      console.log(err);
    })
  }


  const renderEcoleItem = ({item}) => (
      <TouchableOpacity onPress={() => {
        setIsEcoleModalVisible(false);
        setEcoleSearch((e) => ({
          ...e,
          ecole: item,
          error: false,
          errorMessage: "",
        }));
        
      }} style={styles.line}>
        <Text style={{...styles.normalText, textAlign: "center", fontFamily: "OpenSansRegular"}}>
          {item.nom} {(item.localite && item.localite.id) && "(" + printLocaliteEcole(item) + ")"}
        </Text>
      </TouchableOpacity>
  );
  

  return (
    <View style={{width: "100%"}}>
      <View style={styles.section}>
        <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>
          Mon Ecole
        </Text>
        {!((ecoleSearch.ecole && ecoleSearch.ecole.id) || 
        (ecoleSearch.newEcoleProposition && ecoleSearch.newEcoleProposition.nom && ecoleSearch.newEcoleProposition.localite)) ? 
            <TouchableOpacity
                style={{...styles.btn, backgroundColor: green, marginTop: 10}}
                onPress={() => {
                  setIsEcoleModalVisible(true);
                  if(!ecoleSearch.ecoles){
                    setIsLoading(true);
                    requestEcole({link:null});
                  }else{
                    setIsLoading(false);
                  }
                
                }
              }
            >
                <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: "black"}}>Choisir</Text>
            </TouchableOpacity>
        : (ecoleSearch.ecole ?
              <View style={{flexDirection: "row", justifyContent: "space-around", alignItems: "center", marginHorizontal: 10}}>
                  {ecoleSearch.ecole.nom ?
                      <Text style={{...styles.normalText, fontFamily: "OpenSansBold", flex: 1}}>
                        {ecoleSearch.ecole.nom} {(ecoleSearch.ecole.localite && ecoleSearch.ecole.localite.id) && "(" + printLocaliteEcole(ecoleSearch.ecole) + ")"}
                      </Text>
                      : <Text style={{...styles.normalText, fontFamily: "OpenSansBold", flex: 1}}>inconnue</Text>
                  }
                  <TouchableOpacity onPress={() => {
                    setEcoleSearch((e) => ({...e, ecole: null, newEcoleProposition: null,
                      error: false, errorMessage: ""})
                      );
                  }} style={{padding: 5}}>
                      <Ionicons name="pencil-sharp" color="black" size={30}/>
                  </TouchableOpacity>
              </View>
            :
            <View style={{flexDirection: "row", justifyContent: "space-around", alignItems: "center", marginHorizontal: 10}}>
                {ecoleSearch.newEcoleProposition ?
                    <Text style={{...styles.normalText, fontFamily: "OpenSansBold", flex: 1}}>
                      {ecoleSearch.newEcoleProposition.nom} {(ecoleSearch.newEcoleProposition.localite && ecoleSearch.newEcoleProposition.localite.id) && "(" + printLocaliteEcole(ecoleSearch.newEcoleProposition) + ")"}
                    </Text>
                    : <Text style={{...styles.normalText, fontFamily: "OpenSansBold", flex: 1}}>inconnue</Text>
                }
                <TouchableOpacity onPress={() => {
                  setEcoleSearch((e) => ({...e, ecole: null, newEcoleProposition: null,
                    error: false, errorMessage: ""})
                    );
                }} style={{padding: 5}}>
                    <Ionicons name="pencil-sharp" color="black" size={30}/>
                </TouchableOpacity>
            </View>
        )}
      </View>

      {isEcoleModalVisible && 
          
          <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <Modal 
              visible={isEcoleModalVisible} 
              onRequestClose = {() => setIsEcoleModalVisible(false)}
              animationType="slide"
              transparent={true}
            >
            <View style={{...styles.centeredModalView, backgroundColor: "rgba(0,0,0,0.3)"}}>
              <View style={styles.containerModalView}>
                <ScrollView>
                <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                  <Text style={{fontSize: 18, fontFamily: "OpenSansBold"}}>
                    {" Indiquez l'école"}
                  </Text>
                  <TouchableOpacity onPress={() => setIsEcoleModalVisible(false)} 
                  style={{justifyContent: "center", alignItems: "center", padding: 10}}>
                    <Ionicons name='close-outline' color='red' size={40} />
                  </TouchableOpacity>
                </View>
                <View>

                    {isLoading ?
                        <ActivityIndicator style={{marginVertical: 20, alignSelf: "center"}} />
                      :
                      <View style={{width: "100%"}}>

                            <View style= {{flexDirection: "row", justifyContent: "space-around", alignItems: "center", marginVertical: 10, marginHorizontal: 5}}>
                              <TextInput
                                  style={{...styles.searchInput, fontFamily: "OpenSansRegular"}}
                                  onChangeText={(newText) => setEcoleSearch((e) => ({...e, textEcole: newText}))}
                                  value={ecoleSearch.textEcole}
                              />
                              <TouchableOpacity onPress={() => {
                                  setIsLoading(true);
                                  requestEcole({link:null, text:ecoleSearch.textEcole});
                              }} style={{...styles.btnSearch, backgroundColor:"white",  borderColor : "gray"}}>
                                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: "black"}}>Rechercher</Text>
                              </TouchableOpacity>
                            </View>
                            {(ecoleSearch && ecoleSearch.ecoles && (ecoleSearch.ecoles.length > 0)) ?
                            (
                              <View style={{width: "100%"}}>
                                <FlatList
                                    data={ecoleSearch.ecoles}
                                    renderItem={renderEcoleItem}
                                    keyExtractor={(item) => item.id}
                                />
                                {(ecoleSearch.previous || ecoleSearch.next) && 
                                    <View style={styles.pagination}>
                                        {ecoleSearch.previous ? 
                                            <TouchableOpacity onPress={() => {
                                                setIsLoading(true);
                                                requestEcole({link:ecoleSearch.previous});
                                                }}
                                                style={styles.btnPagination}>
                                                    <Ionicons name='chevron-back-outline' color='gray' size={20} />
                                                    <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>Précédent</Text>
                                            </TouchableOpacity>: <View></View>
                                        }
                                        {ecoleSearch.next ? 
                                            <TouchableOpacity onPress={() => {
                                                setIsLoading(true);
                                                requestEcole({link:ecoleSearch.next});
                                                }}
                                                style={styles.btnPagination}>
                                                    <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>Suivant</Text>
                                                    <Ionicons name="chevron-forward-outline" color="gray" size={20} />
                                            </TouchableOpacity>: <View></View>
                                        }
                                    </View>
                                }
                              </View>
                            )
                            : <View style={{justifyContent: "center", alignItems: "center", marginVertical: 10}}>
                                  <Text style = {{...styles.normalText, fontFamily: "OpenSansRegular"}}> 
                                      Aucune résultat disponible
                                  </Text>    
                              </View>
                            }

                            {ecoleSearch.ecoles && (
                              <TouchableOpacity onPress={() => {
                                  setIsAddEcoleModalVisible(true);
                                  setIsEcoleModalVisible(false);
                                }}
                                style={{padding: 5, alignSelf: "center", flexDirection: "column", alignItems:"center"}}>
                                    <Ionicons name="add-circle" color={blue} size={40} />
                                    <Text style={{...styles.smallText, fontFamily: "OpenSansRegular"}}>Nouvelle école</Text>
                              </TouchableOpacity>
                            )}
                      </View>
                    }

                </View>
                </ScrollView>
              </View>
            </View>
            </Modal>
          </View>
      }

      {isAddEcoleModalVisible && 
          
          <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <Modal 
              visible={isAddEcoleModalVisible} 
              onRequestClose = {() => {
                setIsAddEcoleModalVisible(false);
                setIsEcoleModalVisible(true);
                setEcoleSearch((e) => ({
                  ...e,
                  newEcoleProposition: null
                }));
              }}
              animationType="slide"
              transparent={true}
            >
            <View style={{...styles.centeredModalView, backgroundColor: "rgba(0,0,0,0.3)"}}>
              <View style={styles.containerModalView}>
                <ScrollView>
                <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                  <Text style={{fontSize: 18, fontFamily: "OpenSansBold", flex: 1}}>
                    {" Nouvelle école"}
                  </Text>
                  <TouchableOpacity onPress={() => {
                    setIsAddEcoleModalVisible(false);
                    setIsEcoleModalVisible(true);
                    setEcoleSearch((e) => ({
                      ...e,
                      newEcoleProposition: null
                    }));
                  }} 
                  style={{justifyContent: "center", alignItems: "center", padding: 10}}>
                    <Ionicons name='close-outline' color='red' size={40} />
                  </TouchableOpacity>
                </View>
                <View>
                
                    {ecoleSearch.ecoles && (
                    <View style={{ flexDirection: "column", alignItems: "center", justifyContent: "center", marginVertical: 10, marginHorizontal: 5 }}>
                        <Text style={{...styles.consigne, fontFamily: "OpenSansBoldItalic"}}>Si l'école recherchée n'existe pas encore vous pouvez proposer sa création à Ecolux</Text>
                        
                        <View style={styles.section}>
                            <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Nom Ecole</Text>
                            <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={(newText) => setEcoleSearch((e) => ({
                                ...e,
                                newEcoleProposition: {
                                    ...(e.newEcoleProposition),
                                    nom: newText
                                }
                            }))} value={(ecoleSearch.newEcoleProposition && ecoleSearch.newEcoleProposition.nom) || ""}/>
                        </View>

                        <View style={styles.section}>
                            <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Autres appellations</Text>
                            <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={(newText) => setEcoleSearch((e) => ({
                                ...e,
                                newEcoleProposition: {
                                    ...(e.newEcoleProposition),
                                    aliases: newText
                                }
                            }))} value={(ecoleSearch.newEcoleProposition && ecoleSearch.newEcoleProposition.aliases) || ""}/>
                        </View>

                        <View style={styles.section}>
                            <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Plus d'infos</Text>
                            <TextInput style={{...styles.sectionField, height: 300, fontFamily: "OpenSansRegular"}} multiline={true} 
                            onChangeText={(newText) => setEcoleSearch((e) => ({
                                ...e,
                                newEcoleProposition: {
                                    ...(e.newEcoleProposition),
                                    description: newText
                                }
                            }))} value={(ecoleSearch.newEcoleProposition && ecoleSearch.newEcoleProposition.description) || ""}/>
                        </View>

                        <LocaliteSelection localiteSearch={localiteSearch} setLocaliteSearch={setLocaliteSearch}/>

                        <View style={{flexDirection: "row", justifyContent: "center"}}>
                            <TouchableOpacity
                                onPress={() => {
                                    if (ecoleSearch.newEcoleProposition && ecoleSearch.newEcoleProposition.nom 
                                        && localiteSearch && localiteSearch.localite && localiteSearch.localite.id) {
                                        setIsAddEcoleModalVisible(false);
                                        setEcoleSearch((e) => ({
                                            ...e,
                                            newEcoleProposition: {
                                              ...(e.newEcoleProposition),
                                              localite: (localiteSearch && localiteSearch.localite) || null
                                            },
                                            error: false,
                                            errorMessage: ""
                                        }));
                                    }else{
                                      Alert.alert('Infos incomplètes', "Veuillez préciser au moins le nom et la localité de l'école que vous voulez proposer à Ecolux");
                                    }
                                  }}
                                style={styles.btn}
                            >
                                <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                                    Ajouter une école
                                </Text>
                            </TouchableOpacity>
                        </View>

                    </View>
                )}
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
    container: {
      flexDirection: 'column',
      backgroundColor: lightBlue,
      width: '96%',
      borderRadius: 10,
      marginHorizontal: '3%',
      marginTop: 30,
      marginBottom: 100,
      paddingHorizontal: '2%',
      paddingTop: 10,
      alignItems: 'center',
      borderWidth: 1
    },
    header: {
      fontWeight: "bold",
      fontSize: 22,
      alignSelf: 'flex-start',
      marginLeft: 10,
      marginVertical: 10,
    },
    header2: {
      fontWeight: "bold",
      fontSize: 21,
    },
    texte: {
      fontSize: 18
    },
    section: {
      marginTop: 20,
      width: '100%'
    },
    section2: {
      marginTop: 30,
      width: '100%'
    },
    sectionHeader:{
      fontSize: 20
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
    sectionFieldChoice: {
      width: '100%',
      backgroundColor: 'white',
      borderWidth: 1,
      borderColor: 'black',
      fontSize: 18,
      color: 'black',
      paddingHorizontal: 10,
      marginTop: 10
    },
    btn:{
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 10,
      borderColor: 'black',
      borderWidth: 1,
      flexDirection: "row",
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
    error: {
      fontSize: 14,
      color: 'red'
    },
    normalText: {
     fontSize: 18,
     color: "black"
    },
    smallText: {
     fontSize: 15,
     color: "black"
    },
    consigne: {
      fontSize: 16,
      //fontStyle: "italic",
      textAlign: "center",
      color: 'blue',
    },
    link: {
      fontSize: 16,
      alignSelf: "flex-start",
      textDecorationLine:  'underline',
      color: 'blue',
      paddingLeft: 10,
      marginVertical: 10
    },
    searchInput: {
        borderRadius:6, 
        flex: 1, 
        backgroundColor:"white", 
        padding : 5, 
        borderColor: blue, 
        borderWidth:1, 
        marginRight: 5, 
        fontSize: 18, 
        color: "black"
    },
    btnSearch:{
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 10,
        borderColor: 'black',
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'black',
    },
    containerModalView: {
      flexDirection: 'column',
      backgroundColor: 'white',
      width: '94%',
      borderRadius: 10,
      marginHorizontal: '3%',
      paddingHorizontal: '2%',
      borderWidth: 1
    },
    centeredModalView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    line: {
        flex: 1,
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: blue, 
        borderColor: "black", 
        borderWidth: 1, 
        borderRadius: 10, 
        paddingHorizontal: 5, 
        paddingVertical: 5, 
        marginVertical: 5
    },
    pagination: {
      flexDirection: 'row',
      marginVertical: 15,
      marginHorizontal: 5,
      justifyContent: 'space-between'
    },
    btnPagination: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      borderColor: 'gray',
      borderRadius: 10,
      borderWidth: 1,
      color: 'gray',
      backgroundColor: 'white',
      paddingHorizontal: 10,
      paddingVertical: 5,
      marginHorizontal: 15,
    }
  });

  export default EcoleSelectionAlternative;
  