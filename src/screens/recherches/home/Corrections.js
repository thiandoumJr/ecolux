//import liraries
import {
  AntDesign,
  FontAwesome5,
  Entypo,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import HeaderCorr from "../../../components/header/HeaderCorr";
import * as FileSystem from "expo-file-system";
import { shareAsync } from "expo-sharing";
import { API_SERVER } from "../../../../assets/constants";
import * as Notifications from 'expo-notifications';

// create a component
const Corrections = ({ route, navigation }) => {
  const { item } = route.params;
  const { item2 } = route.params;
  const { item10 } = route.params;
  const data = item.photos;
  //console.log(route);
  //console.log("propos de correction " + item.eleves[0].nom);


const downloadFromUrl = async () => {
  var myHeaders = new Headers();
  const filename = "correction.pdf";
  const result = await FileSystem.downloadAsync(
    API_SERVER + "/api/corrections/" + item.id + "/pdf",
    FileSystem.documentDirectory + filename
  );
  console.log(result);

  save(result.uri, filename, "application/pdf");

  fetch(API_SERVER + "/api/corrections/" + item.id + "/", {
    method: "PUT",
    headers: myHeaders,
    body: JSON.stringify({
      nb_telechargements: item.nb_telechargements + 1
    }),
  })
    .then((response) => {
      response.text();
    })
    .then((result) => console.log(result))
    .catch((error) => console.log(error));

  // Ajouter une notification après le téléchargement
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    return;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Téléchargement terminé !',
      body: `Le fichier ${filename} a été téléchargé avec succès.`,
    },
    trigger: null,
  });
};

const save = async (uri, filename, mimetype) => {
  if (Platform.OS === "android" || Platform.OS === "ios") {
    const permissions = await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
    if (permissions.granted) {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      await FileSystem.StorageAccessFramework.createFileAsync(
        permissions.directoryUri,
        filename,
        mimetype
      )
        .then(async (uri) => {
          await FileSystem.writeAsStringAsync(uri, base64, {
            encoding: FileSystem.EncodingType.Base64,
          });
        })
        .catch((e) => console.log(e));
    } else {
      shareAsync(uri);
    }
  } else {
    shareAsync(uri);
  }
};


  const Item = ({ item, navigation }) => (
    <View style={{ flexDirection: "column" }}>
      <Text style={styles.numero}>{item.numero}.</Text>
      <TouchableOpacity
        onPress={() =>
          navigation.navigate("img", {
            item: item,
            item2: data,
            item3: item2,
          })
        }
      >
        <View style={{ marginBottom: 20, marginLeft: 20, marginRight: 20 }}>
          {item.url == null ? (
            <Image
              style={{ marginLeft: 20 }}
              source={require("../../../../assets/favicon.png")}
              resizeMode="cover"
            />
          ) : (
            <Image
              style={{ height: 200 }}
              source={{ uri: item.url }}
              resizeMode="cover"
            />
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
  const render = ({ item }) => {
    return <Item item={item} navigation={navigation} />;
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <HeaderCorr item={item2} navigation={navigation}/>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <View></View>
        <View style={styles.milieu}>
          <View style={{}}>
            <Text style={{ fontSize: 20 }}>Chapitre 2</Text>
          </View>
          <View style={{}}>
            <Entypo name="dot-single" size={25} color="black" />
          </View>
          <View style={{}}>
            <Text style={{ fontSize: 20 }}>Exo 5</Text>
          </View>
        </View>
        <View style={{ marginRight: 20, marginTop: 20 }}>
          <TouchableOpacity onPress={downloadFromUrl}>
            <FontAwesome5 name="file-pdf" size={30} color="red" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.milieu2}>
        <View>
          <Text style={{ fontSize: 22, fontWeight: "bold" }}>#1 | </Text>
        </View>
        <View>
          <Text style={{ fontSize: 15 }}>200 points</Text>
          <View style={{ flexDirection: "row" }}>
            <MaterialCommunityIcons
              name="file-document-edit-outline"
              size={20}
              color="black"
            />
            <Pressable
              onPress={() =>
                navigation.navigate("note1", {
                  item: item2,
                  item1: item,
                  id_cor: item.id,
                  item10: item10,
                })
              }
            >
              <Text style={styles.note}>Noter</Text>
            </Pressable>
          </View>
        </View>
      </View>

      <FlatList
        data={data}
        renderItem={render}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
};
//make this component available to the app
export default Corrections;

const styles = StyleSheet.create({
  numero: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 10,
    marginBottom: 5,
  },
  milieu: {
    flexDirection: "row",
    alignSelf: "center",
    paddingLeft: 10,
  },
  milieu2: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 10,
  },
  note: {
    fontSize: 15,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});
