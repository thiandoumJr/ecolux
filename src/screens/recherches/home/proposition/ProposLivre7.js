import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { FlatList } from "react-native-web";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";

const ProposLivre7 = ({ route, navigation }) => {
  const [username, setUsername] = useState("");
  const [data, setData] = useState([
    { id: 1 },
    { id: 2 },
    { id: 3 },
    { id: 4 },
    { id: 5 },
  ]);
  const Entete = () => {
    return (
      <View
        style={{
          flexDirection: "row",
          borderBottomWidth: 2,
          justifyContent: "space-between",
          marginBottom: 10
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>Chapitres </Text>
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>Nombre d'exos</Text>
      </View>
    );
  };
  const Item = ({ username, setUsername, num }) => {
    return (
      <View
        style={{
          flexDirection: "row",
          borderBottomWidth: 1,
          justifyContent: "space-between",
        }}
      >
        <View style={{ marginTop: 10 }}>
          <Text>chapitre {num}</Text>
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
              defaultValue={username}
              onChangeText={setUsername}
            />
          </View>
          <View style={{ marginTop: 10, marginLeft: 10 }}>
            <Text>exos</Text>
          </View>
        </View>
      </View>
    );
  };

  const Render = ({ item }) => {
    return <Item num={item.id} username={username} setUsername={setUsername} />;
  };

  return (
    <View>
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
        <Text
          style={{
            fontSize: 16,
            marginBottom: 20,
          }}
        >
          Indiquez le nombre d’exercices de chaque chapitre:
        </Text>
        {/* <FlatList
          data={data}
          renderItem={Render}
          keyExtractor={(item) => item.id}
        /> */}
        <Entete />
        <Item num={1} username={username} setUsername={setUsername} />
        <Item num={1} username={username} setUsername={setUsername} />
        <Item num={1} username={username} setUsername={setUsername} />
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
            onPress={() =>
              navigation.navigate("prop_livre5", {
                navigation: navigation,
              })
            }
          >
            <Text style={{ fontSize: 15, textAlign: "center" }}>Finaliser</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({});
export default ProposLivre7;
