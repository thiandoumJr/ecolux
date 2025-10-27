//import liraries
import { useState } from "react";

import { AntDesign, FontAwesome } from "@expo/vector-icons";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { API_SERVER } from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";

// create a component
const Notation2 = ({ route, navigation }) => {
  const { item } = route.params;
  const { item1 } = route.params;
  const { id_not } = route.params;
  const { id_cor } = route.params;
  const { item10 } = route.params;
  const [countC, setCountC] = useState(0);
  const [countI, setCountI] = useState(0);
  const [totalActu, setTotalActu] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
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
    myHeaders.append("Authorization", "Token "+token);
    fetch(API_SERVER + "/api/notations/" + id_not + "/", {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({
        nb_point: totalActu,
        commentaire: text,
      }),
    });
    fetch(API_SERVER + "/api/corrections/" + id_cor + "/", {
      method: "PUT",
      headers: myHeaders,
      body: JSON.stringify({
        nb_points: Math.round(total*10)/10,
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
    return <Item item={item} navigation={navigation} />;
  };

  const ItemButton = ({ text, color, selected, setSelected, setCountC, setCountI }) => {
    const [check, setCheck] = useState(false);

    return (
      <View style={{}}>
        <Pressable
          onPress={() => {

            setSelected(text);
           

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
                  backgroundColor: "grey",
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
          <Text style={{...styles.text, fontFamily: "OpenSansRegular"}}>{text}</Text>
        </Pressable>
      </View>
    );
  };

  const Item = ({ item }) => {
    const [selected, setSelected] = useState("");




    // useEffect(() => {
    //   if (countC + countI == 0) {
    //     setTotalActu(0);
    //   } else {
    //     setTotalActu((countC / (countC + countI)) * 20);
    //     setTotal(
    //       (item1.nb_points * item1.nb_correcteurs + totalActu) /
    //         (item1.nb_correcteurs + 1)
    //     );
    //   }
    //   // console.log("je suis le premier");
    //   if (selected === "Correct" && countC + countI <0) {
    //     setCountC(countC + 1);
    //     // console.log("correcte select");
    //   } else if (selected === "Incorrect" && countC + countI < 0) {
    //     setCountI(countI + 1);
    //     // console.log("correcte unselect");
    //     // console.log(totalActu);
    //   }
    // }, [selected]);
    return (
      <View style={styles.item1}>
        <ItemButton
          text="Correct"
          color="green"
          setSelected={setSelected}
          selected={selected}
          setCountC={setCountC}
          setCountI={setCountI}
        />
        <View>
          <Text style={{...styles.text, fontFamily: "OpenSansRegular"}}>Question {item.numero}</Text>
        </View>
        <ItemButton
          text="Incorrect"
          color="red"
          setSelected={setSelected}
          selected={selected}
          setCountC={setCountC}
          setCountI={setCountI}
        />
      </View>
    );
  };

  return (
    <SafeAreaView>
      <HeaderCorr item={item} navigation={navigation}/>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          margin: 20,
        }}
      >
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold", }}>Notation</Text>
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
              <Text style={{...styles.text, fontFamily: "OpenSansRegular"}}>Revoir</Text>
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
              fontWeight: "bold",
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
          <Text style={{ fontSize: 22, fontWeight: "bold", }}>{countC}</Text>
        </View>
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold", }}>
            {totalActu} / 20
          </Text>
        </View>
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold",}}>{countI}</Text>
        </View>
      </View>
      <View style={styles.button1}>
        <Pressable onPress={saveData}>
          <Text style={{fontSize: 20, textAlign: "center"}}>Suivant</Text>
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
          style={{fontFamily: "OpenSansRegular", fontSize: 18}}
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
    height: 35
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
