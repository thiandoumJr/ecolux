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
  View, Alert, Modal
} from "react-native"; 
import { Picker } from "@react-native-picker/picker";
import { API_SERVER, blue, gray, green } from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";
import StarRating from "../../../components/star/StarRating";
import { AuthContext } from "../../../navigation/index";

// create a component
const ListeSolutions = ({ route, navigation }) => {
  const { livre, chapitre, numExo } = route.params;
  const { userData, setUserData, solutions, setSolutions, votes, setVotes} = useContext(AuthContext);
  const [exo, setExo] = useState({});
  const [currentUserSolution, setCurrentUserSolution] = useState(null);
  const [isHere, setIsHere] = useState(false);
  const [isLoading, setIsloading] = useState(true); 
  const [selectedOrderingStrategy, setSelectedOrderingStrategy] = useState(1); 
  const [previousPage, setPreviousPage] = useState("");
  const [nextPage, setNextPage] = useState("");
  const [isConfirmationModalVisible, setIsConfirmationModalVisible] = useState(false);

  useEffect(() => {
    if(!exo.exo) {
      requestExoAndSolutions(selectedOrderingStrategy);
    }else{
      console.log(solutions);
      console.log(votes);
    }
   }, [votes, solutions]
  );


  const updateOrderingStrategy = (value) => {
    setSelectedOrderingStrategy(value);
    setIsloading(true);
    requestExoAndSolutions(value);
  }

  const estimatedDuration = (date) => {
      date = new Date(date);
      date = date.getTime();
      let now = new Date().getTime();
      let diff = now - date;

      //evaluation en nombre de jours
      let jours = diff/(24*60*60*1000);
      if(jours<1) {
        let heures = diff / (60*60*1000);
        if(heures < 1) {
          let minutes = diff / (60*1000);
          return "Il y a " + minutes.toFixed() + " minutes";
        }else if(heures < 1.5){
          return "Il y a " + heures.toFixed() + " heure";
        }else {
          return "Il y a " + heures.toFixed() + " heures";
        }
      }else if (jours < 1.5) {
        return "Il y a " + jours.toFixed() + " jour";
      }else if ((jours >= 1.5) && (jours < 30)) {
        return "Il y a " + jours.toFixed() + " jours";
      }else if (jours < 365) {
        return "Il y a " + ((jours*12)/365).toFixed() + " mois";
      }else if (jours < 548)  /* 1an et demi */{
        return "Il y a " + (jours/365).toFixed() + " an";
      }else   /* 1an et demi */{
        return "Il y a " + (jours/365).toFixed() + " ans";
      }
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
      console.log(objectResponse);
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
      Alert.alert('error', error, [{text: 'Ok', onPress: () => {}}]);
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
      Alert.alert('error', error, [{text: 'Ok', onPress: () => {}}]);
    });
  };

  const requestCurrentUserVotes = async (solutions) => {
    if(solutions && solutions.length > 0) {
      let solutionIds = [];
      for(let i=0; i<solutions.length; i++){
        solutionIds.push(solutions[i].id);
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
        console.log(objectResponse);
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
        })
      }
      style={()  => (currentUserSolution && (currentUserSolution.id == item.id)) ? styles.itemUser : styles.item}
    >
      <View style={{ marginLeft: 10 }}>
        <View style={{ flexDirection: "row" }}>
          <View style={styles.imagediv}>
            {item.utilisateur.photo == null ? (
              <Image
                style={styles.image}
                source={require("../../../../assets/favicon.png")}
                resizeMode="cover"
              />
            ) : (
              <Image
                style={styles.image}
                source={{ uri: item.utilisateur.photo }}
                resizeMode="cover"
              />
            )}
          </View>
          <View style={styles.milieudiv}>
            <Text numberOfLines={1} style={styles.itemTitle}>
              {item.utilisateur.first_name && item.utilisateur.last_name ? (
                item.utilisateur.first_name + " " + item.utilisateur.last_name
              ) : 'un eleve anonyme'
              }
            </Text>
              
            <Text numberOfLines={1} style={{ fontSize: 15, marginTop: 5 }}>
            {item.created_at ? estimatedDuration(item.created_at) : ''}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={{flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginRight: 10}}>
            <View style={styles.pointdiv}>
                <Text style={styles.pointNote}>
                  {item.score > 1000000 ? '+ 1 Million' : item.score}
                </Text>
            </View>
            <Text style={{fontSize: 13}}>
                  {"votes"}
            </Text>
            </View>
          </View>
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
        })
      }
      style={styles.itemUser}
      key={item.id}
    >
      <View style={{ marginLeft: 10 }}>
        <View style={{ flexDirection: "row" }}>
          <View style={styles.imagediv}>
            {item.utilisateur.photo == null ? (
              <Image
                style={styles.image}
                source={require("../../../../assets/favicon.png")}
                resizeMode="cover"
              />
            ) : (
              <Image
                style={styles.image}
                source={{ uri: item.utilisateur.photo }}
                resizeMode="cover"
              />
            )}
          </View>
          <View style={styles.milieudiv}>
            <Text numberOfLines={1} style={styles.itemTitle}>
              {item.utilisateur.first_name && item.utilisateur.last_name ? (
                item.utilisateur.first_name + " " + item.utilisateur.last_name
              ) : 'un eleve anonyme'
              }
            </Text>
              
            <Text numberOfLines={1} style={{ fontSize: 15, marginTop: 5 }}>
            {item.created_at ? estimatedDuration(item.created_at) : ''}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={{flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginRight: 10}}>
            <View style={styles.pointdiv}>
                <Text style={styles.pointNote}>
                  {item.score > 1000000 ? '+ 1 Million' : item.score}
                </Text>
            </View>
            <Text style={{fontSize: 13}}>
                  {"votes"}
            </Text>
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
 };

  const renderProp = ({ item }) => {
    return <ItemProp item={item} navigation={navigation} />;
  };

  return (
    <SafeAreaView style={{ flexDirection: 'column' }}>
      <HeaderCorr livre={livre} navigation={navigation} />
      {isLoading ? (
        <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} />
      ) : (exo.exo) ? (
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
          <View>
            <Text style={{ fontSize: 20 }}>Chapitre {chapitre.numero}</Text>
          </View>
          <View>
            <Entypo name="dot-single" size={25} color="black" />
          </View>
          <View>
            <Text style={{ fontSize: 20 }}>Exo {exo.exo.numero}</Text>
          </View>
        </View>
        

        <Picker style={styles.fieldChoice}
            selectedValue={selectedOrderingStrategy}
            onValueChange={(itemValue, itemIndex) => updateOrderingStrategy(itemValue)}>
            <Picker.Item label="par score" value={1} key={1}/>
            <Picker.Item label="par hasard" value={2} key={2}/>
            <Picker.Item label="par récence" value={3} key={3}/>
            <Picker.Item label="par réputation" value={4} key={4}/>
        </Picker>

        {solutions && solutions.length>0 ? (
        <FlatList 
          data={solutions}
          renderItem={renderProp}
          keyExtractor={(item) => item.id}
          extraData={[currentUserSolution, isHere]}
        />  ) : (
          <View style={styles.panel}>
            <Text style={{fontSize: 18}}>
              Il n'y a pas encore de propositions de solutions pour cet exercice.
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


        {(!isHere) && currentUserSolution && (currentUserSolution.id) ? (
          <View style={{flexDirection: "column", justifyContent: "flex-start"}}>
            <Text style={{fontSize: 15, marginLeft: 10}}>
              Votre solution:
            </Text>
            <ItemUser item = {currentUserSolution}/>
          </View>
        ) : 
        (
        <View style={styles.button}>
          <TouchableOpacity
            onPress={() => {
              if((exo.nbSolutions < exo.maxSolutions) && ((!currentUserSolution) || (!currentUserSolution.id))) {
                setIsConfirmationModalVisible(true);  
              }else if ((currentUserSolution) && (currentUserSolution.id)) {
                Alert.alert('Oups', "Vous avez déjà soumis une solution!", [
                  {text: 'Ok', onPress: () => {}},
                ]);
              }
              else {
                Alert.alert('Fil plein', "La limite des " + exo.maxSolutions + " solutions a été atteinte. Merci d'attendre que des places se libèrent.", [
                  {text: 'Ok', onPress: () => {}},
                ]);
              }
            }
              
            }
          >
            <View style={{ flexDirection: "row"}}>
              <View>
                <Entypo name="light-up" size={30} color="yellow" />
              </View>
              <View>
                <Text
                  style={{
                    fontSize: 17,
                    textAlign: "center",
                  }}
                >
                  Proposer une
                </Text>
                <Text
                  style={{
                    fontSize: 17,
                    textAlign: "center",
                  }}
                >
                  nouvelle solution
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
        )}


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
                    <Entypo name="light-up" size={30} color="orange" />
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
                  <Text style={{ marginTop: 10, fontSize: 18 }}>
                    Vous allez proposer une solution nouvelle pour l’<Text style={{ fontWeight: "700" }}>exo {exo.exo.numero}</Text> du <Text style={{ fontWeight: "700" }}>chapitre {chapitre.numero}</Text>.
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

        <View style={{ height: 180}}>
        </View>
        </ScrollView>
    ) : ''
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
    paddingVertical: 10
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
    fontWeight: "500",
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
    marginLeft: 5,
    flex: 1,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 80,
  },
  milieudiv: {
    flex: 2,
  },
  itemTitle: {
    marginTop: 10,
    fontSize: 17,
    fontWeight: 'bold'
  },
  button: {
    backgroundColor: "#4CD4FF",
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
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10,
    marginVertical: 10,
    marginHorizontal: 10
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
   alignSelf: "center",
   fontWeight: "700",
  },
  smallBoldText: {
    fontSize: 16, 
    fontWeight: "700" 
  },
  smallText: {
    fontSize: 16, 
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
  }
  

});
