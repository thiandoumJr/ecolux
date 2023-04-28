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
import { API_SERVER, blue, getToken } from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";
import { AntDesign, FontAwesome } from "@expo/vector-icons";

const TEXT_CORRECT = "Correct";
const TEXT_WRONG = "InCorrect";
const COLOR_CORRECT = "green";
const COLOR_WRONG = "red";

const ItemButton = ({ text, color, selected, setSelected, setScore }) => {
  const handleChange = () => {
    if (selected !== text) {
      setSelected(text);

      if (text === TEXT_CORRECT) setScore(1);
      else if (text === TEXT_WRONG) setScore(-1);
    } else {
      setSelected("");
      setScore(0);
    }
  };

  return (
    <View style={{}}>
      <Pressable
        onPress={() => handleChange()}
        style={
          selected === text
            ? {
                ...styles.btnAnswer,
                backgroundColor: color,
              }
            : {
                ...styles.btnAnswer,
              }
        }
      >
        <Text style={styles.text}>{text}</Text>
      </Pressable>
    </View>
  );
};

const Item = ({ item, itemScores, setItemScores }) => {
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);

  useEffect(() => {
    setItemScores(
      itemScores.map((elm) => {
        return elm.k == item.id ? { k: item.id, v: score } : elm;
      })
    );
  }, [score]);

  return (
    <View style={styles.item1}>
      <ItemButton
        text={TEXT_CORRECT}
        color={COLOR_CORRECT}
        setSelected={setSelected}
        selected={selected}
        setScore={setScore}
      />
      <View>
        <Text style={styles.text}>Question {item.numero}</Text>
      </View>
      <ItemButton
        text={TEXT_WRONG}
        color={COLOR_WRONG}
        setSelected={setSelected}
        selected={selected}
        setScore={setScore}
      />
    </View>
  );
};

// create a component
const Notation2 = ({ route, navigation }) => {
  const { item } = route.params;
  const { item1 } = route.params;
  const { id_not } = route.params;
  const { id_cor } = route.params;
  const { item10 } = route.params;

  const [loading, setLoading] = useState(false);

  const [itemScores, setItemScores] = useState([]);

  useEffect(() => {}, [itemScores]);

  const calcNegativeScore = () =>
    itemScores.reduce((t, elm, idx) => (elm?.v < 0 ? t + elm.v : t), 0);
  const calcPositiveScore = () =>
    itemScores.reduce((t, elm, idx) => (elm?.v > 0 ? t + elm.v : t), 0);
  const calcTotalScore = () =>
    (calcPositiveScore() / (-calcNegativeScore() + calcPositiveScore())) * 20;

  const [text, setText] = useState("");
  const data = item1.photos;

  const onChangeDo = (text) => {
    setText(text);
  };

  const saveData = async () => {
    const token = await getToken();
    setLoading(true);
    var myHeaders = new Headers();

    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + token);
    fetch(API_SERVER + "/api/notations/" + id_not + "/", {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({
        nb_point: calcTotalScore(),
        commentaire: text,
      }),
    });
    fetch(API_SERVER + "/api/corrections/" + id_cor + "/", {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({
        nb_points: calcTotalScore(),
        nb_correcteurs: item1.nb_correcteurs + 1,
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
      id_not: id_not,
      id_cor: id_cor,
      item10: item10,
    });
  };

  const render = ({ item }) => {
    let filteredArray = itemScores.filter((elm) => elm.k == item.id);

    if (filteredArray.length == 0) itemScores.push({ k: item?.id, v: 0 });

    return (
      <Item
        item={item}
        navigation={navigation}
        itemScores={itemScores}
        setItemScores={setItemScores}
      />
    );
  };

  return (
    <SafeAreaView>
      <HeaderCorr item={item} navigation={navigation} />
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
        <View style={{ flexDirection: "row" }}>
          <View style={{ marginTop: 5 }}>
            <FontAwesome name={"eye"} size={15} />
          </View>
          <View style={{ marginLeft: 5 }}>
            <Pressable
              onPress={() =>
                navigation.navigate("correction", {
                  item2: item,
                  item: item1,
                })
              }
            >
              <Text style={styles.text}>Revoir</Text>
            </Pressable>
          </View>
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginLeft: 20,
          marginRight: 20,
          marginBottom: 10,
        }}
      >
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"left"} size={25} />
        </View>
        <View
          style={{
            borderRadius: 50,
            alignSelf: "center",
            width: 33,
            height: 33,
            borderColor: "black",
            borderWidth: 1.5,
          }}
        >
          <Text
            style={{
              fontWeight: "900",
              alignSelf: "center",
              marginTop: 5,
            }}
          >
            2
          </Text>
        </View>
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"right"} size={25} />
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
          <Text style={{ fontSize: 22, fontWeight: "bold" }}>
            {calcPositiveScore()}
          </Text>
        </View>
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold" }}>
            {calcTotalScore()} / 20
          </Text>
        </View>
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold" }}>
            {-calcNegativeScore()}
          </Text>
        </View>
      </View>
      <View style={styles.button1}>
        <Pressable onPress={saveData}>
          <Text style={{ fontSize: 20, textAlign: "center" }}>Suivant</Text>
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
        <TextInput
          placeholder="Nombre de question"
          defaultValue={text}
          onChangeText={onChangeDo}
        />
      </View>
    </SafeAreaView>
  );
};
export default Notation2;

const styles = StyleSheet.create({
  button1: {
    backgroundColor: "#4CD4FF",
    alignSelf: "center",
    justifyContent: "center",
    borderRadius: 10,
    width: 100,
    marginTop: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "black",
    height: 35,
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

  btnAnswer: {
    backgroundColor: "grey",
    paddingTop: 10,
    width: 100,
    height: 45,
    borderRadius: 10,
    borderWidth: 1,
    fontSize: 18,
    textAlign: "center",
  },
});
