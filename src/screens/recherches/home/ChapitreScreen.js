//import liraries
import { Ionicons } from "@expo/vector-icons";
import React, { useState, useEffect, useContext } from "react";
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Pressable, Alert
} from "react-native";
import { API_SERVER, blue, gray } from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";
import FastSearch from "../../../components/in-chap/FastSearch";
import { AuthContext } from "../../../navigation/index";
import { savePreferredBooks } from "../../../navigation/UserData";

// create a component
const ChapitreScreen = ({ route, navigation }) => {
  const { idLivre } = route.params;
  const {preferredBooks, setPreferredBooks} = useContext(AuthContext);
  const [livre, setLivre] = useState({});
  const [exos, setExos] = useState([]);
  const [itemCh, setItemCh] = useState({});
  const [indexChecked, setIndexChecked] = useState(0);
  const [isLoading, setIsloading] = useState(true); 
  const [isPreferredBook, setIsPreferredBook] = useState(preferredBooks.includes(idLivre));
 
  /*
  const [itemExo, setItemExo] = useState(item);
  const [nbreExo, setNbreExo] = useState(0);
  const [countC, setCountC] = useState(0);
  const [countE, setCountE] = useState(0);
  const [itemHeader, setItemHeader] = useState(item);
   */

  useEffect(() => {
    if (livre.chapitres && (livre.chapitres.length != 0)) {
      setItemCh(livre.chapitres[0]);
        //setExos(item.exos);
      setIndexChecked(livre.chapitres[0].id);
      constructExos(livre.chapitres[0].nbre_exos);  
    }else if(!livre.id){
      requestLivre();
    }
    
  }, [livre]
  );

  const requestLivre = async () => {
    fetch(API_SERVER + '/api/livres/' + idLivre)
    .then((response) => response.json())
    .then((objectResponse) => {
      //console.log(objectResponse); 
      setLivre(objectResponse);
    })
    .catch((error) => console.log(error))
    .finally(() => setIsloading(false));
  }


 /* const onPlusC = () => setCountC(countC + 1);
  const onMoinsC = () => setCountC(countC - 1);
  const onPlusE = () => setCountE(countE + 1);
  const onMoinsE = () => setCountE(countE - 1);
  const onSearch1 = () => setIndexChecked(countC); 
  console.log(data); */


  //const exos = item.chapitres[item.chapitres[item.id].id].exos;

  const constructExos = async (nbreExos) => {
    let data = [];
    for(let i=1; i<=nbreExos; i++){
      data[i-1] = i;
    }
    setExos([...data]);
  }

  const ItemCh = ({ item, navigation }) => (
    <TouchableOpacity
      onPress={() => {
        setItemCh(item);
        //setExos(item.exos);
        setIndexChecked(item.id);
        constructExos(item.nbre_exos);
      }}
      style={{ flexDirection: "row", marginVertical: 0, borderColor: "black", borderTopWidth: 1, borderBottomWidth: 1, borderRightWidth: 1, paddingVertical: 5 }}
    >
            <Text
              style={[
                styles.itemTitle,
                {alignSelf: 'flex-start'},
                indexChecked == item.id
                  ? { fontSize: 15, fontWeight: "bold", color: blue}
                  : {},
              ]}
            >Chapitre {item.numero}</Text>
            {indexChecked == item.id && (
              <Ionicons name='chevron-forward-circle-outline' color='black' size={20} style={{marginLeft: 10}}/>
            )}
    </TouchableOpacity>
  );
  const ItemExo = ({ item, navigation }) => (
    <TouchableOpacity
      onPress={() =>
         navigation.navigate("solutions", {
          livre: livre,
          chapitre: itemCh,
          numExo: item,
         }) 
      }
      style={{ flexDirection: "row", justifyContent: "flex-start", marginVertical: 0, borderColor: "black", borderTopWidth: 1, borderBottomWidth: 1, borderLeftWidth: 1, paddingVertical: 5}}
    >      
            <Text style={[styles.itemTitle, {}]}>
            <Ionicons name='search-outline' color='black' size={15}/>  Solution Exo {item}
            </Text>

    </TouchableOpacity>
  );

  const renderChap = ({ item }) => {
    return <ItemCh item={item} navigation={navigation} />;
  };
  const renderExo = ({ item }) => {
    return <ItemExo item={item} navigation={navigation} />;
  };


  const removeFromPreferredBooks = (id) => {
    let set = preferredBooks.filter((val) => val != id);
    if (!savePreferredBooks(set)){
      setIsPreferredBook((i) => !i);
    }else{
      setPreferredBooks([...set]);
    }
  }

  const addInPreferredBooks = (id) => {
    if (!preferredBooks.includes(id)){
      if (!savePreferredBooks([...preferredBooks, id])){
        setIsPreferredBook((i) => !i);
      }else{
        setPreferredBooks((p) => {return [...p, id]});
        Alert.alert('favoris', "Livre ajouté aux favoris! Il s'affichera à la prochaine ouverture de l'app!");
      }
    }
  }


  return (
    <SafeAreaView style={styles.content}>
      <HeaderCorr livre={livre} navigation={navigation} />

      {isLoading ? (
        <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} />
      ) : (
       /*<FastSearch
        onMoinsE={onMoinsE}
        onPlusE={onPlusE}
        onMoinsC={onMoinsC}
        onPlusC={onPlusC}
        countC={countC}
        countE={countE}
        setIndexChecked={onSearch1}
      />
      <View style={{ flexDirection: "row" }}>
        <View
          style={{
            flex: 1,
            height: 2,
            backgroundColor: "black",
            marginTop: 20,
          }}
        />
      </View> */
      (!(livre.chapitres) || (livre.chapitres.length == 0)) ?
          (
            <View style={{marginTop: 10, flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
            <View style={styles.panel}>
              <Text style={{fontSize: 18}}>
                Recherche sans résultat.
              </Text>
            </View>
            <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("rechercher")}>
                <Text style={{...styles.normalText, padding: 5}}>
                  <Ionicons name='arrow-undo-circle-outline' color='black' size={20}/> Retour
                </Text>
            </TouchableOpacity>
            </View>
        )
      : (
        <ScrollView>
        {livre.description && livre.description.trim() &&
            <Text style={{...styles.normalText, padding: 5, marginTop: 10, marginBottom: 20, marginHorizontal: 10, backgroundColor: blue, borderRadius: 10}}>
              <Text style={{fontWeight: "bold",}}>
                <Ionicons name='notifications-circle' color='black' size={20}/> NB: {"\n"}
              </Text>
              <Text>{livre.description}</Text>
            </Text>
        }
        <View style={{ flexDirection: "row" }}>
          <View style={{ width: "50%" }}>
            <FlatList
              data={livre.chapitres}
              renderItem={renderChap}
              keyExtractor={(item) => item.id}
            />
          </View>
          <View style={{ width: "50%" }}>
            <FlatList
              data={exos}
              renderItem={renderExo}
              keyExtractor={(item) => item}
            />
          </View>
        </View>
        </ScrollView>
      )  
    )}

    {isPreferredBook?
      <TouchableOpacity style={{position: "absolute", bottom: 5, right: 5}} 
        onPress={() => {
        setIsPreferredBook((i) => !i);
        removeFromPreferredBooks(idLivre);
        }}>
          <Ionicons name='heart' color={blue} size={40}/>
      </TouchableOpacity>
    :
      <TouchableOpacity style={{position: "absolute", bottom: 5, right: 5}} 
        onPress={() => {
        setIsPreferredBook((i) => !i);
        addInPreferredBooks(idLivre);
        }}>
          <Ionicons name='heart-outline' color={blue} size={40}/>
      </TouchableOpacity>
    }

    </SafeAreaView>
  );
};
//make this component available to the app
export default ChapitreScreen;

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  item: {
    flexDirection: "row",
  },
  itemTitle: {
    fontSize: 15,
    marginBottom: 4,
    marginLeft: 20,
  },
  i404: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '50%'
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
  normalText: {
    fontSize: 18,
    color: 'black'
  }, 
  btn: {
    borderColor: 'gray',
    borderRadius: 10,
    borderWidth: 1,
    color: 'gray',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    marginBottom: 15,
    width: 120
  }
});
