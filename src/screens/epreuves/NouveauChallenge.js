import { AntDesign, Ionicons } from "@expo/vector-icons";
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { API_SERVER, blue, gray, lightBlue, statusRank, studentSpeeches } from "../../../assets/constants";
import { AuthContext } from "../../navigation";
import { saveChallenges, saveIdChallenge } from "../../navigation/UserData";
import { chooseRandomlyFromTextList, printLocaliteEcole, printMatieresSelected, printNiveaux, printNomTypeEpreuve, printSearchPath } from "../../navigation/algos";


const NouveauChallenge = ({navigation}) => {
    const {userData, setUserData, updateUserData, challenges, setChallenges, updateChallenges} = useContext(AuthContext);
    const [isLoading, setIsLoading] = useState(true);
    const [history, setHistory] = useState([]);
    const [activeSet, setActiveSet] = useState({});
    const [activePays, setactivePays] = useState((userData && userData.user && userData.user.pays && userData.user.pays.id) ? userData.user.pays : null);
    const [searchPath, setSearchPath] = useState([]);

    const [addEpreuvePreparation, setAddEpreuvePreparation] = useState({});
    const [historyAddEpreuvePreparation, setHistoryAddEpreuvePreparation] = useState([]);

    useEffect(() => {
        if (activePays && activePays.id) {
          requestNextData({link :'', idPays:activePays.id});
        }
        else {
          setIsLoading(false);
          Alert.alert("Oups! Service indisponible!");
        }
      }, []);


    useEffect(() => {
            try {
                if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                  let text = chooseRandomlyFromTextList(studentSpeeches["documents"])?.trim();
                  console.log(text);
                  if (text) {
                    Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                  }
                }  
            } catch (error) {
                console.log(error);
            }
          
        }, []
    );


      
      const requestNextData = async ({link = '', idPays = 0, idTypeEpreuve = 0, idEcole = 0
        , textTypeEpreuve = '', textEcole = '', idNiveau=0, idMatiere=0, annee=''}) => {
          fetch((link && link.trim()) ? link : (API_SERVER + '/api/epreuves/nouveau/?idPays=' + idPays + '&idTypeEpreuve=' + idTypeEpreuve
             + '&idEcole=' + idEcole + '&textTypeEpreuve=' + textTypeEpreuve + '&textEcole=' + textEcole
             + '&idNiveau=' + idNiveau + '&idMatiere=' + idMatiere + '&annee=' + annee)
            ,
            {
              method: "GET",
              headers: {
                "Content-Type": "application/json",
                "Authorization" : "Token " + userData.token
              }
            }
          )
          .then((response) => response.json())
          .then((objectResponse) => {
              let data = null;
              if (objectResponse && objectResponse.results) {
                  data = {
                      ...objectResponse.results,
                      previousPage: objectResponse.previous,
                      nextPage: objectResponse.next
                  };
              } else {
                  data = { ...objectResponse };
              }

              
              setActiveSet({ ...data });

              if (data.niveaux) {
                let resultData = [];
                for (let i = 0; i < data.niveaux.length; i++) {
                    let niveau = data.niveaux[i];
                    let idNiveau = (niveau && niveau.id) || 0;
                    let val = (niveau && niveau.nom) || "inconnu";
            
                    resultData.push({ id: idNiveau, value: val });
                }
            
                setActiveSet((a) => {
                    return { ...a, resultData: resultData, filteredData: [...resultData]};
                });
            } else if (data.matieres) {
                setActiveSet((a) => {
                    return { ...a, resultData: data.matieres.map((mat) => ({ id: mat.id, value: mat.nom }))
                        , filteredData: data.matieres.map((mat) => ({ id: mat.id, value: mat.nom })) 
                    };
                });
            } else if (data.annees) {
                setActiveSet((a) => ({...a, resultData: a.annees, filteredData: a.annees}));
            }
            /* If this doesn’t work, try to define the same only inside the setActiveSet() */
      
            setIsLoading(false);
          })
          .catch((error) => {
              setIsLoading(false);
              
              console.log(error);
          });
      }
      
      const renderEpreuves = ({ item }) => (item && item.documents && item.documents.length > 0) 
                ? (<TouchableOpacity onPress={() => {
                                    console.log(item.documents);

                                    try {
                                        if ((item && item.titre && item.titre.trim()) || (item && item.type_epreuve && item.type_epreuve.nom && item.type_epreuve.nom.trim() && item.numero)) {
                                            Speech.speak((item && item.titre && item.titre.trim()) || (item && item.type_epreuve && item.type_epreuve.nom && item.type_epreuve.nom.trim() && item.numero && (item.type_epreuve.nom.trim() + " " + item.numero))
                                            , {"language": "fr-FR", rate: 1, pitch: 1, volume: 2}); 
                                        }
                                    } catch (error) {
                                        console.log(error);
                                    }
                                    
                                    navigation.navigate('challenge_scene', { challenge: item });
                                }}
                                    style={{
                                            width: "100%",
                                            paddingVertical: 10,
                                            paddingHorizontal: 5,
                                            flexDirection: "column",
                                            justifyContent: "space-around",
                                            alignItems: "center",
                                            borderWidth: 1,
                                            borderRadius: 10,
                                            marginVertical: 10
                                        }}
                    >
                      {item.documents[0].pdf ? (
                              <Image 
                                  source={require("../../../assets/pdf.png")} 
                                  style={{ height: 128, width: 128 }} 
                                  resizeMode="contain"
                              />
                          ) : (
                              item.documents[0].image ?
                                  <Image 
                                      source={{ uri: item.documents[0].image }} 
                                      style={styles.image} 
                                      resizeMode="cover" 
                                  />
                                  : 
                                  <Image source={require('../../../assets/file.png')} style={styles.image} resizeMode="contain" />
                              )
                      }
                      <Text style={{...styles.normalText, fontFamily: "OpenSansMedium", textAlign: "center", marginTop: 10}}>
                          {item.type_epreuve ? item.type_epreuve.nom + ' ' + item.numero + ' ' + printMatieresSelected(item.matieres) : ""}
                      </Text>
                      <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", textAlign: "center"}}>
                          {printNiveaux(item.niveaux) + ' ' + item.annee_scolaire}
                      </Text>
                      <TouchableOpacity style={styles.btn} 
                        onPress={() => 
                                {
                                    try {
                                        Speech.speak("Nouveau challenge en cours"
                                        , {"language": "fr-FR", rate: 1, pitch: 1, volume: 2}); 
                                    
                                    } catch (error) {
                                        console.log(error);
                                    }

                                    if (saveChallenges({onGoing: item})) {
                                        console.log("wwwwwwwwwwwwwwwwwwweeeeeeeeeeeeeeeeeeeeeeeeee");
                                        updateChallenges({onGoing: item});
                                        navigation.navigate('challenge_welcome');
                                    }else{
                                        saveIdChallenge((item && item.id) || 0);
                                        saveChallenges(null);
                                        console.log("qqqqqqqqqqqqqqqqqqqqqrrrrrrrrrrrrrrrrrrrrrrrrr");
                                        updateChallenges({onGoing: item});
                                        navigation.navigate('challenge_welcome');
                                    }
                                }
                            }
                        >
                            <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                                Challenger
                            </Text>
                       </TouchableOpacity>
                    </TouchableOpacity>)
            : "";


    const renderItem = ({ item }) =>
        (
        <TouchableOpacity 
                onPress={() => {
                    setIsLoading(true);

                    try {
                        if ((item && item.titre && item.titre.trim()) || (item && item.nom && item.nom.trim())) {
                          Speech.speak((item && item.titre && item.titre.trim()) || (item && item.nom && item.nom.trim())
                          , {"language": "fr-FR", rate: 1, pitch: 1, volume: 2}); 
                        }
                    } catch (error) {
                      console.log(error);
                    }

              
                    if (activeSet.types_epreuves) {
                      requestNextData({link : '', idPays:activePays.id, idTypeEpreuve:item.id
                        , idNiveau:(activeSet.idNiveau || 0), idEcole:(activeSet.idEcole || 0)
                      });
                      setAddEpreuvePreparation((a) => {
                            let obj = {...a, typeEpreuve: item};
                            if(!item.est_pour_eleves_dune_seule_ecole){
                                obj = {...obj, ecole: null };
                            }
                            return obj;
                      });

                    } else if (activeSet.ecoles) {
                      requestNextData({link : '', idPays:activePays.id
                        , idTypeEpreuve:(activeSet.idTypeEpreuve || 0), idEcole:item.id });
                      setAddEpreuvePreparation((a) => ({...a, ecole: item}));
                    } else {
                      setIsLoading(false);
                      Alert.alert("Impossible", "Impossible de traiter la requête !");
                      return null;
                    }
    
                    setHistory((h) => {
                            let next = [...h, activeSet];
                            console.log(next);
                            return next;
                    });

                    setHistoryAddEpreuvePreparation((h) => {
                        let next = [...h, addEpreuvePreparation];
                        //console.log(next);
                        return next;
                    });

                    setSearchPath((sp) => [...sp, item.nom]);
                  }}

                style={styles.line}
        >
            {activeSet.types_epreuves
                ? 
                    <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", textAlign: "center"}}>
                        {printNomTypeEpreuve(item)}
                    </Text>
                :
                (activeSet.ecoles ?             
                    <View style={{flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", textAlign: "center"}}>{item.nom}</Text>
                        <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", textAlign: "center"}}>({printLocaliteEcole(item)})</Text>
                    </View>
                    : ""
                )
            }
        </TouchableOpacity>
    );
                            
    const renderData = ({ item }) => 
        (<TouchableOpacity 
            onPress={() => {
                setIsLoading(true);

                try {

                    if (item || item.value) {
                        let text = ((item && item.id) ? item.value : item);

                        let regex = new RegExp("(\s)*([0-9]{4})(\s)*-(\s)*([0-9]{4})(\s)*");
                        if (text && text.match(regex)){
                            text = text.replace(/\s/g,"");
                            text = text.replace(/-/g," ");
                        }
                        Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2}); 
                    }
                } catch (error) {
                  console.log(error);
                }


                if (activeSet.niveaux) {
                    requestNextData({link : '', idPays:activePays.id, idTypeEpreuve:(activeSet.idTypeEpreuve || 0)
                        , idEcole:(activeSet.idEcole || 0)
                        , textTypeEpreuve:(activeSet.textTypeEpreuve || ''), textEcole:(activeSet.textEcole || '')
                        , idNiveau:(item.id ? item.id : item)});
                } else if (activeSet.matieres) {
                    requestNextData({link: '', idPays:activePays.id, idTypeEpreuve:(activeSet.idTypeEpreuve || 0)
                        , idEcole:(activeSet.idEcole || 0)
                        , textTypeEpreuve:(activeSet.textTypeEpreuve || ''), textEcole:(activeSet.textEcole || '')
                        , idNiveau:activeSet.idNiveau
                        , idMatiere:(item.id ? item.id : item)});
                }
                else if (activeSet.annees) {
                    requestNextData({link : '', idPays:activePays.id, idTypeEpreuve:(activeSet.idTypeEpreuve || 0)
                        , idEcole:(activeSet.idEcole || 0)
                        , textTypeEpreuve:(activeSet.textTypeEpreuve || ''), textEcole:(activeSet.textEcole || '')
                        , idNiveau:activeSet.idNiveau
                        , idMatiere:activeSet.idMatiere, annee:item});
                } else {
                    return null;
                }
                
                console.log("rrrrrrrrrrrreeeeeeeeeeeeeeeeeeeeee");
                console.log(item);

                setHistory((h) => {
                    let next = [...h, activeSet];
                    console.log(next);
                    return next;
                });


                setHistoryAddEpreuvePreparation((h) => {
                        let next = [...h, addEpreuvePreparation];
                        //console.log(next);
                        return next;
                    });

                setSearchPath((sp) => [...sp, item.id ? item.value : item]);
                                      
            }}  style={styles.line}>
            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>{(item && item.id) ? item.value : item}</Text>
        </TouchableOpacity>
        );

                                      

    return(
        <View>
            <View style={{backgroundColor: blue, width: "100%"}}>
                <View style={{flexDirection: "row", alignItems: "center", justifyContent: "flex-start", marginHorizontal: 10}}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                    >
                        <AntDesign name="left" size={40} color="black" />
                    </TouchableOpacity>
                    <Text style={{...styles.title, fontFamily: "OpenSansBold"}}>Nouveau Challenge</Text>
                </View>
            </View>

            <ScrollView>
                {isLoading  ?
                    <ActivityIndicator style={{marginTop: 10, alignSelf: "center"}} />
                :
                <View style= {{flexDirection:"column", marginTop: 10, marginHorizontal: 10, marginBottom: 50}} >
                    <Text style= {{...styles.consigne, fontSize: 18, fontFamily: "OpenSansBold", alignSelf: "flex-start", marginVertical: 10}}>
                        Choisissez votre nouveau Challenge
                    </Text>
                    {(searchPath && (searchPath.length > 0)) &&
                        <Text style={{...styles.link, fontFamily: "OpenSansRegular"}}>
                            {printSearchPath(searchPath)}
                        </Text>
                    }
                    {history && (history.length> 0) &&
                        <TouchableOpacity onPress={() => {
                                setHistory((h) => {
                                    let prev = h.slice(0,-1); 
                                    setActiveSet((a) => h[h.length - 1]);
                                    return prev;
                                });

                                setHistoryAddEpreuvePreparation((h) => {
                                    let prev = h.slice(0,-1); 
                                    setAddEpreuvePreparation((a) => h[h.length - 1]);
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
                    {
                        (activeSet && (activeSet.types_epreuves || activeSet.ecoles)) ?
                        (
                            <View style={{flexDirection: "column"}}>
                                {history && (history.length> 0) &&
                                <View style= {{flexDirection: "row", justifyContent: "space-around", alignItems: "center", marginVertical: 10, marginHorizontal: 5}}>
                                    <TextInput style={{...styles.searchInput, fontFamily: "OpenSansRegular"}}
                                        onChangeText = {(newText) => 
                                            setActiveSet((a) => {
                                                if (a.types_epreuves) {
                                                    return{...a, textTypeEpreuve: newText};
                                                } else if (a.ecoles) {
                                                    return{...a, textEcole: newText};
                                                } else {
                                                    return{...a};
                                                }
                                            })
                                        }
                                        value = {(activeSet.types_epreuves ? activeSet.textTypeEpreuve: activeSet.textEcole)}
                                    />
                                    <TouchableOpacity onPress = {() => requestNextData({link : '', idPays : activePays.id, idTypeEpreuve : (activeSet.idTypeEpreuve || 0)
                                    , idEcole : (activeSet.idEcole || 0), textTypeEpreuve : activeSet.textTypeEpreuve, textEcole : activeSet.textEcole})}
                                        style = {{...styles.btnSearch, backgroundColor:"white",  borderColor : "gray"}}>
                                        <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
                                            Rechercher
                                        </Text>
                                    </TouchableOpacity> 
                                </View>
                                }
                                
                                {((activeSet.types_epreuves && activeSet.types_epreuves.length > 0) || (activeSet.ecoles && activeSet.ecoles.length > 0)
                                ? 
                                    <View style={{flexDirection: "column", width: "100%"}}>
                                        <FlatList style={{width: "100%"}}
                                            data={activeSet.types_epreuves ? activeSet.types_epreuves : activeSet.ecoles}
                                            renderItem={renderItem} 
                                            keyExtractor={(item) => item.id} 
                                        />

                                        {userData && userData.user && userData.user.statut && ((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT)) && 
                                            <TouchableOpacity
                                              style={{padding: 10, borderRadius: 70, margin: 10, alignSelf: "center"
                                                , flexDirection: "column", alignItems: "center", justifyContent: "center"
                                                , borderColor: "black", borderWidth: 1, backgroundColor: gray
                                              }}
                                              onPress={() => navigation.navigate('prop_epreuve1', {addEpreuvePreparation: addEpreuvePreparation})}
                                            >
                                              <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 10}}>
                                                <Image source={require('../../../assets/document.png')} style={{height: 60, width: 60}} />
                                                <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: "black"}}>Ajouter un document</Text>
                                              </View>
                                            </TouchableOpacity>
                                        } 
                                    </View> 
                                :
                                    <View style={{flexDirection: "column", marginVertical: 10, marginHorizontal: 5}}>
                                        <View style={{...styles.pack}}>
                                            <Text style = {{...styles.normalText, fontFamily: "OpenSansRegular", textAlign: "center"}}> 
                                                Aucune épreuve disponible {searchPath && (searchPath.length>0) && ("pour " + searchPath[searchPath.length - 1])}
                                            </Text>

                                            {userData && userData.user && userData.user.statut && ((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT)) && 
                                                <TouchableOpacity
                                                    style={{padding: 10, borderRadius: 70, margin: 10, alignSelf: "center"
                                                        , flexDirection: "column", alignItems: "center", justifyContent: "center"
                                                        , borderColor: "black", borderWidth: 1, backgroundColor: gray
                                                    }}
                                                    onPress={() => navigation.navigate('prop_epreuve1', {addEpreuvePreparation: addEpreuvePreparation})}
                                                    >
                                                    <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 10}}>
                                                        <Image source={require('../../../assets/document.png')} style={{height: 60, width: 60}} />
                                                        <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: "black"}}>Ajouter un document</Text>
                                                    </View>
                                                </TouchableOpacity>
                                            }   
                                        </View>      
                                    </View>
                                )}
                                
                                {(activeSet.previousPage || activeSet.nextPage) && 
                                    <View style={styles.pagination}>
                                        {activeSet.previousPage ? 
                                            <TouchableOpacity onPress={() => {
                                            setIsLoading(true);
                                            requestNextData({link:activeSet.previousPage});
                                            }}
                                            style={styles.btnPagination}>
                                                <Ionicons name='chevron-back-outline' color='gray' size={20} />
                                                <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>Précédent</Text>
                                            </TouchableOpacity>: <View></View>
                                        }
                                        {activeSet.nextPage ? 
                                            <TouchableOpacity onPress={() => {
                                            setIsLoading(true);
                                            requestNextData({link:activeSet.nextPage});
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
                    :
                        ((activeSet && ((activeSet.niveaux && (activeSet.niveaux.length > 0)) || (activeSet.matieres && (activeSet.matieres.length > 0)) || (activeSet.annees && (activeSet.annees.length > 0)))) 
                        ?   
                            <View style= {{flexDirection:"column", marginTop:10, alignItems:"center", width: "100%"}}> 
                                <TextInput style={{fontFamily: "OpenSansRegular", borderRadius:6, width:"50%", backgroundColor:"white", padding:5, borderColor:blue, borderWidth:1, marginBottom: 10}}
                                    onChangeText = {(newText) => setActiveSet((a) => ({...a, textSearch: newText,
                                        filteredData: a.resultData && a.resultData.filter((item) => (item && item.id && item.value) ? item.value.toLowerCase().includes(newText.toLowerCase()) : (item ? item.toLowerCase().includes(newText.toLowerCase()) : false))
                                                                }))
                                                    }
                                    value = {activeSet.textSearch}
                                    placeholder= {"Rechercher ..."} 
                                />
                                
                                <FlatList data = {activeSet.filteredData} style={{width: "100%"}}
                                    renderItem = {renderData}
                                    keyExtractor = {(item)=> (item.id ? item.id : item)} 
                                />

                                {userData && userData.user && userData.user.statut && ((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT)) && 
                                    <TouchableOpacity
                                      style={{padding: 10, borderRadius: 70, margin: 10, alignSelf: "center"
                                        , flexDirection: "column", alignItems: "center", justifyContent: "center"
                                        , borderColor: "black", borderWidth: 1, backgroundColor: gray
                                      }}
                                      onPress={() => navigation.navigate('prop_epreuve1', {addEpreuvePreparation: addEpreuvePreparation})}
                                    >
                                      <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 10}}>
                                        <Image source={require('../../../assets/document.png')} style={{height: 60, width: 60}} />
                                        <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: "black"}}>Ajouter un document</Text>
                                      </View>
                                    </TouchableOpacity>
                                } 

                            </View>
                        : 
                            ((activeSet && activeSet.epreuves && activeSet.epreuves.length > 0) 
                                ? 
                                <View style={{flexDirection: "column", width: "100%"}}>
                                        <FlatList style={{width: "100%"}} 
                                            data = {activeSet.epreuves}
                                            renderItem = {renderEpreuves}
                                            keyExtractor = {(item)=> item.id} 
                                        />

                                        {userData && userData.user && userData.user.statut && ((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT)) && 
                                            <TouchableOpacity
                                              style={{padding: 10, borderRadius: 70, margin: 10, alignSelf: "center"
                                                , flexDirection: "column", alignItems: "center", justifyContent: "center"
                                                , borderColor: "black", borderWidth: 1, backgroundColor: gray
                                              }}
                                              onPress={() => navigation.navigate('prop_epreuve1', {addEpreuvePreparation: addEpreuvePreparation})}
                                            >
                                              <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 10}}>
                                                <Image source={require('../../../assets/document.png')} style={{height: 60, width: 60}} />
                                                <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: "black"}}>Ajouter un document</Text>
                                              </View>
                                            </TouchableOpacity>
                                        } 
                                </View>
                                
                                :
                                <View style={{flexDirection: "column", marginVertical: 10, marginHorizontal: 5}}>
                                    <View style={{...styles.pack}}>
                                        <Text style = {{...styles.normalText, fontFamily: "OpenSansRegular", textAlign: "center"}}> 
                                            Aucune épreuve disponible {searchPath && (searchPath.length>0) && ("pour " + searchPath[searchPath.length - 1])}
                                        </Text>

                                        {userData && userData.user && userData.user.statut && ((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT)) && 
                                            <TouchableOpacity
                                              style={{padding: 10, borderRadius: 70, margin: 10, alignSelf: "center"
                                                , flexDirection: "column", alignItems: "center", justifyContent: "center"
                                                , borderColor: "black", borderWidth: 1, backgroundColor: gray
                                              }}
                                              onPress={() => navigation.navigate('prop_epreuve1', {addEpreuvePreparation: addEpreuvePreparation})}
                                            >
                                              <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 10}}>
                                                <Image source={require('../../../assets/document.png')} style={{height: 60, width: 60}} />
                                                <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: "black"}}>Ajouter un document</Text>
                                              </View>
                                            </TouchableOpacity>
                                        } 
                                    </View>      
                                </View>
                            )
                        )
                    }
                    
                    <View style={{marginBottom: 150}}></View>
                </View>
            }
            </ScrollView>
        </View>
);

}


