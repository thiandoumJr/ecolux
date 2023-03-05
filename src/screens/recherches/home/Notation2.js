//import liraries
import React, { useEffect, useState } from "react";

import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { API_SERVER, blue } from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";

// create a component
const Notation2 = ({ route, navigation }) => {
  const { item } = route.params;
  const { item1 } = route.params;
  const { ids } = route.params; 
  const { id_cor } = route.params; 
  const [countC, setCountC] = useState(0);
  const [countI, setCountI] = useState(0);
  const [totalActu, setTotalActu] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState('');
  const data = item1.photos;
  console.log(route);

  const onChangeDo = (text) => {
    setText(text)
  }

  const saveData = () => {
    // setTotal(((item1.nb_point*item1.nb_correcteurs)+totalActu)/item1.nb_correcteurs+1);
    console.log(total);
    setLoading(true);
    var myHeaders = new Headers();

    myHeaders.append("Content-Type", "application/json");

    fetch(API_SERVER + "/notations/" + ids + "/", {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({
        nb_point: totalActu,
        commentaire: text,
      }),
    })
      fetch(API_SERVER + "/corrections/" + id_cor + "/", {
        method: "PUT",
        headers: myHeaders,
        body: JSON.stringify({
          nb_points: total,
          nb_correcteurs: item1.nb_correcteurs + 1
        }),
      })
        .then((response) => {
          setLoading(false);
          response.text();
        })
        .then((result) => console.log(result))
        .catch((error) => console.log(error));
        navigation.navigate("note3", {
          item: item,
          item1: item1,
          ids: ids
        })
  };

  const render = ({ item }) => {
    return <Item item={item} navigation={navigation} />;
  };

  const ItemButton = ({ text, color, selected, setSelected }) => {
    const [check, setCheck] = useState(false);

    return (
      <View style={{}}>
        <Pressable
          onPress={() => {
            setSelected(text);
            console.log(selected);
            setCheck((val) => {
              return !val;
            });
          }}
          style={
            check && selected === text
              ? {
                  backgroundColor: color,
                  paddingTop: 10,
                  width: 100,
                  height: 45,
                  borderRadius: 10,
                  borderWidth: 1,
                  fontSize: 18,
                  textAlign: "center",
                }
              : {
                  backgroundColor: "#D9D9D9",
                  paddingTop: 10,
                  width: 100,
                  height: 45,
                  borderRadius: 10,
                  borderWidth: 1,
                  fontSize: 18,
                  textAlign: "center",
                }
          }
        >
          <Text style={styles.text}>{text}</Text>
        </Pressable>
      </View>
    );
  };

  const Item = ({ item }) => {
    const [selected, setSelected] = useState("");
    useEffect(() => {
      if (countC + countI == 0) {
        setTotalActu(0);
      } else {
        setTotalActu((countC / (countC + countI)) * 10);
        setTotal(
          ((item1.nb_points * item1.nb_correcteurs) + totalActu) / (item1.nb_correcteurs + 1)
        );
        console.log("total "+ total)
      }
      // console.log("je suis le premier");
      if (selected === "Correct" && countC + countI < data.length) {
        setCountC(countC + 1);
        // console.log("correcte select");
      } else if (selected === "Incorrect" && countC + countI < data.length) {
        setCountI(countI + 1);
        // console.log("correcte unselect");
        // console.log(totalActu);
      }
    }, [selected]);
    return (
      <View style={styles.item1}>
        <ItemButton
          text="Correct"
          color="green"
          setSelected={setSelected}
          selected={selected}
        />
        <View>
          <Text style={styles.text}>Question {item.numero}</Text>
        </View>
        <ItemButton
          text="Incorrect"
          color="red"
          setSelected={setSelected}
          selected={selected}
        />
      </View>
    );
  };

  return (
    <SafeAreaView>
      <HeaderCorr item={item} />
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          margin: 20,
        }}
      >
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold" }}>Notation</Text>
        </View>
        <View>
          <Text style={{ fontSize: 15, textDecorationLine: "underline" }}>
            {item1.eleve.prenom != null ? item1.eleve.prenom : "inconnu"}
            {item1.eleve.nom != null ? item1.eleve.nom : "inconnu"}
          </Text>
        </View>
        <View>
          <Pressable
            onPress={() =>
              navigation.navigate("retour", {
                item2: item,
                item: item1,
              })
            }
          >
            <Text style={styles.text}>Revoir</Text>
          </Pressable>
        </View>
      </View>

      <View>
        <FlatList
          data={data}
          renderItem={render}
          keyExtractor={(item) => item.id}
        />
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginLeft: 50,
          marginRight: 50,
        }}
      >
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold" }}>{countC}</Text>
        </View>
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold" }}>
            {totalActu} / 10
          </Text>
        </View>
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold" }}>{countI}</Text>
        </View>
      </View>
      <View style={styles.button1}>
        <Pressable onPress={saveData}>
          <Text style={styles.text}>Envoyer</Text>
        </Pressable>
      </View>
      <View style={{ alignSelf: "flex-start", marginLeft: 20 }}>
        <Text style={{ fontSize: 15, textDecorationLine: "underline" }}>
          Un commentaire ?
        </Text>
      </View>
      <View
        style={[
          styles.input,
          { width: "90%", height: "25%", marginLeft: 20, marginRight: 20 },
        ]}
      >
        <TextInput placeholder="Nombre de question" defaultValue={text} onChangeText={onChangeDo}/>
      </View>
    </SafeAreaView>
  );
};
export default Notation2;

const styles = StyleSheet.create({
  button1: {
    backgroundColor: "#4CD4FF",
    alignSelf: "center",
    borderRadius: 10,
    width: 100,
    marginTop: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "black",
  },
  input: {
    marginTop: 25,
    width: "67%",

    borderColor: "#000000",
    borderWidth: 1,

    padding: 5,

    marginVertical: 5,
    alignSelf: "center",
    fontSize: 20,
  },
  item1: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginLeft: 20,
    marginRight: 20,
    borderRadius: 10,
    backgroundColor: "#D9D9D9",
    height: 48,
    alignItems: "center",
    marginBottom: 10,
  },
  text: {
    fontSize: 18,
    textAlign: "center",
  },
});
