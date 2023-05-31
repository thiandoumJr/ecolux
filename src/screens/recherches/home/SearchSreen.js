import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { API_SERVER, getToken } from "../../../../assets/constants";
import CustomButton from "../../../components/customButton/CustomButton";
import Footer from "../../../components/footer/Footer";
import List from "../../../components/list/List";
import Search from "../../../components/search/Search";

const SearchScreen = ({ route }) => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState([]);
  const [isLoading, setIsloading] = useState(false);
  const [lycee, setLycee] = useState(true);
  const [college, setCollege] = useState(true);
  const navigation = useNavigation();
  const niveauColleges = [3, 4, 5, 6];
  const niveauLyces = ["premiere", "seconde", "terminal"];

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
    let result = await getToken();
    //console.log(result);
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + result);
    fetch(API_SERVER + "/api/livres?search=" + search, {
      headers: myHeaders,
    })
      .then((res) => res.json())
      .then((resJson) => {
        //console.log(resJson.results);
        setData(resJson.results);
        setPage(resJson);
      })
      .catch(console.error)
      .finally(() => setIsloading(false));
  };
  useEffect(() => {
    setIsloading(true);
    onSearch();
    return () => {};
  }, []);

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
    let result = await getToken();
    //console.log(result);
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + result);
    fetch(API_SERVER + "/api/livres/?search=" + x)
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson);
        setData(resJson.results);
        setPage(resJson);
      });
  };
  const onNext = () => {
    if (page.next == null) {
    } else {
      fetch(page.next)
        .then((res) => res.json())
        .then((resJson) => {
          //console.log(resJson);
          setPage(resJson);
          setData(resJson.results);
        })
        .catch(console.error)
        .finally(() => setIsloading(false));
    }
  };
  const onPrevious = () => {
    if (page.previous == null) {
    } else {
      fetch(page.previous)
        .then((res) => res.json())
        .then((resJson) => {
          console.log(resJson);
          setPage(resJson);
          setData(resJson.results);
        })
        .catch(console.error)
        .finally(() => setIsloading(false));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LISTE DES LIVRES</Text>
      <Search onSearch={onSearch} search={search} setSearch={setSearch} />
      <RenderMessage />
      {isLoading ? (
        <ActivityIndicator style={{ justifyContent: "center" }} />
      ) : (
        <View>
          <View
            style={{
              alignSelf: "center",
              width: 150,
              height: 30,
              marginTop: 40,
              backgroundColor: "#4CD4FF",
            }}
          >
            <Pressable
              onPress={() =>
                navigation.navigate("prop_livre", {
                  item: data,
                  navigation: navigation,
                })
              }
            >
              <Text
                style={{
                  fontSize: 16,
                  alignSelf: "center",
                }}
              >
                Proposez à Ecolux la prise en charge de votre livre
              </Text>
            </Pressable>
            </View>
            <View
            style={{
              alignSelf: "center",
              width: 150,
              height: 30,
              margin: 20,
              backgroundColor: "#4CD4FF",
            }}
          >
            <Pressable
              onPress={() =>
                navigation.navigate("profile", {
                  navigation: navigation,
                })
              }
            >
              <Text
                style={{
                  fontSize: 16,
                  alignSelf: "center",
                }}
              >
                Proposez à Ecolux la prise en charge de votre livre
              </Text>
            </Pressable>
          </View>
          <List
            data={data}
            searchPhrase={search}
            navigation={navigation}
            label="chapitre"
          />
        </View>
      )}
      <Footer
        onPrevious={onPrevious}
        onNext={onNext}
        page={page}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    justifyContent: "center",
    marginBottom: 5,
    marginLeft: 45,
    marginRight: 45,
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
