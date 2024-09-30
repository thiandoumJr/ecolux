//import liraries
import { Entypo, Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState, useContext } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View, Alert, Modal,
  Platform
} from "react-native"; 
import { Picker } from "@react-native-picker/picker";
import { API_SERVER, blue, gray, green, seuilGiveHimAChance, maxPropositionParDay, lightBlue, pays } from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";
import StarRating from "../../../components/star/StarRating";
import { AuthContext } from "../../../navigation/index";
import { getCustomJMYDateFormat, printClasse } from "../../../navigation/algos";
import { saveUser } from "../../../navigation/UserData";
import { estimatedDuration, getUserPays } from "../../../navigation/algos";

// create a component
const ListeSolutions = ({ route, navigation }) => {
  const { livre, chapitre, numExo } = route.params;
  const { userData, setUserData, solutions, setSolutions, votes, setVotes, propositionCounter, setPropositionCounter, appVersion, setAppVersion} = useContext(AuthContext);
  const [exo, setExo] = useState(null);
  const [currentUserSolution, setCurrentUserSolution] = useState(null);
  const [isHere, setIsHere] = useState(false);
  const [isLoading, setIsloading] = useState(true); 
  const [selectedOrderingStrategy, setSelectedOrderingStrategy] = useState(1); 
  const [previousPage, setPreviousPage] = useState("");
  const [nextPage, setNextPage] = useState("");
  const [isConfirmationModalVisible, setIsConfirmationModalVisible] = useState(false);
  const [isInfosModalVisible, setIsInfosModalVisible] = useState(false);
  const [isPhotoCouvertureModalVisible, setIsPhotoCouvertureModalVisible] = useState(false);

  useEffect(() => {
    if((!exo) || (!exo.exo)) {
      requestExoAndSolutions(selectedOrderingStrategy);
    }else{
      //console.log(solutions);
      //console.log(votes);
    }
   }, [votes, solutions]
  );


  const updateOrderingStrategy = (value) => {
    setSelectedOrderingStrategy(value);
    setIsloading(true);
    requestExoAndSolutions(value);
  }

    

  const requestExoAndSolutions = async (orderingStrategy) => {
    fetch(API_SERVER + '/api/exos/?chapitre=' + chapitre.id + '&exo=' + numExo + '&orderingStrategy=' + orderingStrategy
    , {
      method: 'GET',
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      }
    })
    .then((response) => response.json())
    .then((objectResponse) => {
      
      if(JSON.stringify(objectResponse).includes("Token non valide")){
        console.log("Token invalide");
        navigation.navigate("logout");
      }

      setExo(objectResponse.results);
      setSolutions(objectResponse.results.solutions);
      setCurrentUserSolution(objectResponse.results.currentUserSolution);
      setNextPage(objectResponse.next);
      setPreviousPage(objectResponse.previous);
      setIsloading(false);

      //update user's data
      if(saveUser(objectResponse.results.user)){
        setUserData((u) => {
          return {...u, user: objectResponse.results.user};
        });
      }

      //update app version infos, DO NOT TOUCH !!
      setAppVersion(objectResponse.results.APP_VERSION_IN_STORE);


      
      if(objectResponse.results && objectResponse.results.solutions) {
        return objectResponse.results.solutions
      }else{
        return null;
      }
    })
    .then((solutions) => {
      requestCurrentUserVotes(solutions);
    })
    .catch((error) => {
      setIsloading(false); 
      console.log(error);
    });
  }

  const requestPaginatedBooks = async (link) => {
    fetch(link
      , {
        method: 'GET',
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Token " + userData.token
        }
      })
    .then((response) => response.json())
    .then((objectResponse) => {
      setExo(objectResponse.results);
      setSolutions(objectResponse.results.solutions);
      setCurrentUserSolution(objectResponse.results.currentUserSolution); 
      setNextPage(objectResponse.next);
      setPreviousPage(objectResponse.previous);
      setIsloading(false);
      
      if(objectResponse.results && objectResponse.results.solutions) {
        return objectResponse.results.solutions
      }else{
        return null;
      }
    })
    .then((solutions) => {
      requestCurrentUserVotes(solutions);
    })
    .catch((error) => {
      setIsloading(false); 
      console.log(error);
    });
  };

  const requestCurrentUserVotes = async (solutions) => {
    if(solutions && solutions.length > 0) {
      let solutionIds = [];
      for(let i=0; i<solutions.length; i++){
        if(!solutions[i].champion){
          solutionIds.push(solutions[i].id);
        }
      }

      fetch(API_SERVER + '/api/votes/?solutionIds=' + JSON.stringify(solutionIds) + '&userId=' + userData.user.id
        , {
          method: 'GET',
          headers: {
            "Content-Type": "application/json",
          },
        })
      .then((response) => response.json())
      .then((objectResponse) => {
        console.log("votes");
        //console.log(objectResponse);
        setVotes(objectResponse);
      })
      .catch((error) => console.log(error))
    }
  };


  const ItemProp = ({ item, navigation }) => {
    if (currentUserSolution && (item.id == currentUserSolution.id)) {
      setIsHere(true);
    }
    return (<Pressable
      onPress={() =>
        navigation.navigate("correction", {
          solution: item,
          livre: livre,
          chapitre: chapitre,
          exo: exo.exo,
          currentUserSolution: currentUserSolution
        })
      }
      style={()  => (currentUserSolution && (currentUserSolution.id == item.id)) ? styles.itemUser : styles.item}
    >
      <View style={{ flexDirection: "row" }}>
          <View style={styles.imagediv}>
            {(item.utilisateur.photo == null || item.utilisateur.eleve.mode_discret)? (
              <Image
                style={styles.image}
                source={require("../../../../assets/default-profile.jpg")}
                resizeMode="cover"
              />
            ) : (
              <Image
                style={styles.image}
                source={{ uri: item.utilisateur.photo }}
                resizeMode="cover"
              />
            )}

            {((item.utilisateur.id == userData.user.id) && (item.nb_vues > 0)) &&
                <Text 
                style={{
                  fontSize: 15, 
                  marginTop: 3,
                  alignSelf: "center"
                }}>
                  <Ionicons name="eye-sharp" color="black" size={15} /> {item.nb_vues} 
                </Text>
            }
          </View>
          <View style={styles.milieudiv}>
            <Text numberOfLines={2} style={styles.itemTitle}>
              {(item.utilisateur.first_name && item.utilisateur.last_name && (!item.utilisateur.eleve.mode_discret))? (
                item.utilisateur.first_name + " " + item.utilisateur.last_name
              ) : 'un élève anonyme'
              }
            </Text>
            {(item.utilisateur.username && (!item.utilisateur.eleve.mode_discret))? (
                <Text style={styles.itemUsername}>@{item.utilisateur.username}</Text>
              ) : (item.utilisateur.eleve.mode_discret?
                    <Text style={styles.itemUsername}>@anonymous{item.utilisateur.id}</Text>
                    : ''
                  )
            }
            <Text numberOfLines={1} style={{ fontSize: 15, marginTop: 5 }}>
              {printClasse(item.utilisateur)}
            </Text>

            <Text numberOfLines={1} style={{ fontSize: 15, marginTop: 5 }}>
            {item.created_at ? estimatedDuration(item.created_at) : ''}
            </Text>

          </View>
         
          <View style={styles.endDiv}>
            {item.champion ?
              <Image source={require("../../../../assets/solution-etoile.png")} style={{width:70, height:70}}/>
            :
            <View style={styles.pointdiv}>
                <Text style={styles.pointNote}>
                   {item.score}
                </Text>
            </View>
            }
            <Text style={{fontSize: 13}}>
                  {item.champion ? "+1000 votes" : "votes"}
            </Text>
          </View>
      </View>
    </Pressable>
  );
 };

  const ItemUser = ({item}) => {
    return (<Pressable
      onPress={() =>
        navigation.navigate("correction", {
          livre: livre,
          chapitre: chapitre,
          exo: exo.exo,
          solution: item,
          currentUserSolution: currentUserSolution
        })
      }
      style={[styles.itemUser, !item.active && {backgroundColor: "rgba(255,0,0,0.7)"}]}
      key={item.id}
    >
      <View style={{ flexDirection: "row" }}>
          <View style={styles.imagediv}>
            {(item.utilisateur.photo == null || item.utilisateur.eleve.mode_discret)? (
              <Image
                style={styles.image}
                source={require("../../../../assets/default-profile.jpg")}
                resizeMode="cover"
              />
            ) : (
              <Image
                style={styles.image}
                source={{ uri: item.utilisateur.photo }}
                resizeMode="cover"
              />
            )}

            {((item.utilisateur.id == userData.user.id) && (item.nb_vues > 0)) &&
                <Text 
                  style={{
                    fontSize: 15, 
                    marginTop: 3,
                    alignSelf: "center"
                  }}>
                  <Ionicons name="eye-sharp" color="black" size={15} /> {item.nb_vues} 
                </Text>
            }
          </View>
          <View style={styles.milieudiv}>
            <Text numberOfLines={2} style={styles.itemTitle}>
              {(item.utilisateur.first_name && item.utilisateur.last_name && (!item.utilisateur.eleve.mode_discret))? (
                item.utilisateur.first_name + " " + item.utilisateur.last_name
              ) : 'un élève anonyme'
              }
            </Text>
            {(item.utilisateur.username && (!item.utilisateur.eleve.mode_discret))? (
                <Text style={styles.itemUsername}>@{item.utilisateur.username}</Text>
              ) : (item.utilisateur.eleve.mode_discret?
                    <Text style={styles.itemUsername}>@anonymous{item.utilisateur.id}</Text>
                    : ''
                  )
            }
              
            <Text numberOfLines={1} style={{ fontSize: 15, marginTop: 5 }}>
              {printClasse(item.utilisateur)}
            </Text>

            <Text numberOfLines={1} style={{ fontSize: 15, marginTop: 5 }}>
            {item.created_at ? estimatedDuration(item.created_at) : ''}
            </Text>
          </View>
         
          <View style={styles.endDiv}>
            {item.champion ?
              <Image source={require("../../../../assets/solution-etoile.png")} style={{width:70, height:70}}/>
            :
            <View style={styles.pointdiv}>
                <Text style={styles.pointNote}>
                   {item.score}
                </Text>
            </View>
            }
            <Text style={{fontSize: 13}}>
                  {item.champion ? "+1000 votes" : "votes"}
            </Text>
          </View>
      </View>
    </Pressable>
  );
 };

  const renderProp = ({ item }) => {
    return <ItemProp item={item} navigation={navigation} />;
  };

  const isHisClassBook = () => {
    if(livre.branches && (livre.branches.length > 0) && userData.user.eleve && userData.user.eleve.branche && userData.user.eleve.branche.id) {
        if (livre.branches.find((branche) => branche.id == userData.user.eleve.branche.id)){
            return true;
        }
    }else if (livre.classes && (livre.classes.length > 0) && userData.user.eleve && userData.user.eleve.classe && userData.user.eleve.classe.id){
        if(livre.classes.find((classe) => classe.id == userData.user.eleve.classe.id)){
            return true;
        }
    }else if(livre.niveaux && (livre.niveaux.length > 0) && userData.user.eleve && userData.user.eleve.niveau && userData.user.eleve.niveau.id){
        if(livre.niveaux.find((niveau) => niveau.id == userData.user.eleve.niveau.id)){
            return true;
        }
    }
    return false;
  }

  return (
    <SafeAreaView style={{ flexDirection: 'column', flex: 1 }}>
      <HeaderCorr livre={livre} navigation={navigation} />
      {isLoading ? (
        <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} />
      ) : ((exo && exo.exo) ? (
        <ScrollView>
        <View
          style={[
            {
              flexDirection: "row",
              alignItems: "center",
              alignSelf: "center",
              marginTop: 10,
            },
          ]}
        >
          <Text style={{ fontSize: 20 }}>Chapitre {chapitre.numero}</Text>
     
          <Entypo name="dot-single" size={25} color="black" />
       
          <Text style={{ fontSize: 20 }}>Exo {exo.exo.numero}</Text>
        </View>
        

        {(solutions && solutions.length>0) ? (
          <View>
            <Picker style={styles.fieldChoice}
            selectedValue={selectedOrderingStrategy}
            onValueChange={(itemValue, itemIndex) => updateOrderingStrategy(itemValue)}>
              <Picker.Item label="par score" value={1} key={1}/>
              <Picker.Item label="par hasard" value={2} key={2}/>
              <Picker.Item label="par récence" value={3} key={3}/>
              <Picker.Item label="par réputation" value={4} key={4}/>
            </Picker>
            <FlatList 
              data={solutions}
              renderItem={renderProp}
              keyExtractor={(item) => item.id}
              extraData={[currentUserSolution, isHere]}
            />
          </View>  
          ) : (
            <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", alignSelf: "center", marginVertical: 30, marginHorizontal: 5}}>
                <Image source={require("../../../../assets/solution.png")} style={{width:100, height:100}} resizeMode="contain"/>
                <Text style={{...styles.normalText, marginTop: 10, marginHorizontal: 20, fontSize: 18}}>
                  Hey {userData.user.first_name}! On est le {getCustomJMYDateFormat(new Date().getTime())}. À vous de proposer la première solution à l'exo {exo.exo.numero}. Procurez-vous le livre {livre.nom} pour lire l'énoncé.
                </Text>
            </View>
        ) 
        }

        {(previousPage || nextPage) ? (
        <View style={styles.pagination}>
          {previousPage ? (
          <TouchableOpacity onPress={() => {setIsloading(true); requestPaginatedBooks(previousPage);}} style={styles.btnPagination}>
            <Ionicons name='chevron-back-outline' color='gray' size={20}/><Text> Précedent</Text>
          </TouchableOpacity> ) : <View></View>}
          {nextPage ? (
          <TouchableOpacity onPress={() => {setIsloading(true); requestPaginatedBooks(nextPage);}} style={styles.btnPagination}>
            <Text>Suivant </Text><Ionicons name='chevron-forward-outline' color='gray' size={20}/>
          </TouchableOpacity> ) : <View></View>}
        </View> ) : ''}  


        {(!isHere) && currentUserSolution && (currentUserSolution.id) && (
          <View style={{flexDirection: "column", justifyContent: "flex-start", marginTop: 10}}>
            <Text style={{fontSize: 15, marginLeft: 10, marginBottom: 5}}>
              Votre solution:
            </Text>
            <ItemUser item = {currentUserSolution}/>
            {!currentUserSolution.active &&
              <Text style={{...styles.smallText, marginHorizontal: 10, marginTop: 5}}>
                <Text style={{color: "red", fontWeight: "bold",}}>Désactivée: {"\n"}</Text>
                Cette solution n'est plus accessible au public et sera supprimée définitivement.
              </Text>
            }
          </View>
        )}


        {(((!currentUserSolution) || (currentUserSolution && (!currentUserSolution.id))) &&
          (exo.nbSolutions < exo.maxSolutions) && (!(userData.user.eleve.reputation < seuilGiveHimAChance))) ?
          <View style={styles.button}>
            <TouchableOpacity
              style={{padding: 5}}
              onPress={() => {
                    if (isHisClassBook()) {
                        if (propositionCounter < maxPropositionParDay) {
                          setIsConfirmationModalVisible(true); 
                        }else{
                          Alert.alert('Bravo', "Vous avez atteint le max de proposition par jour.", [
                            {text: 'Ok', onPress: () => {}},
                          ]);
                        }
                    }else{
                      Alert.alert('Infos', "Des livres de votre classe sont disponibles pour poster vos solutions! Allons les chercher!", [
                        {text: 'Ok', onPress: () => {}},
                      ]);
                    }
              }}
            >
              <View style={{ flexDirection: "row", justifyContent: "center",  padding: 5, paddingRight: 7}}>
                <View>
                  <Ionicons name="sunny" color="yellow" size={30} />
                </View>
                <View style={{padding: 5}}>
                  <Text
                    style={{
                      fontSize: 17,
                      textAlign: "center",
                    }}
                  >
                    Poster
                  </Text>
                  <Text
                    style={{
                      fontSize: 17,
                      textAlign: "center",
                    }}
                  >
                    ma solution
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View> 
        : ''
        }


        {isConfirmationModalVisible && 
          
          <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <Modal 
              visible={isConfirmationModalVisible} 
              onRequestClose = {() => setIsConfirmationModalVisible(false)}
              animationType="slide"
              transparent={true}
            >
            <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
              <View style={styles.container}>
                <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                  <Text style={{fontSize:20, fontWeight: 'bold'}}>
                    <Ionicons name="sunny" color="orange" size={30} />
                    {" Nouvelle solution"}
                  </Text>
                  <TouchableOpacity onPress={() => setIsConfirmationModalVisible(false)} 
                  style={{
                  justifyContent: "center",
                  alignItems: "center",
                  padding: 10}}>
                  <Ionicons name='close-outline' color='red' size={40} />
                  </TouchableOpacity>
                </View>
                <View>
                  <Text style={{ marginTop: 10, fontSize: 18,}}>
                    Vous allez proposer une solution nouvelle pour l’<Text>exo {exo.exo.numero}</Text> du <Text style={{ fontWeight: "bold" }}>chapitre {chapitre.numero}</Text>.
                  </Text>
                  <Text style={{ marginTop: 10, fontSize: 18 }}>
                    Assurez-vous qu’elle soit :
                  </Text>
                  <View style={{ flexDirection: "row"}}>
                    <View style={styles.numero}>
                    <Text style={styles.textNumero}>
                      {"1"}
                    </Text>
                    </View>
                    <Text style={styles.smallBoldText}>{"lisible"}</Text>
                  </View>
                  <View style={{ flexDirection: "row"}}>
                    <View style={styles.numero}>
                      <Text style={styles.textNumero}>
                        {"2"}
                      </Text>
                    </View>
                    <Text style={styles.smallBoldText}>{"expliquée"}</Text>
                    <Text style={styles.smallText}>{" et bien "}</Text>
                    <Text style={styles.smallBoldText}>{"argumentée"}</Text>
                  </View>
                  <View style={{ flexDirection: "row"}}>
                    <View style={styles.numero}>
                      <Text style={styles.textNumero}>
                        {"3"}
                      </Text>
                    </View>
                    <Text style={styles.smallBoldText}>{"complète"}</Text>
                  </View>
                </View>
                <View style={{flexDirection: "row", justifyContent: "space-around"}}>
                  <TouchableOpacity
                      onPress={() => {
                        setIsConfirmationModalVisible(false);
                        navigation.navigate("sol1", {livre: livre, chapitre: chapitre, exo: exo.exo})
                      }}
                      style={{...styles.btn, backgroundColor: blue}}
                  >
                    <Text style={styles.btnText}>
                      Oui, c'est bon
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setIsConfirmationModalVisible(false)} style={{...styles.btn, backgroundColor: gray}}>
                    <Text style={styles.btnText}>
                      Non, j'améliore
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            </Modal>
          </View>
        }

      {isInfosModalVisible && 
      
      <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
          <Modal 
              visible={isInfosModalVisible} 
              onRequestClose = {() => setIsInfosModalVisible(false)}
              animationType="slide"
              transparent={true}
          >
              <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <View style={styles.container}>
                  <ScrollView>
                  <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                    <View style={{flexDirection: "row", alignItems: "center"}}>
                      <Ionicons name='help-circle' color='black' size={30} />
                      <Text style={{fontWeight: "bold", fontSize:20,}}>
                        {" Aide"}
                      </Text>
                    </View>
                    <TouchableOpacity onPress={() => setIsInfosModalVisible(false)}
                        style={{
                              justifyContent: "center",
                              alignItems: "center",
                              padding: 10}}>
                      <Ionicons name='close-outline' color='red' size={40} />
                    </TouchableOpacity>
                  </View>
                  <View style={{minHeight: 350, marginBottom: 50}}>
      
                    <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", alignSelf: "center"}}>
                      <TouchableOpacity onPress={() => {
                        if (Platform.OS != "ios") {
                          setTimeout(() => {
                            setIsPhotoCouvertureModalVisible(true);
                          }, 100);
                        }
                      }}>
                        <Image source={{uri: livre.couverture}} style={{width:120, height:150}} resizeMode="contain"/>
                      </TouchableOpacity>
                      <Text style={{...styles.normalText, marginTop: 10}}>
                        Procurez-vous le livre {livre.nom} pour lire l'énoncé de l'exo {exo.exo.numero}. 
                      </Text>
                    </View>
                     
                  </View>
                                
                  </ScrollView>
                </View>
              </View>
          </Modal>
        </View>
      }
        <View style={{marginBottom: 100}}></View>
        </ScrollView>
    ) : ''
    )}

    {!isLoading &&
        <View style={{position: "absolute", bottom: 5, flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%", paddingHorizontal: 5}}>
          <View>
          </View>

          <TouchableOpacity 
            onPress={() => {
              setIsInfosModalVisible(true);
            }}>
              <Ionicons name='help-circle' color={blue} size={50}/>
          </TouchableOpacity>
        </View>
    }


    {isPhotoCouvertureModalVisible &&
        <View style={{position: "absolute", flex: 1, elevation: 2000, zIndex: 2000}}>
            <Modal 
                visible={isPhotoCouvertureModalVisible}
                onRequestClose={() => setIsPhotoCouvertureModalVisible(false)}
                transparent={false}
                animationType="fade"
            >
                <View style={{flex:1, backgroundColor: "black"}}>

                    {livre.couverture &&
                      <Image source={{uri: livre.couverture}} style={{flex:1}} resizeMode="contain"/>
                    }

                    <View style={{bottom: 50, flexDirection:"row", justifyContent: "center"}}>
                        <TouchableOpacity onPress={() => setIsPhotoCouvertureModalVisible(false)} style={{paddingVertical: 10}}>
                            <Text style={{...styles.normalText, color: "white"}}>
                                <Ionicons name="arrow-undo-outline" color="white" size={20}/>
                                {" retour"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    }
    </SafeAreaView>
  );
};
//make this component available to the app 
export default ListeSolutions;

const styles = StyleSheet.create({
  item: {
    borderColor: "gray", 
    borderTopWidth : 1, 
    borderBottomWidth : 1, 
    paddingVertical: 10,
  },
  itemUser: {
    borderColor: "gray", 
    borderTopWidth : 1, 
    borderBottomWidth : 1, 
    paddingVertical: 10,
    backgroundColor: "rgba(255,255,0,0.3)",
  },
  pointNote: {
    fontWeight: "700",
    fontSize: 17,
  },
  pointMesure: {
    fontWeight: "700",
    fontSize: 15,
    alignSelf: "center"
  },
  pointdiv: {
    borderColor: "black",
    borderRadius: 50,
    backgroundColor: blue,
    height: 70,
    minWidth: 80,
    paddingHorizontal: 5,
    borderWidth: 1,
    marginBottom: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  imagediv: {
    width: 90,
    marginLeft: 5
  },
  endDiv: {
    width: 90, 
    flexDirection: 'column', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginRight: 5
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 80,
  },
  milieudiv: {
    flex: 1,
    justifyContent: "center"
  },
  itemTitle: {
    fontWeight: "bold",
    fontSize: 17,
  },
  itemUsername: {
    fontSize: 12
  },
  button: {
    backgroundColor: blue,
    alignSelf: "center",
    borderRadius: 10,
    width: 180,
    marginVertical: 15,
    borderWidth: 1,
    borderColor: "black",
    padding: 5,
    height: 70,
    justifyContent: "center",
  },
  panel: {
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'black',
    width: '95%',
    height: 100,
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 10,
    paddingHorizontal: 10,
    paddingBottom: 10
  },
  fieldChoice: {
    backgroundColor: lightBlue,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10,
    marginVertical: 10,
    marginHorizontal: 10,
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
  bord: {
    marginHorizontal: 10,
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
  numero: {
    width: 25,
    height: 25,
    borderColor: "black",
    borderWidth: 1.5,
    marginRight: 10,
    marginBottom: 15,
    backgroundColor: blue,
  },
  textNumero:{
   fontWeight: "700",
   alignSelf: "center",
  },
  smallBoldText: {
    fontWeight: "700",
    fontSize: 16, 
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
  

});
