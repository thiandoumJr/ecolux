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
import { printNomTypeEpreuve, printSearchPath } from "../../navigation/algos";


const TypeEpreuveSelection = ({typeEpreuveSearch, setTypeEpreuveSearch}) => {

  const {userData, setUserData} = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(true);
  const [isTypeEpreuveModalVisible, setIsTypeEpreuveModalVisible] = useState(false);
  const [isAddTypeEpreuveModalVisible, setIsAddTypeEpreuveModalVisible] = useState(false);
  const [activePays, setActivePays] = useState(userData && userData.user && userData.user.pays);
  const [history, setHistory] = useState([]);
  const [searchPath, setSearchPath] = useState([]);
  


  const requestTypeEpreuve = ({link='', id=0, text=''}) => {
    fetch((link ? link : API_SERVER + '/api/epreuves/sous-types-epreuves/?idPays=' + activePays.id + '&idTypeEpreuve=' + id
         + '&textTypeEpreuve=' + (text ? text : '')))
    .then((response) => response.json())
    .then((objectResponse) => {
        console.log("àààààààààààààààààààààààààààààà");
        console.log(objectResponse);
        setTypeEpreuveSearch((t) => ({
          ...t,
          ...objectResponse,
          results: null,
          ...(objectResponse.results)
        }));
        
        setIsLoading(false);
    })
    .catch((error) => console.log(error))
    .finally(() => setIsLoading(false));
  }


  const renderTypeEpreuveItem = ({item}) => (
    <View style={{ flexDirection: "row", justifyContent: "space-around", alignItems: "center" }}>
      <TouchableOpacity onPress={() => {
        setHistory((h) => [...h, typeEpreuveSearch]);
        setSearchPath((sp) => [...sp, item.nom]);

        setIsLoading(true);
        requestTypeEpreuve({link:null, id:item.id});
      }} style={styles.line}>
        <Text style={{...styles.normalText, textAlign: "center", fontFamily: "OpenSansRegular"}}>
          {printNomTypeEpreuve(item)}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity style={{ padding: 5, flexDirection: "column", alignItems: "center", justifyContent: "center" }} 
        onPress={() => {
          setIsTypeEpreuveModalVisible(false);
          setTypeEpreuveSearch((t) => ({
            ...t,
            typeEpreuve: item,
            error: false,
            errorMessage: "",
          }));
        }}>
        <Ionicons name="checkmark-circle-sharp" size={35} color="black"/>
        <Text style={{...styles.smallText, fontSize: 10, fontFamily: "OpenSansRegular"}}>
          Choisir
        </Text>
      </TouchableOpacity>
    </View>
  );
  

  return (
    <View style={{width: "100%"}}>
      <View style={styles.section}>
        <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>
          Quel est le type d'épreuve?
        </Text>
        {!((typeEpreuveSearch.typeEpreuve && typeEpreuveSearch.typeEpreuve.id) || 
        (typeEpreuveSearch.newTypeEpreuveProposition && typeEpreuveSearch.newTypeEpreuveProposition.nom)) ? 
            <TouchableOpacity
                style={{...styles.btn, backgroundColor: green, marginTop: 10}}
                onPress={() => {
                  setIsTypeEpreuveModalVisible(true);
                  if(!typeEpreuveSearch.typesEpreuves){
                    setIsLoading(true);
                    requestTypeEpreuve({link:null});
                  }else{
                    setIsLoading(false);
                  }
                
                }
              }
            >
                <Text style={{...styles.btnText, color: "black", fontFamily: "OpenSansRegular"}}>Choisir</Text>
            </TouchableOpacity>
        : (typeEpreuveSearch.typeEpreuve && typeEpreuveSearch.typeEpreuve.id ?
            <View style={{flexDirection: "row", justifyContent: "space-around", alignItems: "center", marginHorizontal: 10}}>
                <Text style={{...styles.normalText, fontFamily: "OpenSansBold", flex: 1}}>
                    {typeEpreuveSearch.typeEpreuve.nom} <Text style={{...styles.smallText, fontFamily: "OpenSansRegular"}}>{typeEpreuveSearch.typeEpreuve.aliases && 
                    typeEpreuveSearch.typeEpreuve.aliases.trim() && (" (" + typeEpreuveSearch.typeEpreuve.aliases + ")")}</Text>
                </Text>
                <TouchableOpacity onPress={() => {
                  setTypeEpreuveSearch((t) => ({...t, typeEpreuve: null, newTypeEpreuveProposition: null,
                    error: false, errorMessage: ""})
                    );
                }} style={{padding: 5, marginHorizontal: 5}}>
                    <Ionicons name="close-circle" size={35} color={"black"}/>
                </TouchableOpacity>
            </View>
            :
            <View style={{flexDirection: "row", justifyContent: "space-around", alignItems: "center", marginHorizontal: 10}}>
                {typeEpreuveSearch.newTypeEpreuveProposition ?
                    <Text style={{...styles.normalText, fontFamily: "OpenSansBold", flex: 1}}>
                    {typeEpreuveSearch.newTypeEpreuveProposition.nom} <Text style={{...styles.smallText, fontFamily: "OpenSansRegular"}}>{typeEpreuveSearch.newTypeEpreuveProposition.aliases && 
                    typeEpreuveSearch.newTypeEpreuveProposition.aliases.trim() && (" (" + typeEpreuveSearch.newTypeEpreuveProposition.aliases + ")")}</Text>
                    </Text>
                    : <Text style={{...styles.normalText, fontFamily: "OpenSansBold", flex: 1}}>inconnue</Text>
                }
                <TouchableOpacity onPress={() => {
                  setTypeEpreuveSearch((t) => ({...t, typeEpreuve: null, newTypeEpreuveProposition: null,
                    error: false, errorMessage: ""})
                    );
                }} style={{padding: 5}}>
                    <Ionicons name="close-circle" size={35} color={"black"}/>
                </TouchableOpacity>
            </View>
        )}
        {(typeEpreuveSearch && typeEpreuveSearch.error)?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{typeEpreuveSearch.errorMessage}</Text>):''}
      </View>

      {isTypeEpreuveModalVisible && 
          
          <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <Modal 
              visible={isTypeEpreuveModalVisible} 
              onRequestClose = {() => setIsTypeEpreuveModalVisible(false)}
              animationType="slide"
              transparent={true}
            >
            <View style={{...styles.centeredModalView, backgroundColor: "rgba(0,0,0,0.3)"}}>
              <View style={styles.containerModalView}>
                <ScrollView>
                <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                  <Text style={{fontSize:18, fontFamily: "OpenSansBold"}}>
                    {" Indiquez le type d'épreuve"}
                  </Text>
                  <TouchableOpacity onPress={() => setIsTypeEpreuveModalVisible(false)} 
                  style={{justifyContent: "center", alignItems: "center", padding: 10}}>
                    <Ionicons name='close-outline' color='red' size={40} />
                  </TouchableOpacity>
                </View>
                <View>
                    <Text style={{...styles.consigne, fontFamily: "OpenSansMediumItalic"}}>Indiquez le en cliquant sur le bouton choisir <Ionicons name="checkmark-circle-sharp" size={25} color="black" /> correspondant Oubien parcourez en cliquant sur le type d'épreuve.</Text>


                    {isLoading ?
                        <ActivityIndicator style={{marginVertical: 20, alignSelf: "center"}} />
                      :
                      <View style={{width: "100%"}}>
                            {(searchPath && (searchPath.length > 0)) &&
                                <Text style={{...styles.link, fontFamily: "OpenSansRegular"}}>
                                    {printSearchPath(searchPath)}
                                </Text>
                            }
                            {history && (history.length> 0) &&
                                <TouchableOpacity onPress={() => {
                                        setHistory((h) => {
                                            let prev = h.slice(0,-1); 
                                            setTypeEpreuveSearch((t) => h[h.length - 1]);
                                            return prev;
                                        });

                                        setSearchPath((sp) => sp.slice(0, -1));
                                    }}
                                        style={styles.btn}
                                    >
                                    <Ionicons name="arrow-back-outline" color={blue} size={30}/>
                                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}> Retour</Text>
                                </TouchableOpacity>    

                            }

                            <View style= {{flexDirection: "row", justifyContent: "space-around", alignItems: "center", marginVertical: 10, marginHorizontal: 5}}>
                              <TextInput
                                  style={{...styles.searchInput, fontFamily: "OpenSansRegular"}}
                                  onChangeText={(newText) => setTypeEpreuveSearch((t) => ({...t, textTypeEpreuve: newText}))}
                                  value={typeEpreuveSearch.textTypeEpreuve}
                              />
                              <TouchableOpacity onPress={() => {
                                  setIsLoading(true);
                                  requestTypeEpreuve({link:null, id:typeEpreuveSearch.idTypeEpreuve, text:typeEpreuveSearch.textTypeEpreuve});
                              }} style={{...styles.btnSearch, backgroundColor:"white",  borderColor : "gray"}}>
                                  <Text style={{...styles.btnText, color: "black", fontFamily: "OpenSansRegular"}}>Rechercher</Text>
                              </TouchableOpacity>
                            </View>
                            {(typeEpreuveSearch && typeEpreuveSearch.typesEpreuves && (typeEpreuveSearch.typesEpreuves.length > 0)) ?
                            (
                              <View style={{width: "100%"}}>
                                <FlatList
                                    data={typeEpreuveSearch.typesEpreuves}
                                    renderItem={renderTypeEpreuveItem}
                                    keyExtractor={(item) => item.id}
                                />
                                {(typeEpreuveSearch.previous || typeEpreuveSearch.next) && 
                                    <View style={styles.pagination}>
                                        {typeEpreuveSearch.previous ? 
                                            <TouchableOpacity onPress={() => {
                                                setIsLoading(true);
                                                requestTypeEpreuve({link:typeEpreuveSearch.previous});
                                                }}
                                                style={styles.btnPagination}>
                                                    <Ionicons name='chevron-back-outline' color='gray' size={20} />
                                                    <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>Précédent</Text>
                                            </TouchableOpacity>: <View></View>
                                        }
                                        {typeEpreuveSearch.next ? 
                                            <TouchableOpacity onPress={() => {
                                                setIsLoading(true);
                                                requestTypeEpreuve({link:typeEpreuveSearch.next});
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

                            {typeEpreuveSearch.typesEpreuves && (
                              <TouchableOpacity onPress={() => {
                                  setIsAddTypeEpreuveModalVisible(true);
                                  setIsTypeEpreuveModalVisible(false);
                                  setTypeEpreuveSearch((t) => {
                                    console.log("yyyyyyyyyyyyrrrrrrrrrrrrrrrrrrrr");
                                    console.log(t);
                                    return {
                                      ...t,
                                      newTypeEpreuveProposition: {
                                        typeEpreuveParent: ((t.typeEpreuveParent && t.typeEpreuveParent.id) ? {...(t.typeEpreuveParent)} :
                                         ((t.typeEpreuve && t.typeEpreuve.id) ? {...(t.typeEpreuve)} : null))
                                      }
                                    }
                                  });
                                }}
                                style={{padding: 5, alignSelf: "center", flexDirection: "column", alignItems:"center"}}>
                                    <Ionicons name="add-circle" color={blue} size={40} />
                                    <Text style={{...styles.smallText, fontFamily: "OpenSansRegular"}}>Nouveau</Text>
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

      {isAddTypeEpreuveModalVisible && 
          
          <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <Modal 
              visible={isAddTypeEpreuveModalVisible} 
              onRequestClose = {() => {
                setIsAddTypeEpreuveModalVisible(false);
                setIsTypeEpreuveModalVisible(true);
                setTypeEpreuveSearch((t) => ({
                  ...t,
                  newTypeEpreuveProposition: null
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
                    {" Nouveau type d'épreuve"}
                  </Text>
                  <TouchableOpacity onPress={() => {
                    setIsAddTypeEpreuveModalVisible(false);
                    setIsTypeEpreuveModalVisible(true);
                    setTypeEpreuveSearch((t) => ({
                      ...t,
                      newTypeEpreuveProposition: null
                    }));
                  }} 
                  style={{justifyContent: "center", alignItems: "center", padding: 10}}>
                    <Ionicons name='close-outline' color='red' size={40} />
                  </TouchableOpacity>
                </View>
                <View>
                
                    {typeEpreuveSearch.typesEpreuves && (
                    <View style={{ flexDirection: "column", alignItems: "center", justifyContent: "center", marginVertical: 10, marginHorizontal: 5 }}>
                        <Text style={{...styles.consigne, fontFamily: "OpenSansBold"}}>Si le type d'épreuve recherché {typeEpreuveSearch.typeEpreuveParent ? "dans " + typeEpreuveSearch.typeEpreuveParent.nom + " ": ""}n'existe pas encore vous pouvez proposer sa création à Ecolux</Text>
                        <View style={styles.section}>
                            <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Section: <Text style={{...styles.normalText, fontFamily: "OpenSansBold"}}>
                              {typeEpreuveSearch.typeEpreuveParent ? typeEpreuveSearch.typeEpreuveParent.nom: "Aucune"}</Text>
                            </Text>
                        </View>
                        
                        <View style={styles.section}>
                            <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Nom type d'épreuve</Text>
                            <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={(newText) => setTypeEpreuveSearch((t) => ({
                                ...t,
                                newTypeEpreuveProposition: {
                                    ...(t.newTypeEpreuveProposition),
                                    nom: newText
                                }
                            }))} value={(typeEpreuveSearch.newTypeEpreuveProposition && typeEpreuveSearch.newTypeEpreuveProposition.nom) || ""}/>
                        </View>
                        <View style={styles.section}>
                            <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Autres appellations</Text>
                            <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={(newText) => setTypeEpreuveSearch((t) => ({
                                ...t,
                                newTypeEpreuveProposition: {
                                    ...(t.newTypeEpreuveProposition),
                                    aliases: newText
                                }
                            }))} value={(typeEpreuveSearch.newTypeEpreuveProposition && typeEpreuveSearch.newTypeEpreuveProposition.aliases) || ""}/>
                        </View>
                        <View style={styles.section}>
                            <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Description</Text>
                            <TextInput style={{...styles.sectionField, height: 300, fontFamily: "OpenSansRegular"}} multiline={true} 
                            onChangeText={(newText) => setTypeEpreuveSearch((t) => ({
                                ...t,
                                newTypeEpreuveProposition: {
                                    ...(t.newTypeEpreuveProposition),
                                    description: newText
                                }
                            }))} value={(typeEpreuveSearch.newTypeEpreuveProposition && typeEpreuveSearch.newTypeEpreuveProposition.description) || ""}/>
                        </View>

                        <View style={{flexDirection: "row", justifyContent: "center"}}>
                            <TouchableOpacity
                                onPress={() => {
                                    if (typeEpreuveSearch.newTypeEpreuveProposition && typeEpreuveSearch.newTypeEpreuveProposition.nom 
                                        && typeEpreuveSearch.newTypeEpreuveProposition.description) {
                                        setIsAddTypeEpreuveModalVisible(false);
                                        setTypeEpreuveSearch((t) => ({
                                            ...t,
                                            error: false,
                                            errorMessage: ""
                                        }));
                                    }else{
                                      Alert.alert('Infos incomplètes', "Veuillez préciser au moins le nom et la description du type d'épreuve que vous voulez proposer à Ecolux");
                                    }
                                  }}
                                style={styles.btn}
                            >
                                <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                                    Ajouter type épreuve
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
      //fontWeight: "800",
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
      marginBottom: 15,
    }
  });

  export default TypeEpreuveSelection;
  