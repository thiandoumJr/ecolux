import { Ionicons } from '@expo/vector-icons';
import NetInfo from "@react-native-community/netinfo";
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { API_SERVER, blue, lightBlue, statusRank, studentSpeeches } from "../../../../assets/constants";
import List from "../../../components/list/List";
import Caller from "../../../components/loading/caller";
import Search from "../../../components/search/Search";
import { chooseRandomlyFromTextList } from '../../../navigation/algos';
import { AuthContext } from "../../../navigation/index";

const SearchScreen = ({ route, navigation }) => {
  const {userData, setUserData, preferredBooks, setPreferredBooks, ecoluxCompany, setEcoluxCompany, 
    globalData, setGlobalData, celebrities, setCelebrities} = useContext(AuthContext);
  const {searchText} = route.params;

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

  
  const [data, setData] = useState({});
  const [previousPage, setPreviousPage] = useState("");
  const [nextPage, setNextPage] = useState("");
  const [search, setSearch] = useState((searchText && searchText.trim()) || "");
  const [activePays, setActivePays] = useState(userData && userData.user && userData.user.pays);
  const [tag, setTag] = useState("");
  const [tagFiltering, setTagFiltering] = useState(
    {
      tags: [],
      level: "",
      niveaux: []
    }
  );
  const [isInternetReachable, setIsInternetReachable] = useState(true);
  const [unavailableService, setUnavailableService] = useState(false);
  const [isLoading, setIsloading] = useState(false);
  const [toLoad, setToLoad] = useState("");
  const [isLoadingTag, setIsLoadingTag] = useState(false);

  const levels = {
    firstLevelNiveaux: 1
  };



  useEffect(() => {

        setIsLoadingTag(true);
        setIsloading(true);
        setToLoad(<Caller callback={() => customizedSearch()}/>);  


        try {
            if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
              let text = chooseRandomlyFromTextList([...studentSpeeches["welcome"], ...studentSpeeches["profile_score_plus"]])?.trim();
              console.log(text);
              if (text) {
                Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
              }
            }  
        } catch (error) {
            console.log(error);
        }
            

  }, []);


  const customizedSearch = () => {
    let endpoint = "";
    if (preferredBooks && (preferredBooks.length>0)){
      endpoint = "/api/livres?ids=" + JSON.stringify(preferredBooks);
    }

    if (endpoint) {
      tagSearch(endpoint);
    }else{
      onSearch();
    }

    if(tagFiltering.level != levels.levelNiveaux){
      requestNiveaux();
    }
  }


  const onSearch = async () => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + "/api/livres?search=" + search + "&actif=True" + "&pays=" + activePays.id, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson.results); 
        setData(resJson.results);
        setNextPage(resJson.next);
        setPreviousPage(resJson.previous);
        setUnavailableService(false);

        if(resJson.results && resJson.results.celebrity && resJson.results.ecoluxCompany) {
          if (celebrities) {
            if (celebrities.buy && celebrities.buy.id) {
              console.log("Nooooo Celebrity update !!!!!!!!!!!!!!!!!!!!");
              
              ; //no action
            } else {
              console.log("1 Celebrity update !!!!!!!!!!!!!!!!!!!!");
              setCelebrities((c) => ({...c, buy: resJson.results.celebrity}));
            }
          } else {
            console.log("2 Celebrity update !!!!!!!!!!!!!!!!!!!!");
            setCelebrities((c) => ({...c, buy: resJson.results.celebrity}));
          }
          setEcoluxCompany(resJson.results.ecoluxCompany);
        }
      })
      .catch((error) => {
        console.log(error); setData({}); setNextPage(""); setPreviousPage("");

        NetInfo.fetch().then(state => {
          /*console.log("Connection type", state.type);
          console.log("Is connected?", state.isConnected);
          console.log("Is internet reachable?", state.isInternetReachable);
          console.log("Details", state.details);*/
          if (state.isInternetReachable && state.isConnected) {
            setUnavailableService(true); 
          }else{
            setIsInternetReachable(false);
          }
        });
      })
      .finally(() => {setIsloading(false); setToLoad("");});
  };

  const requestPaginatedBooks = async (link) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(link, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        //console.log(resJson.results);
        setData(resJson.results);
        setNextPage(resJson.next);
        setPreviousPage(resJson.previous);
      })
      .catch((error) => {console.log(error); setData({}); setNextPage(""); setPreviousPage("");})
      .finally(() => {setIsloading(false); setToLoad("");});
  };

  const tagSearch = async (endpoint) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + endpoint + "&actif=True" + "&pays=" + activePays.id, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        //console.log(resJson.results);
        setData(resJson.results);
        setNextPage(resJson.next);
        setPreviousPage(resJson.previous);
        setSearch("");
        setUnavailableService(false);

        if(resJson.results && resJson.results.celebrity && resJson.results.ecoluxCompany) {
          if (celebrities) {
            if (celebrities.buy && celebrities.buy.id) {
              console.log("Nooooo Celebrity update !!!!!!!!!!!!!!!!!!!!");
              
              ; //no action
            } else {
              console.log("1 Celebrity update !!!!!!!!!!!!!!!!!!!!");
              setCelebrities((c) => ({...c, buy: resJson.results.celebrity}));
            }
          } else {
            console.log("2 Celebrity update !!!!!!!!!!!!!!!!!!!!");
            setCelebrities((c) => ({...c, buy: resJson.results.celebrity}));
          }
          setEcoluxCompany(resJson.results.ecoluxCompany);
        }
        
      })
      .catch((error) => {
        console.log(error); setData({}); setNextPage(""); setPreviousPage(""); 
        
        NetInfo.fetch().then(state => {
          /*console.log("Connection type", state.type);
          console.log("Is connected?", state.isConnected);
          console.log("Is internet reachable?", state.isInternetReachable);
          console.log("Details", state.details);*/
          if (state.isInternetReachable && state.isConnected) {
            setUnavailableService(true); 
          }else{
            setIsInternetReachable(false);
          }
        });
      })
      .finally(() => {setIsloading(false); setToLoad("");});
  };

  const requestNiveaux = async (niveau) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + "/api/niveaux/" + "?pays=" + activePays.id + "&niveau=" + (niveau && niveau.id), {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson);
        if(resJson && (resJson.length > 0)){
          renderTagsWithNiveaux(resJson);
        }else if(niveau) {
          renderTagsWithNiveaux([niveau]);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setIsLoadingTag(false));

  };
  
  
  
  const renderTagsWithNiveaux = (niveaux) => {

    let toRender = [];
    if(niveaux && (niveaux.length > 0)) {
      toRender = niveaux.map((item) => {
        return(
          <TouchableOpacity key={"niveau-"+item.id}
                              style={{...styles.buttonTagFilter, backgroundColor: backgroundColorOnBackgroundImage}}
                              onPress={() => {
                                setIsLoadingTag(true); 
                                setTag(item.nom); 
                                setIsloading(true); 
                                setToLoad(<Caller callback={() => {
                                  tagSearch("/api/livres?niveaux=["+item.id+"]");
                                  requestNiveaux(item);

                                }}/>);
                              }}
            >
              <Text style={{...styles.textTagFilter, fontFamily: "OpenSansRegularItalic", color: fontColorOnBackgroundColor}}>{item.nom}</Text>
          </TouchableOpacity>
        );
        });
    };
    
    if((niveaux[0].niveau_parent) || (niveaux.length == 1)){
        toRender.push(<TouchableOpacity key={"niveau-reinit"}
                                    style={{...styles.buttonTagFilter, backgroundColor: backgroundColorOnBackgroundImage}}
                                    onPress={() => {
                                      setIsLoadingTag(true); 
                                      setTag("Tout"); 
                                      setIsloading(true); 
                                      setToLoad(<Caller callback={() => {
                                        customizedSearch();
                                      }}/>);
                                    }}
                    >
              <Ionicons name="refresh-outline" color={fontColorOnBackgroundColor} size={25}/>
        </TouchableOpacity>);
    }

    setTagFiltering((t) => ({...t, tags: toRender, niveaux: niveaux, ...((!niveaux[0].niveau_parent) ? {level: levels.firstLevelNiveaux} : {})}));
  };

  console.log("******************************po");
  console.log(globalData && globalData.globalDataObject 
          && globalData.globalDataObject.app_background_image);

  
  return (
    <View style={{flex: 1}}>
      <View style={{backgroundColor: blue, width: "100%"}}>
        <View style={{flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginHorizontal: 10}}>
          <Text style={{
            color: "black", marginLeft: 10, marginTop: 15
            , fontFamily: "OpenSansBold", fontSize: 26, paddingHorizontal: 10, paddingVertical: 5}}>{"Mes Livres"}</Text>
          <TouchableOpacity 
              onPress={() => {
                navigation.navigate("var_solutions", {isLivre: true});


                try {
                    Speech.speak("à la une du jour", {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});  
                } catch (error) {
                    console.log(error);
                }                 

              }} style={{borderBottomWidth: 1, marginTop: 5}}>
                <Text style={{...styles.VAR, paddingHorizontal: 5, fontFamily: "OpenSansRegularItalic"}}>voir à la une</Text>
          </TouchableOpacity>
        </View>

        <Search onSearch={() => {
          setIsloading(true); 
          onSearch();
          //resetting tag filters
          if(tagFiltering.level != levels.firstLevelNiveaux){
            requestNiveaux();
          }
        }} search={search} setSearch={setSearch} />

      </View>

      <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
    

          {toLoad}


          {isLoading ? (
            <View style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
              <ActivityIndicator style={{ marginTop: 10 }} color={fontColorOnBackgroundImage}/>
              <Text style={{fontSize: 18, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>Chargement des livres ...</Text>
            </View>
          ) : (
            <View style={{flex: 1}}>
              {isLoadingTag ? (
                (tag &&
                <View style={styles.subsearch}>
                  <TouchableOpacity 
                                  style={{...styles.buttonTagFilter, backgroundColor: backgroundColorOnBackgroundImage}}
                                  onPress={() => {}}
                  >
                      <Text style={{...styles.textTagFilter, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>{tag}</Text>
                  </TouchableOpacity>
                </View>
                )
              ) :
                (tagFiltering.tags?  
                    <View style={styles.subsearch}>
                      {tagFiltering.tags}
                    </View> : ''
                )
              }

              <ScrollView style={{ flex: 1}} >
            
                {data && data.livres && (data.livres.length > 0) ? (
                  <View>
                    <List
                      livres={data.livres}
                      matieres={data.matieres}
                      niveaux={data.niveaux}
                      navigation={navigation}
                      previousPage={previousPage}
                      nextPage={nextPage}
                      requestPaginatedBooks={requestPaginatedBooks}
                      setIsloading={setIsloading}
                    />

                  </View>) : ((!isInternetReachable) ? 
                    <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", alignSelf: "center", marginVertical: 30, marginHorizontal: 5, backgroundColor: backgroundColorOnBackgroundImage, paddingHorizontal: 20, paddingVertical: 20, borderRadius: 10}}>
                        <Image source={require("../../../../assets/wifi-off.png")} style={{width:200, height:200}} resizeMode="contain"/>
                        <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", marginTop: 10, fontSize: 18, color: fontColorOnBackgroundColor, textAlign: "center"}}>
                          Veuillez vérifier votre connexion internet
                        </Text>
                    </View>
                  
                  : (unavailableService ?
                    <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", alignSelf: "center", marginVertical: 30, marginHorizontal: 5, backgroundColor: backgroundColorOnBackgroundImage, paddingHorizontal: 20, paddingVertical: 20, borderRadius: 10}}>
                        <Image source={require("../../../../assets/unavailable-service.png")} style={{width:100, height:150}} resizeMode="contain"/>
                        <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", marginTop: 10, fontSize: 18, color: fontColorOnBackgroundColor, textAlign: "center"}}>
                          Le service sera disponible dans quelque temps.
                        </Text>
                    </View>
                  :
                    <View style={{...styles.panel, backgroundColor: backgroundColorOnBackgroundImage, paddingHorizontal: 20, paddingVertical: 20, borderRadius: 10}}>
                        <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor, textAlign: "center"}}>
                          Aucun livre n'a été trouvé pour cette recherche.
                        </Text>
                    </View>
                    )
                  )
                  } 
                  {userData && userData.user && userData.user.statut && ((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT)) &&
                    <TouchableOpacity
                        onPress={() => {
                          navigation.navigate("prop_livre1", {navigation: navigation});

                          try {
                              Speech.speak("Proposes un nouveau livre à ajouter", {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});  
                          } catch (error) {
                              console.log(error);
                          } 

                          }}>
                        <Text
                          style={{
                            fontSize: 16, fontFamily: "OpenSansRegularItalic"
                            , color: fontColorOnBackgroundImage2 || "blue", paddingHorizontal: 30, paddingVertical: 10
                            , alignSelf: "center", textDecorationLine:  'underline'
                          }}>
                          {"Ajouter un livre"}
                        </Text>
                    </TouchableOpacity>
                  }

                  <View style={{marginBottom: 150}}></View>
                
              </ScrollView>   
            </View>  
          )}
        </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column'
  },
  containerP: {
    width: "25%",

    padding: 5,
    marginVertical: 5,

    alignItems: "center",
    borderRadius: 5,

    justifyContent: "center",
  },
  subsearch: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginVertical: 5
  },
  buttonTagFilter: {
    borderRadius: 5,
    marginHorizontal: 10,
    marginVertical: 5,
    justifyContent: "center",
    alignItems: "center"
  },
  textTagFilter: {
    //fontWeight: "700",
    paddingHorizontal: 5,
    paddingVertical: 2
  },
  searchButton: {
    width: 100,
    color: "gray",
    width: "25%",

    padding: 5,
    marginVertical: 5,

    alignItems: "center",

    justifyContent: "center",
  },
  text: {
    //fontWeight: "700",
    color: "gray",
  },
  title: {
    fontSize: 26,
    color: "black",
    marginLeft: 10,
    marginTop: 15
  },
  link: {
    fontSize: 16,
    alignSelf: "center",
    textDecorationLine: 'underline',
    color: 'blue',
    backgroundColor: "red"
  },
  button: {
    alignSelf: "center",
    width: 150,
    height: 30,
    marginTop: 40,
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
  normalText: {
    fontSize: 18,
    color: 'black'
  },
  VAR: {
    fontSize: 15,
    color: 'black'  
  },
});

export default SearchScreen;
