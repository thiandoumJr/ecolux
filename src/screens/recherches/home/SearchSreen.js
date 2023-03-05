import React, { useState, useEffect } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AntDesign, Entypo, MaterialCommunityIcons } from "@expo/vector-icons";
import { API_SERVER } from "../../../../assets/constants";
import Search from "../../../components/search/Search";
import Footer from "../../../components/footer/Footer";
import Header from "../../../components/header/Header";
import List from "../../../components/list/List";
import CustomButton from "../../../components/customButton/CustomButton";
import { useNavigation } from "@react-navigation/native";

const SearchScreen = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState([]);
  const [isLoading, setIsloading] = useState(false);
  const [lycee, setLycee] = useState(true);
  const [college, setCollege] = useState(true);
  const navigation = useNavigation();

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
          <Pressable
            onPress={() => {
              getClasse("seconde");
            }}
            style={styles.containerP}
          >
            <Text style={styles.text}>Seconde</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              getClasse("premiere");
            }}
            style={styles.containerP}
          >
            <Text style={styles.text}>Première</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              getClasse("terminal");
            }}
            style={styles.containerP}
          >
            <Text style={styles.text}>Terminal</Text>
          </Pressable>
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
          <Pressable
            onPress={() => {
              getClasse(6);
            }}
            style={styles.containerP}
          >
            <Text style={styles.text}>6eme</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              getClasse(5);
            }}
            style={styles.containerP}
          >
            <Text style={styles.text}>5eme</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              getClasse(4);
            }}
            style={styles.containerP}
          >
            <Text style={styles.text}>4eme</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              getClasse(3);
            }}
            style={styles.containerP}
          >
            <Text style={styles.text}>3eme</Text>
          </Pressable>
        </View>
      );
  };
  const onSearch = () => {
    fetch(API_SERVER + "/livres?search=" + search)
      .then((res) => res.json())
      .then((resJson) => {
        console.log(resJson.results);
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
  const getClasse = (x) => {
    fetch(API_SERVER + "/livres/?search=" + x)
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
          console.log(resJson);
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
        <List
          data={data}
          searchPhrase={search}
          navigation={navigation}
          label="chapitre"
        />
      )}
      {/* <TouchableOpacity
        style={styles.rightp}
        onPress={() =>
          navigation.navigate("note1")
        }
      >
        <AntDesign name="right" size={30} color="black" />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.rightp}
        onPress={() =>
          navigation.navigate("note2")
        }
      > 
        <AntDesign name="left" size={30} color="black" />
      </TouchableOpacity>*/}
      <Footer onPrevious={onPrevious} onNext={onNext} page={page} />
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
});

export default SearchScreen;
