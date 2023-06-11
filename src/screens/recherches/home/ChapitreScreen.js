//import liraries
import { AntDesign } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import HeaderCorr from "../../../components/header/HeaderCorr";
import FastSearch from "../../../components/in-chap/FastSearch";

// create a component
const ChapitreScreen = ({ route, navigation }) => {
  const { item } = route.params;
  const [exos, setExos] = useState([]);
  const [itemHeader, setItemHeader] = useState(item);
  const [itemCh, setItemCh] = useState(item);
  const [itemExo, setItemExo] = useState(item);
  const [nbreExo, setNbreExo] = useState(0);
  const data = item.chapitres;
  const [countC, setCountC] = useState(0);
  const [countE, setCountE] = useState(0);
  const [indexChecked, setIndexChecked] = useState(0);
  const onPlusC = () => setCountC(countC + 1);
  const onMoinsC = () => setCountC(countC - 1);
  const onPlusE = () => setCountE(countE + 1);
  const onMoinsE = () => setCountE(countE - 1);
  const onSearch1 = () => setIndexChecked(countC);
  console.log(data);
  //const exos = item.chapitres[item.chapitres[item.id].id].exos;
  if (item.chapitres[0] == undefined) {
    return (
      <SafeAreaView style={styles.i404}>
        <TouchableOpacity onPress={() => navigation.navigate("rechercher")}>
          <Text style={[styles.itemTitle, { fontSize: 22 }]}>
            Pas de chapitres pour ce livre
          </Text>
          <AntDesign
            name="leftcircle"
            size={30}
            color="black"
            style={styles.i404}
          />
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const ItemCh = ({ item, navigation }) => (
    <TouchableOpacity
      onPress={() => {
        setItemCh(item);
        //setExos(item.exos);
        setIndexChecked(item.id);
        {
          indexChecked == item.id ? setItemExo(item.exos[indexChecked]) : null;
        }
      }}
    >
      <View>
        <View style={styles.content}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text
              numberOfLines={1}
              style={[
                styles.itemTitle,
                indexChecked == item.id
                  ? { fontSize: 15, fontWeight: "bold" }
                  : {},
              ]}
            >
              {item.titre}
            </Text>
            {indexChecked === item.id && (
              <AntDesign name="right" size={20} color="black" />
            )}
          </View>

          <View style={{ flexDirection: "row" }}>
            <View
              style={{
                flex: 1,
                height: 1,
                backgroundColor: "black",
              }}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
  const ItemExo = ({ item, navigation }) => (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate("propos", {
          item: item,
          item2: itemHeader,
          item3: itemCh,
          item4: itemExo,
        })
      }
    >
      <View style={[styles.item]}>
        <View style={styles.content}>
          {item != undefined ? (
            <Text numberOfLines={1} style={[styles.itemTitle, {}]}>
              {item.titre}
            </Text>
          ) : (
            <Text style={styles.itemTitle}>Pas de chapitres</Text>
          )}
          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 1, height: 1, backgroundColor: "black" }} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderChap = ({ item }) => {
    return <ItemCh item={item} navigation={navigation} />;
  };
  const renderExo = ({ item }) => {
    return <ItemExo item={item} navigation={navigation} />;
  };

  const chaps = [];

  const Render = () => {
    for (let index = 0; index < nbre_chapitre; index++) {
      chaps.push(<Item key={index} index={index} nbreExo={nbreExo} />);
    }
    return chaps;
  };

  return (
    <SafeAreaView style={styles.content}>
      <HeaderCorr item={item} navigation={navigation} />
      <FastSearch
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
      </View>
      {item.chapitres ? (
        <View style={{ flexDirection: "row" }}>
          <View style={{ width: "50%" }}>
            <FlatList
              data={data}
              renderItem={renderChap}
              keyExtractor={(item) => item.id}
            />
          </View>
          <View style={{ width: "50%" }}>
            <FlatList
              data={exos}
              renderItem={renderExo}
              //keyExtractor={(item) => item.id}
            />
          </View>
        </View>
      ) : (
        <Item404 />
      )}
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
    flex: 1,
    alignSelf: "center",
    justifyContent: "center",
  },
});