const styles = StyleSheet.create({
    normalText: {
      fontSize: 18,
      color: 'black'
    },
    pack: {
        flexDirection: "column", 
        alignItems: "center", 
        justifyContent: "center",
        margin: 10,
        paddingHorizontal: 5,
        paddingVertical: 10,
        borderRadius: 10,
        borderWidth: 1,
        backgroundColor: lightBlue,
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
    btn:{
      flexDirection: "row",
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 10,
      borderColor: 'black',
      borderWidth: 1,
      backgroundColor: 'black',
      marginTop: 40,
      marginBottom: 20
    },
     btnText:{
      fontSize: 18,
      color: blue
    },
    image: {
        width: 150,
        height: 170
    },
    pagination: {
      flexDirection: 'row',
      marginTop: 10,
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
    },
    title: {
      //fontWeight: "700",
      fontSize: 24,
      color: "black",
      margin: 10,
      alignSelf: "center",
      marginTop: 15
    },
    VAR: {
      fontSize: 15,
      color: 'black',
      //fontStyle: 'italic',
    },
    panel: {
      backgroundColor: 'white',
      borderRadius: 10,
      borderWidth: 1,
      borderColor: 'black',
      width: '95%',
      justifyContent: 'center',
      alignSelf: 'center',
      marginVertical: 10,
      paddingHorizontal: 10,
      paddingBottom: 10
    },
    line: {
        width: "100%", 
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
    link: {
      fontSize: 16,
      alignSelf: "flex-start",
      textDecorationLine:  'underline',
      color: 'blue',
      paddingLeft: 10,
      marginVertical: 10
    },
    consigne: {
      fontSize: 16,
      //fontStyle: "italic",
      textAlign: "center",
      color: 'blue',
    }
  });


export default NouveauChallenge;




