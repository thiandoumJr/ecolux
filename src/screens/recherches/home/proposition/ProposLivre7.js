import React, { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { API_SERVER, getToken } from "../../../../../assets/constants";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";

const ProposLivre7 = ({ route, navigation }) => {
  const { nbre_chap, id_livre } = route.params;


  let nbreExo = {}

  const __saveExos = async () => {
    // setIsLoading(true);
    const token = await getToken();

    const chapitres = [];

    for(let key in nbreExo) {
      chapitres.push(
        {
          titre: "Chapitre " + (Number(key) + 1 ),
          nbre_exos: nbreExo[key],
        }
      )
    }

    try {
        console.log(chapitres);
        const response = await fetch(
          API_SERVER + "/api/livres/" + id_livre + "/",
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Token " + token,
            },
            body: {
              chapitres
            },
          }
        )

        const responseBody = await response.json();
        console.log("File uploaded successfully:", responseBody);
      alert("upload successfully");
      //navigation.goBack();
    } catch (error) {
      console.log(error)
      alert("impossible de se connecter au serveur");
    }
  };


  //   try {
  //     for (let key in nbreExo) {
  //       const response = await fetch(
  //         API_SERVER + "/api/livres/" + id_livre + "/",
  //         {
  //           method: "PUT",
  //           headers: {
  //             "Content-Type": "application/json",
  //             Authorization: "Token " + result,
  //           },
  //           body: JSON.stringify({
  //             nbr,
  //           }),
  //         }
  //       )

  //       const responseBody = await response.json();
  //       console.log("File uploaded successfully:", responseBody);
  //     }
  //     alert("upload successfully");
  //     //navigation.goBack();
  //   } catch (error) {
  //     alert("impossible de se connecter au serveur");
  //   }
  // };





  const Entete = () => {
    return (
      <View
        style={{
          flexDirection: "row",
          borderBottomWidth: 2,
          justifyContent: "space-between",
          marginBottom: 10,
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>Chapitres </Text>
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>Nombre d'exos</Text>
      </View>
    );
  };
  const Item = ({ index, nbreExo }) => {
    const [number, setNumber] = useState('');

    return (
      <View
        style={{
          flexDirection: "row",
          borderBottomWidth: 1,
          justifyContent: "space-between",
        }}
      >
        <View style={{ marginTop: 10 }}>
          <Text>chapitre {index + 1}</Text>
        </View>
        <View style={{ flexDirection: "row", marginBottom: 10 }}>
          <View>
            <TextInput
              style={{
                height: 30,
                width: 60,
                borderWidth: 1,
                marginTop: 5,
                alignSelf: "center",
                paddingHorizontal: 10,
              }}
              keyboardType = 'numeric'
              maxLength={2}
              onChangeText={ 
                (text) => {

                  if(parseInt(text))
                  nbreExo[index] = parseInt(text);
                }
              }
            />
          </View>
          <View style={{ marginTop: 10, marginLeft: 10 }}>
            <Text>exos</Text>
          </View>
        </View>
      </View>
    );
  };
  const chaps = [];

  useEffect(() => {
    Render();
    return () => {};
  }, []);

  const Render = () => {
    for (let index = 0; index < nbre_chap; index++) {

      chaps.push(
        <Item key={index} index={index} nbreExo={nbreExo} />
      );
    }
    return chaps;
  };

  return (
    <View>
      <ScrollView>
        <HeaderPropos1 navigation={navigation} />
        <View
          style={{
            borderRadius: 10,
            borderColor: "#000000",
            borderWidth: 1,
            margin: 20,
            padding: 20,
            backgroundColor: "#E8E8E8",
          }}
        >
          <Text
            style={{
              fontWeight: "900",
              fontSize: 20,
            }}
          >
            Squelette du livre
          </Text>
          <Text style={{ fontSize: 16, marginBottom: 20 }}>
            Indiquez le nombre d'exercices de chaque chapitre:
          </Text>
          <Entete />
          {chaps}
          <Render />
          <View
            style={{
              backgroundColor: "#40D628",
              alignSelf: "center",
              borderRadius: 5,
              width: 100,
              marginTop: 30,
              marginBottom: 10,
              borderWidth: 1,
              borderColor: "black",
              height: 30,
              justifyContent: "center",
            }}
          >
            <Pressable
              onPress={__saveExos}
            >
              <Text style={{ fontSize: 15, textAlign: "center" }}>
                Finaliser
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({});
export default ProposLivre7;
