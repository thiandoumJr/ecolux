import React, {useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity
} from "react-native";
import {Ionicons} from '@expo/vector-icons';
import { API_SERVER, blue, getToken } from "../../../../assets/constants";
import CustomButton from "../../../components/customButton/CustomButton";
import Footer from "../../../components/footer/Footer";
import List from "../../../components/list/List";
import Search from "../../../components/search/Search";
import { AuthContext } from "../../../navigation/index";

const SearchScreen = ({ navigation }) => {
  const {userData, setUserData} = useContext(AuthContext);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [tagFiltering, setTagFiltering] = useState(
    {
      tags: [],
      level: "",
      niveaux: []
    }
  );
  const [page, setPage] = useState([]);
  const [isLoading, setIsloading] = useState(false);
  const [lycee, setLycee] = useState(true);
  const [college, setCollege] = useState(true);
  const niveauColleges = [3, 4, 5, 6];
  const niveauLyces = ["premiere", "seconde", "terminal"];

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


  const RenderMessage = () => {
    if (lycee && college)
      return (
        <View style={styles.subsearch}>
          <CustomButton
            text="Lycée"
            onPress={getLycee}
            type="TERTIARY"
            style={styles.searchButton}
          />
          <CustomButton
            text="College"
            onPress={getCollege}
            type="TERTIARY"
            style={styles.searchButton}
          />
        </View>
      );
    else if (!lycee && college)
      return (
        <View style={styles.subsearch}>
          <CustomButton
            text="Retour"
            onPress={retour}
            type="TERTIARY"
            style={styles.searchButton}
          />
          {niveauLyces.map((x) => (
            <Pressable
              onPress={() => {
                getClasse(x);
              }}
              style={styles.containerP}
            >
              <Text style={styles.text}> {x} </Text>
            </Pressable>
          ))}
        </View>
      );
    else if (lycee && !college)
      return (
        <View style={styles.subsearch}>
          <CustomButton
            text="Retour"
            onPress={retour}
            type="TERTIARY"
            style={styles.searchButton}
          />

          {niveauColleges.map((x) => (
            <Pressable
              onPress={() => {
                getClasse(x);
              }}
              style={styles.containerP}
            >
              <Text style={styles.text}> {x + "eme"} </Text>
            </Pressable>
          ))}
        </View>
      );
  };


  const onSearch = async () => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + "/api/livres?search=" + search, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson.results);
        setData(resJson.results);
        setPage(resJson);
        //resetting tag filters
        if(tagFiltering.level != levels.levelNiveaux){
          requestNiveaux();
        }
      })
      .catch((error) => {console.log(error); setData([]);})
      .finally(() => setIsloading(false));
  };

  const tagSearch = async (endpoint) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + endpoint, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson.results);
        setData(resJson.results);
      })
      .catch((error) => {console.log(error); setData([]);})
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
        tagSearch("/api/livres-2?niveaux__in="+niveau.id);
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
      toRender.push((<TouchableOpacity onPress={() => {requestNiveaux()}}>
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
        tagSearch("/api/livres-2?classes__in="+classe.id);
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
                tagSearch("/api/livres-2?branches__in="+item.id);
              }}
              type="TERTIARY"
              style={styles.searchButton}
          />
      ));
      toRender.push((<TouchableOpacity onPress={() => {requestNiveaux()}}>
                        <Ionicons name="refresh-outline" color="black" size={25}/>
                    </TouchableOpacity>));
      setTagFiltering({...tagFiltering, tags: toRender, level: levels.levelBranches});
    }
  };



  const getLycee = () => {
    setLycee(false);
    setCollege(true);
  };
  const getCollege = () => {
    setLycee(true);
    setCollege(false);
  };
  const retour = () => {
    setLycee(true);
    setCollege(true);
  };
  const getClasse = async (x) => {
    let to = await getToken();
    //console.log(result);
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + to);
    fetch(API_SERVER + "/api/livres/?search=" + x)
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson);
        setData(resJson.results);
        setPage(resJson);
      });
  };
  // const onNext = () => {
  //   if (page.next == null) {
  //   } else {
  //     fetch(page.next)
  //       .then((res) => res.json())
  //       .then((resJson) => {
  //         //console.log(resJson);
  //         setPage(resJson);
  //         setData(resJson.results);
  //       })
  //       .catch(console.error)
  //       .finally(() => setIsloading(false));
  //   }
  // };
  // const onPrevious = () => {
  //   if (page.previous == null) {
  //   } else {
  //     fetch(page.previous)
  //       .then((res) => res.json())
  //       .then((resJson) => {
  //         console.log(resJson);
  //         setPage(resJson);
  //         setData(resJson.results);
  //       })
  //       .catch(console.error)
  //       .finally(() => setIsloading(false));
  //   }
  // };

  return (
    <ScrollView>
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
        <View>
          <List
            data={data}
            searchPhrase={search}
            label="chapitre"
            navigation={navigation}
          />
          <TouchableOpacity
              onPress={() => navigation.navigate("prop_livre", {
                item: data,
                navigation: navigation
              })}>
              <Text
                style={{
                  fontSize: 16,
                  alignSelf: "center",
                  textDecorationLine:  'underline',
                  color: 'blue',
                  marginBottom: 50
                }}
              >
                Répertorier un livre
              </Text>
            </TouchableOpacity>
          </View>
      )}
    {/* <Footer onPrevious={onPrevious} onNext={onNext} page={page} /> */}
    </View>
    </ScrollView>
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
});

export default SearchScreen;
