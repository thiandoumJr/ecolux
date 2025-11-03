import { Ionicons } from "@expo/vector-icons";
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ImageBackground,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { API_SERVER, blue, lightBlue, statusRank, studentSpeeches } from "../../../../assets/constants";
import { AuthContext } from "../../../navigation";
import { chooseRandomlyFromTextList, evaluatePage, phoneNumberAvailable, randomIntFromInterval } from "../../../navigation/algos";

const ActForAllRankingScreen = () => {

    const {userData, setUserData, updateUserData, globalData, setGlobalData, ecoluxCompany, setEcoluxCompany} = useContext(AuthContext);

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


    const [isHere, setIsHere] = useState(false);
    const [searchPosition, setSearchPosition] = useState(1);
    const [isActionTagsLoading, setIsActionTagsLoading] = useState(true);
    const [isRankingLoading, setIsRankingLoading] = useState(true);
    const [actions, setActions] = useState([]);
    const [ranking, setRanking] = useState([]);
    const [data, setData] = useState(null);
    const [currentUserRank, setCurrentUserRank] = useState(null);
    const [activeAction, setActiveAction] = useState(null);
    const [previousPage, setPreviousPage] = useState("");
    const [nextPage, setNextPage] = useState("");
    const [count, setCount] = useState(0);
    const [pageSize, setPageSize] = useState(0);


    useEffect(() => {
      requestActForAllActions();
    }, []);


    useEffect(() => {

        try {
            if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
              let text = chooseRandomlyFromTextList(studentSpeeches["supporters_grands_acteurs"])?.trim();
              console.log(text);
              if (text) {
                Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
              }
            }  
        } catch (error) {
            console.log(error);
        }
            

  }, []);
    
    const requestActForAllActions = () => {
        fetch(API_SERVER + "/api/actforall/actions/" , {
            method: 'GET',
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Token " + userData.token
            }
        })
        .then((response) => response.json())
        .then ((objectResponse) => {
            setActions(objectResponse);
            setIsActionTagsLoading(false);
            if (objectResponse && objectResponse.length > 0) {
                setIsRankingLoading(true);
                requestActionRanking(objectResponse[0]);
            }else {
                setIsRankingLoading(false);
            }
        }).catch((error) => {
            setIsRankingLoading(false);
            setIsActionTagsLoading(false);
            console.log(error);
        });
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



    const requestActionRanking = (action) => {
        /*console.log(evaluatePage({count : count, searchPosition : searchPosition, pageSize : pageSize}));
        console.log(count);
        console.log(searchPosition);
        console.log(pageSize);
        console.log("--------------------------------");*/
        fetch(API_SERVER + "/api/actforall/ranking/?actionId=" + action?.id + "&page=" + evaluatePage({count : count, searchPosition : searchPosition, pageSize : pageSize}), {
            method: 'GET',
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Token " + userData.token
            }
        })
        .then((response) => response.json())
        .then((objectResponse) => {
            if (objectResponse && objectResponse.results)
            {
                setData(objectResponse.results);
                setRanking(objectResponse.results.ranking);
                setCurrentUserRank(objectResponse.results.currentUserRank);
                setNextPage(objectResponse.next);
                setPreviousPage(objectResponse.previous);
                setCount(objectResponse.count);
                setPageSize(objectResponse.results.pageSize);
                setActiveAction(objectResponse.results.action);
                setIsRankingLoading(false);
                setIsHere(false);


                if (objectResponse.results.ranking && (objectResponse.results.ranking.length > 0)) {
                  try {
                      if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                        let randomPosition = randomIntFromInterval(0, objectResponse.results.ranking.length - 1);
                        let text = "";
                         
                        if (objectResponse.results.action && objectResponse.results.action.action_name){
                          text = text + "Dans la catégorie " + objectResponse.results.action.action_name + ", ";
                        }

                        text = text + objectResponse.results.ranking[randomPosition].full_name + " occupe le rang n°" 
                        +  objectResponse.results.ranking[randomPosition].rank + " avec un score de " 
                        + objectResponse.results.ranking[randomPosition].total_score + " points";  

                        console.log(text);
                        if (text) {
                          Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                        }
                      }  
                  } catch (error) {
                      console.log(error);
                  }
                }

            }else{
                setData(null);
                setRanking([]);
                setCurrentUserRank(null);
                setNextPage("");
                setPreviousPage("");
                setCount(0);
                setPageSize(0);
                setIsRankingLoading(false);
                setIsHere(false);
            }
            
        }).catch((error) => {
            setData(null);
            setRanking([]);
            setCurrentUserRank(null);
            setNextPage("");
            setPreviousPage("");
            setCount(0);
            setPageSize(0);
            setIsRankingLoading(false);
            setIsRankingLoading(false);
            setIsHere(false);
        });
    }


    const requestPaginatedRanking = (link) => {
        fetch(link, {
            method: 'GET',
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Token " + userData.token
            }
        })
        .then((response) => response.json())
        .then((objectResponse) => {
            if (objectResponse && objectResponse.results)
            {
                setData(objectResponse.results);
                setRanking(objectResponse.results.ranking);
                setCurrentUserRank(objectResponse.results.currentUserRank);
                setNextPage(objectResponse.next);
                setPreviousPage(objectResponse.previous);
                setCount(objectResponse.count);
                setPageSize(objectResponse.results.pageSize);
                setActiveAction(objectResponse.results.action);
                setIsRankingLoading(false);
                setIsHere(false);
            }else{
                setData(null);
                setRanking([]);
                setCurrentUserRank(null);
                setNextPage("");
                setPreviousPage("");
                setCount(0);
                setPageSize(0);
                setActiveAction(null);
                setIsRankingLoading(false);
                setIsHere(false);

            }
            
        }).catch((error) => {
            setData(null);
            setRanking([]);
            setCurrentUserRank(null);
            setNextPage("");
            setPreviousPage("");
            setCount(0);
            setPageSize(0);
            setActiveAction(null);
            setIsRankingLoading(false);
            setIsRankingLoading(false);
            setIsHere(false);
            console.log(error);
        });
    }

    const ItemRank = ({ item, navigation }) => {
        if (currentUserRank && (item.id == currentUserRank.id)) {
          setIsHere(true);
          console.log("ooooooooooooooooooooooozzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz");
        }

        return (<View style={()  => (currentUserRank && (currentUserRank.id == item.id)) ? styles.itemUser : styles.item}>
          <View style={ 
            [{flexDirection: "row", marginHorizontal: 2, marginVertical: 2, padding: 5, borderRadius: 10}
              , (currentUserRank && (currentUserRank.id == item.id)) ? {backgroundColor: backgroundColorOnBackgroundImage2} : {backgroundColor: backgroundColorOnBackgroundImage}]
          }>
              <View style={{...styles.startdiv, flexDirection: "row", justifyContent: "center", alignItems: "center"}}>

                {(item && item.rank) ?
                    <Text style={[{fontSize: 18, fontFamily: "OpenSansBoldItalic"}
                      , (currentUserRank && (currentUserRank.id == item.id)) ? {color: fontColorOnBackgroundColor2} : {color: fontColorOnBackgroundColor}]}>
                        {item.rank} . 
                    </Text>
                  : <Text style={[{fontSize: 18, fontFamily: "OpenSansBoldItalic"}
                      , (currentUserRank && (currentUserRank.id == item.id)) ? {color: fontColorOnBackgroundColor2} : {color: fontColorOnBackgroundColor}]}>
                        ?? . 
                    </Text>
                }
              </View>
              <View style={styles.milieudiv}>
                <Text style={[{fontSize: 18, fontFamily: "OpenSansRegular"}
                      , (currentUserRank && (currentUserRank.id == item.id)) ? {color: fontColorOnBackgroundColor2} : {color: fontColorOnBackgroundColor}]}>
                  {item ? (
                    item.full_name + " @" + item.username
                  ) : '.............'
                  }
                </Text>
              </View>
             
              <View style={{...styles.endDiv, flexDirection: "row", justifyContent: "center", alignItems: "center"}}>
                <View style={[{padding: 5, borderRadius: 10, borderWidth: 1}
                      , (currentUserRank && (currentUserRank.id == item.id)) ? {backgroundColor: fontColorOnBackgroundColor2} : {backgroundColor: fontColorOnBackgroundColor}]}>
                <Text style={[{fontSize: 18, fontFamily: "OpenSansRegularItalic", textAlign: "center"}
                      , (currentUserRank && (currentUserRank.id == item.id)) ? {color: backgroundColorOnBackgroundImage2} : {color: backgroundColorOnBackgroundImage}]}>
                    {(item.total_score == 0 || item.total_score == 1) ?
                        item.total_score + " pt" :
                        (item.total_score > 1 ? item.total_score + " pts" : "??")
                    }

                    <Text style={{fontSize: 12, fontFamily: "OpenSansRegular"}}>
                      {" "}({(item.last_score >= 0 ? "+" : (item.last_score < 0 ? "-" : ""))}{item.last_score})
                    </Text>
                </Text>
                </View>
              </View>
          </View>
        </View>
      );
     };


     const renderAction = ({ item }) => {
      return (
          <TouchableOpacity onPress={() => {
              setIsRankingLoading(true);
              setActiveAction(item);
              requestActionRanking(item);
          }} style={{...styles.btn, marginHorizontal: 5, marginTop: 10, marginBottom: 0, backgroundColor: backgroundColorOnBackgroundImage}}>
              <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>
                  {item && (item.action_name_alias || item.action_name)}
              </Text>
          </TouchableOpacity>
      );
    };


    return (
      <View style = {{flex: 1, backgroundColor: "white"}}>

        <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                        style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                        resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>

          <ScrollView>

            <View style = {{flexDirection: "column", alignItems:"center", justifyContent: "center", marginVertical: 10, marginHorizontal: 10
              , paddingVertical: 10
              , borderRadius: 10, backgroundColor: backgroundColorOnBackgroundImage
             }}>
              <Image source={require('../../../../assets/actforall.jpg')} resizeMode="contain" style={{height: 150, width: 200}}/>            
              <View style = {{flexDirection: "row", justifyContent: "center", alignItems: "center"}}>
                  <Ionicons name="stats-chart" color={fontColorOnBackgroundColor} size={30}/>
                  <Text style = {{fontSize: 18, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>
                      {" Classement des grands acteurs"} 
                  </Text>
              </View>
            </View>

            {isActionTagsLoading?
                <ActivityIndicator style = {{alignSelf: "center", marginTop: 10}} color={fontColorOnBackgroundImage}/>
              : <FlatList
                  data={actions}
                  renderItem={renderAction}
                  keyExtractor={(item) => item.id}
                  horizontal={true}
                /> 
            }  

            {(isActionTagsLoading == false) && activeAction &&
              <Text style = {{...styles.link, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>
                {activeAction.action_name_alias || activeAction.action_name} {" >>"}     
              </Text>
            }

            {isRankingLoading?
                <ActivityIndicator style = {{alignSelf: "center", marginTop: 10}} color={fontColorOnBackgroundImage}/>
              :
              <View style = {{flexDirection: "column"}}>
                  {ranking && ranking.length > 0 ? 
                    <View style = {{flexDirection: "column"}}>
                      {activeAction &&
                        <View style = {{flexDirection: "row", justifyContent: "center", alignItems: "center", alignSelf: "center", borderBottomWidth: 1, borderBottomColor: backgroundColorOnBackgroundImage2, paddingVertical: 5, marginBottom: 10}}>
                            <TextInput style = {{ height: 30, width: 50, paddingHorizontal: 2, paddingVertical: 3, borderWidth: 1
                                    , borderColor: backgroundColorOnBackgroundImage2, borderRadius: 10
                                    , textAlign: "center", color: backgroundColorOnBackgroundImage2
                                    , fontFamily: "OpenSansRegular", fontSize: 18
                                 }} 
                                placeholderTextColor={backgroundColorOnBackgroundImage2} placeholder = "rang" 
                                onChangeText = {(newValue) => setSearchPosition((p) => parseInt(newValue) || 1)} value={searchPosition}
                            />
                            <Text style = {{fontSize: 15, fontFamily: "OpenSansRegularItalic", color: backgroundColorOnBackgroundImage2 }}> ème place </Text>
                            <TouchableOpacity style = {{ flexDirection: "row", justifyContent: "center", alignItems: "center", marginLeft: 10
                              , backgroundColor: backgroundColorOnBackgroundImage2, borderRadius: 10, paddingHorizontal: 5
                            }}
                                    onPress={() => {
                                      setIsRankingLoading(true);
                                      requestActionRanking(activeAction);
                                    }}>
                                <Ionicons name="glasses-outline" color={fontColorOnBackgroundColor2} size={25} />
                                <Text style={{fontSize: 15, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor2}}>
                                  {" Voir"} 
                                </Text>
                            </TouchableOpacity>
                        </View>
                      }

                      <FlatList
                              data={ranking}
                              renderItem={({item}) => <ItemRank item={item} key={item.id}/>}
                              keyExtractor={(item) =>  item.id}
                              extraData={[currentUserRank, isHere]}
                      />
                            
                      {(previousPage || nextPage) ? (
                            <View style={styles.pagination}>
                              {previousPage ? (
                              <TouchableOpacity onPress={() => {setIsRankingLoading(true); requestPaginatedRanking(previousPage);}} style={styles.btnPagination}>
                                <Ionicons name='chevron-back-outline' color='gray' size={20}/><Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}> Précédent</Text>
                              </TouchableOpacity> ) : <View></View>}
                              {nextPage ? (
                              <TouchableOpacity onPress={() => {setIsRankingLoading(true); requestPaginatedRanking(nextPage);}} style={styles.btnPagination}>
                                <Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}>Suivant </Text><Ionicons name='chevron-forward-outline' color='gray' size={20}/>
                              </TouchableOpacity> ) : <View></View>}
                            </View> 
                          ) : ''} 
                    </View> :
                    <Text style={{fontSize: 18, fontFamily: "OpenSansRegular", textAlign: "center", color: fontColorOnBackgroundImage}}>
                        Classement pas encore disponible ici.
                    </Text>
                  }

                  {(!isHere) &&
                    <View style = {{flexDirection: "column", marginHorizontal: 10, marginVertical: 10, marginTop: 20
                      , paddingVertical: 10, paddingHorizontal: 5
                      , backgroundColor: backgroundColorOnBackgroundImage, borderRadius: 10
                    }}>
                      <View style = {{flexDirection: "row", justifyContent: "flex-start", alignItems: "center"}}>
                        <Ionicons name="person-circle" color={fontColorOnBackgroundColor} size={30}/>
                        <Text style = {{fontSize: 18, fontFamily: "OpenSansBoldItalic", color: fontColorOnBackgroundColor}}>
                            Ta position:
                        </Text>
                      </View>
                      {currentUserRank && currentUserRank.id?
                          <ItemRank item={currentUserRank} key={"cus_" + currentUserRank.id}/>
                          :
                            <Text style = {{fontSize: 18, fontFamily: "OpenSansRegularItalic", textAlign: "center"
                              , color: fontColorOnBackgroundColor
                            }}>
                              Tu n'as pas encore scoré sur ce classement.
                            </Text>
                      }
                    </View>
                  }
                  

                  {activeAction && activeAction.action_consigne && 
                    <View style = {{flexDirection: "column", marginHorizontal: 10, marginVertical: 10, marginTop: 20
                      , paddingVertical: 10, paddingHorizontal: 5
                      , backgroundColor: backgroundColorOnBackgroundImage, borderRadius: 10
                    }}>
                        <View style = {{flexDirection: "row", justifyContent: "flex-start", alignItems: "center"}}>
                          <Ionicons name="pencil" color={fontColorOnBackgroundColor} size={25}/>
                          <Text style = {{fontSize: 18, fontFamily: "OpenSansBoldItalic", color: fontColorOnBackgroundColor}}>
                              Consigne:
                          </Text>
                        </View>
                        <Text style = {{...styles.consigne, fontFamily: "OpenSansRegularItalic", color: fontColorOnBackgroundColor, marginVertical: 5}}>
                            {activeAction && activeAction.action_consigne}
                        </Text>
                        {activeAction && activeAction.isContactable 
                        && ecoluxCompany && ecoluxCompany.telephone_contact && ecoluxCompany.telephone_contact.data 
                        && userData?.user?.pays?.indicatif && phoneNumberAvailable(ecoluxCompany.telephone_contact.data, userData.user.pays.indicatif) &&
                          <TouchableOpacity style = {{ flexDirection: "row", justifyContent: "center", alignItems: "center", alignSelf: "center"
                              , backgroundColor: fontColorOnBackgroundColor, borderRadius: 10, padding: 5, marginVertical: 5
                            }}
                                    onPress={() => {
                                      handleRedirectToWhatsapp(phoneNumberAvailable(ecoluxCompany.telephone_contact.data, userData.user.pays.indicatif), "Salut, c'est " + userData?.user?.first_name + "(@" + userData?.user?.username + "), je voudrais ...");
                                    }}>
                                <Text style={{fontSize: 15, fontFamily: "OpenSansRegular", color: backgroundColorOnBackgroundImage}}>
                                  {"Envoyer par whatsapp"} 
                                </Text>
                            </TouchableOpacity>
                        }
                    </View>
                  }
                  
              </View>
            }
          </ScrollView>
        </ImageBackground>
      </View>
    );
    
};

export default ActForAllRankingScreen;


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
  btn:{
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black',
    marginTop: 40,
    marginBottom: 20,
    alignSelf: "center"
  },
   btnText:{
    fontSize: 18,
    color: blue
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
  startdiv: {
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
  }
  
});

