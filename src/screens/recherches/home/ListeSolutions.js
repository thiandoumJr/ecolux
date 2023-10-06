//import liraries
import { Entypo } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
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
  View,
} from "react-native";
import { API_SERVER, blue, gray } from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";
import StarRating from "../../../components/star/StarRating";

// create a component
const ListeSolutions = ({ route, navigation }) => {
  const { livre, chapitre, numExo } = route.params;
  const [exo, setExo] = useState({});
  const [isLoading, setIsloading] = useState(false); 

  useEffect(() => {
    setIsloading(true);
    requestExoAndSolutions();
  }, []
  );

  const estimatedDuration = (date) => {
      date = new Date(date);
      date = date.getTime();
      let now = new Date().getTime();
      let diff = now - date;

      //evaluation en nombre de jours
      let jours = diff/(24*60*60*1000);
      console.log(jours);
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

  const requestExoAndSolutions = async () => {
    fetch(API_SERVER + '/api/exos/?chapitre=' + chapitre.id + '&exo=' + numExo)
    .then((response) => response.json())
    .then((objectResponse) => {
      setExo(objectResponse);
    })
    .catch((error) => console.log(error))
    .finally(() => setIsloading(false));
  }

  const ItemProp = ({ item, navigation }) => (
    <Pressable
      onPress={() =>
        navigation.navigate("correction", {
          item: item,
          item2: livre,
          item10: exo,
        })
      }
      style={{ borderColor: "gray", borderTopWidth : 1, borderBottomWidth : 1, paddingVertical: 10}}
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
            {item.updated_at ? estimatedDuration(item.updated_at) : ''}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.pointdiv}>
              <View>
                <Text numberOfLines={1} style={styles.pointNote}>
                  {item.nb_correcteurs > 0 ? (
                   item.nb_points.toFixed(1) + "/20" 
                   ) : '?' }
                </Text>
                <Text style={styles.pointMesure}>points</Text>
              </View>
            </View>
            <View style={{ alignSelf: "flex-end" }}>
              <Text numberOfLines={1} style={{ fontSize: 13, marginRight: 20 }}>
                {item.nb_correcteurs > 0 ? (
                  item.nb_correcteurs + " élèves"
                  ) : 'A corriger' } 
              </Text>
            </View>
          </View>
        </View>
        <View style={{ flexDirection: "row" }}>
          <View style={{ marginRight: 5 }}>
            <Text numberOfLines={1} style={{ fontSize: 15, marginBottom: 5 }}>
              {"Explication:"}
            </Text>
          </View>
          <View style={{ marginTop: 3 }}>
            <StarRating rating={item.explication} />
          </View>
        </View>
        <View style={{ flexDirection: "row" }}>
          <View style={{ marginRight: 20 }}>
            <Text numberOfLines={1} style={{ fontSize: 15, marginBottom: 5 }}>
              {"Lisibilité: "}
            </Text>
          </View>
          <View style={{ marginTop: 3 }}>
            <StarRating rating={item.lisibilite} />
          </View>
        </View>
      </View>
    </Pressable>
  );
  const renderProp = ({ item }) => {
    return <ItemProp item={item} navigation={navigation} />;
  };

  return (
    <SafeAreaView style={{ flexDirection: 'column' }}>
      <HeaderCorr livre={livre} navigation={navigation} />
      {isLoading ? (
        <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} />
      ) : (
      <ScrollView>
      {/*<View>
        <Text
          style={[
            {
              alignSelf: "flex-start",
              fontSize: 20,
              marginVertical: 10,
              marginLeft: 10,
              fontWeight: 'bold'
            },
          ]}
        >
          Propositions de solutions:
        </Text>
        </View> */}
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
          <Text style={{ fontSize: 20 }}>Exo {exo.numero}</Text>
        </View>
      </View>

      {exo.solutions && exo.solutions.length>0 ? (
      <FlatList 
        data={exo.solutions}
        renderItem={renderProp}
        keyExtractor={(item) => item.id}
      />  ) : (
        <View style={styles.panel}>
          <Text style={{fontSize: 18}}>
            Il n'y a pas encore de propositions de solutions pour cet exercice.
          </Text>
        </View>
      ) 
      }  
      <View style={styles.button}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("sol1", {
              livre: livre,
              chapitre: chapitre,
              exo: exo,
            })
          }
        >
          <View style={{ flexDirection: "row"}}>
            <View>
              <Entypo name="light-bulb" size={30} color="#3B71F3" />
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
      <View style={{ height: 180}}>
      </View>
      </ScrollView>
    )}
    </SafeAreaView>
  );
};
//make this component available to the app 
export default ListeSolutions;

const styles = StyleSheet.create({
  pointNote: {
    fontWeight: "700",
    fontSize: 17,
    alignSelf: "center"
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
    height: 65,
    width: 70,
    borderWidth: 1,
    marginBottom: 2,
    marginTop: 7,
    paddingTop: 5,
    alignItems: "center",
    marginRight: 10,
    alignSelf: "flex-end",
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
  }
});
