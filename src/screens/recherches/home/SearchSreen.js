import React, {useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity, Alert
} from "react-native";
import {Ionicons} from '@expo/vector-icons';
import { API_SERVER, blue, gray, successStatus } from "../../../../assets/constants";
import CustomButton from "../../../components/customButton/CustomButton";
import List from "../../../components/list/List";
import Search from "../../../components/search/Search";
import { AuthContext } from "../../../navigation/index";

const SearchScreen = ({ route, navigation }) => {
  const {userData, setUserData} = useContext(AuthContext);
  const {statusParam, statusMessageParam} = route.params;
  const [data, setData] = useState({});
  const [previousPage, setPreviousPage] = useState("");
  const [nextPage, setNextPage] = useState("");
  const [search, setSearch] = useState("");
  const [tagFiltering, setTagFiltering] = useState(
    {
      tags: [],
      level: "",
      niveaux: []
    }
  );
  const [isLoading, setIsloading] = useState(false);
  const [popup, setPopup] = useState({
    status: statusParam,
    statusMessage: statusMessageParam
  }); 

  const levels = {
    levelSearch: 0,
    levelNiveaux: 1,
    levelClasses: 2,
    levelBranches: 3,
    levelCategories: 4,
    levelMatieres: 5
  };

  useEffect(() => {
    setIsloading(true);
    onSearch();
  }, []);


  const onSearch = async () => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + "/api/livres?etat=1&search=" + search, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson.results);
        setData(resJson.results);
        setNextPage(resJson.next);
        setPreviousPage(resJson.previous);
        //resetting tag filters
        if(tagFiltering.level != levels.levelNiveaux){
          requestNiveaux();
        }
      })
      .catch((error) => {console.log(error); setData({}); setNextPage(""); setPreviousPage("");})
      .finally(() => setIsloading(false));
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
        console.log(resJson.results);
        setData(resJson.results);
        setNextPage(resJson.next);
        setPreviousPage(resJson.previous);
        //resetting tag filters
        if(tagFiltering.level != levels.levelNiveaux){
          requestNiveaux();
        }
      })
      .catch((error) => {console.log(error); setData({}); setNextPage(""); setPreviousPage("");})
      .finally(() => setIsloading(false));
  };

  const tagSearch = async (endpoint) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + endpoint + "&etat=1", {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson.results);
        setData(resJson.results);
        setNextPage(resJson.next);
        setPreviousPage(resJson.previous);
        setSearch("");
      })
      .catch((error) => {console.log(error); setData({}); setNextPage(""); setPreviousPage("");})
      .finally(() => setIsloading(false));
  };

  const requestNiveaux = async () => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + "/api/niveaux", {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson.results);
        if(resJson.results.length > 0){
          renderTagsWithNiveaux(resJson.results);
        }
      })
      .catch((error) => console.log(error));

  };

  

  const renderTagsWithNiveaux = (niveaux) => {
    let toRender = [];
    if(niveaux.length > 0) {
      toRender = niveaux.map((item) => 
      (
        <CustomButton 
              key={item.id}
              text={item.nom}
              onPress={() => {requestClasses(item);}}
              type="TERTIARY"
              style={styles.searchButton}
          />
      ));
      setTagFiltering({...tagFiltering, tags: toRender, level: levels.levelNiveaux});
    }
  };

  const requestClasses = (niveau) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + "/api/classes?niveau="+niveau.id, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson.results);
        if(resJson.results.length > 0) {
          renderTagsWithClasses(resJson.results);
        }else{
          renderTagsWithNiveaux([niveau]);
        }
        setIsloading(true);
        tagSearch("/api/livres?niveau="+niveau.id);
      })
      .catch((error) => console.log(error));
  };

  const renderTagsWithClasses = (classes) => {
    let toRender = [];
    if(classes.length > 0) {
      toRender = classes.map((item) => 
      (
        <CustomButton 
              key={item.id}
              text={item.nom}
              onPress={() => {requestBranches(item);}}
              type="TERTIARY"
              style={styles.searchButton}
          />
      ));
      toRender.push((<TouchableOpacity onPress={() => onSearch()}>
                        <Ionicons name="refresh-outline" color="black" size={25}/>
                    </TouchableOpacity>));
      setTagFiltering({...tagFiltering, tags: toRender, level: levels.levelClasses});
    }
  };

  const requestBranches = (classe) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + "/api/branches?classe="+classe.id, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson.results);
        if(resJson.results.length > 0){
           renderTagsWithBranches(resJson.results);
        }else{
           renderTagsWithClasses([classe]);
        }
        setIsloading(true);
        tagSearch("/api/livres?classe="+classe.id);
      })
      .catch((error) => console.log(error));
  };


  const renderTagsWithBranches = (branches) => {
    let toRender = [];
    if(branches.length > 0) {
      toRender = branches.map((item) => 
      (
        <CustomButton 
              key={item.id}
              text={item.nom}
              onPress={() => {
                renderTagsWithBranches([item]); 
                setIsloading(true); 
                tagSearch("/api/livres?branche="+item.id);
              }}
              type="TERTIARY"
              style={styles.searchButton}
          />
      ));
      toRender.push((<TouchableOpacity onPress={() => onSearch()}>
                        <Ionicons name="refresh-outline" color="black" size={25}/>
                    </TouchableOpacity>));
      setTagFiltering({...tagFiltering, tags: toRender, level: levels.levelBranches});
    }
  };

  
  return (
    <View>
      <Text style={styles.title}>LISTE DES LIVRES</Text>
      <Search onSearch={onSearch} search={search} setSearch={setSearch} />
      {tagFiltering.tags? ( 
        <View style={styles.subsearch}>
          {tagFiltering.tags}
        </View>) : ''}
      {isLoading ? (
        <ActivityIndicator style={{ justifyContent: "center" }} />
      ) : (
        <ScrollView style={{ marginBottom: 120}} >
          {popup.status ? 
            Alert.alert(popup.status, popup.statusMessage, [
              {text: 'Ok', onPress: () => setPopup({status: null, statusMessage: null})},
            ]) : ''}
          {data.livres && (data.livres.length > 0) ? (
          <List
            livres={data.livres}
            matieres={data.matieres}
            branches={data.branches}
            classes={data.classes}
            niveaux={data.niveaux}
            navigation={navigation}
            previousPage={previousPage}
            nextPage={nextPage}
            requestPaginatedBooks={requestPaginatedBooks}
            setIsloading={setIsloading}
          /> ) : ( 
          <View style={styles.panel}>
              <Text style={styles.normalText}>
                Aucun livre n'a été trouvé pour cette recherche.
              </Text>
          </View> )} 
          <TouchableOpacity
              onPress={() => navigation.navigate("prop_livre1", {
                navigation: navigation
              })}>
              <Text
                style={{
                  fontSize: 16,
                  alignSelf: "center",
                  textDecorationLine:  'underline',
                  color: 'blue',
                  marginBottom: 50
                }}>
                Répertorier un livre
              </Text>
          </TouchableOpacity>
        </ScrollView>     
      )}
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
    fontWeight: "500",
    color: "gray",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#051C60",
    margin: 10,
    alignSelf: "center",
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
  }
});

export default SearchScreen;
