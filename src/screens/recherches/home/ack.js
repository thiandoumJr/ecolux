//import liraries
import { useEffect, useState } from "react";

import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { blue } from "../../../../assets/constants";
import HeaderCorr from "../../../components/header/HeaderCorr";

// create a component
const Notation2 = ({ route, navigation }) => {
  const { item } = route.params;
  const { item1 } = route.params;
  const [countC, setCountC] = useState(0);
  const [countI, setCountI] = useState(0);
  const data = item1.photos;
  let cpt = 0;

  const render = ({ item }) => {
    return <Item item={item} navigation={navigation} />;
  };

  const ItemButton = ({ text, color, selected, setSelected }) => {
    const [check, setCheck] = useState(false);
    const [count, setCount] = useState(0);
    useEffect(() => {}, [selected]);
    return (
      <View style={{}}>
        <Pressable
          onPress={() => {
            setSelected(text);
            //console.log(selected);
            setCheck((val) => {
              return !val;
            });
            //text==="Incorrect"?setCountI(countI+1):setCountC(countC+1)
            
          }}
          style={
            check && selected === text
              ? 
                {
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
          <Text style={[{...styles.text, fontFamily: "OpenSansRegular", fontSize: 18}]}>{text}</Text>
        </Pressable>
      </View>
    );
  };

  const Item = ({ item }) => {
    const [selected, setSelected] = useState("");

    return (
      <View style={styles.item1}>
        <ItemButton
          text="Correct"
          color="green"
          setSelected={setSelected}
          selected={selected}
        />
        <View>
          <Text style={[{...styles.text, fontFamily: "OpenSansRegular", fontSize: 18}]}>Question {item.numero}</Text>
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
          <Text style={{ fontSize: 22, fontFamily: "OpenSansBold" }}>Notation</Text>
        </View>
        <View>
          <Text style={{ fontSize: 15, textDecorationLine: "underline", fontFamily: "OpenSansRegular" }}>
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
            <Text style={{...styles.text, fontFamily: "OpenSansRegular"}}>Revoir</Text>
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
          <Text style={{ fontSize: 22, fontFamily: "OpenSansBold" }}>{countC}</Text>
        </View>
        <View>
          <Text style={{ fontSize: 22, fontFamily: "OpenSansBold" }}>
            {countC + countI == 0
              ? 0
              : Math.round((countC / (countC + countI)) * 10)}{" "}
            / 10
          </Text>
        </View>
        <View>
          <Text style={{ fontSize: 22, fontFamily: "OpenSansBold" }}>{countI}</Text>
        </View>
      </View>
      <View style={styles.button1}>
        <Pressable>
          <Text style={[{...styles.text, fontFamily: "OpenSansRegular"}]}>Envoyer</Text>
        </Pressable>
      </View>
      <View style={{ alignSelf: "flex-start", marginLeft: 20 }}>
        <Text style={{ fontSize: 15, textDecorationLine: "underline", fontFamily: "OpenSansRegular" }}>
          Un commentaire ?
        </Text>
      </View>
      <View
        style={[
          styles.input,
          { width: "90%", height: "25%", marginLeft: 20, marginRight: 20 },
        ]}
      >
        <TextInput placeholder="Nombre de question" style={{fontFamily: "OpenSansRegular", fontSize: 18}} />
      </View>
    </SafeAreaView>
  );
};
export default Notation2;

const styles = StyleSheet.create({
  bord: {
    borderRadius: 10,
    borderColor: "#000000",
    borderWidth: 1,
    margin: 20,
    padding: 20,
  },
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
  text: {
    fontSize: 18,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#4CD4FF",
    alignSelf: "center",
    borderRadius: 10,
    width: 100,
    marginTop: 50,
    marginBottom: 15,
  },

  bande: {
    flexDirection: "row",
    backgroundColor: blue,
    height: 110,
    marginBottom: 5,
    borderBottomColor: "black",
    borderBottomWidth: 2,
  },
  right: {
    fontSize: 15,
  },
  titleLivre: {
    fontSize: 30,
    marginBottom: 10,
    marginTop: 20,
  },
  imageH: {
    width: 70,
    height: 80,
    borderRadius: 10,
    margin: 10,
    marginTop: 20,
  },
  normalTextH: {
    fontSize: 20,
  },
  left: {
    alignSelf: "center",
    justifyContent: "center",
  },
  contentH: {
    flex: 1,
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
});
