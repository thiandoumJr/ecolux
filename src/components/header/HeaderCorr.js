import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import { blue } from "../../../assets/constants";

const HeaderCorr = ({livre, navigation }) => {

  const renderMatieres = (matieres) => {
    let toRender = [], i=0;
    for (i=0; i<matieres.length -1; i++) {
      toRender[i] = (<Text>{matieres[i].nom} ,</Text>);
    }
    toRender[i] = (<Text>{matieres[i].nom}</Text>);
    return toRender;
  }

  const renderClassesAndBranches = (classes, branches) => {
    let toRender = [];
    for (let i=0; i<classes.length; i++) {
      let branchesToRender = "";
      let classe = classes[i];
      for (let j=0; j<branches.length; j++) {
        let branche = branches[j];
        if (branche.classe == classe.id) {
          branchesToRender = branchesToRender + branche.nom + ', ';
        }
      }
      //delete the last two characters ', '
      if (branchesToRender.length > 2) {
        branchesToRender = branchesToRender.slice(0, branchesToRender.length - 2);
      }
      toRender[i] = (<Text>{classe.nom} {branchesToRender}</Text>);
    }
    return toRender;
  }


  return (
    <View style={styles.bande}>
      <TouchableOpacity
        style={styles.left}
        // onPress={() =>
        //   navigation.navigate("chapitre", {
        //     item: item,
        //   })
        // }
        onPress={() => navigation.goBack()}
      >
        <AntDesign name="left" size={40} color="black" />
      </TouchableOpacity>
      <View>
        {livre.couverture == null ? (
          <Image
            style={styles.imageH}
            source={require("../../../assets/favicon.png")}
            resizeMode="contain"
          />
        ) : (
          <Image
            style={styles.imageH}
            source={{ uri: livre.couverture }}
            resizeMode="cover"
          />
        )}
      </View>
      <View style={styles.contentH}>
        <Text numberOfLines={1} style={styles.titleLivre}>
          {livre.nom ? livre.nom : ""}
        </Text>
        {livre.matieres ? (
        <Text numberOfLines={1} style={[styles.normalTextH]}>
          {renderMatieres(livre.matieres)}
        </Text> ) : ''}
        {livre.classes ? (
        <Text  numberOfLines={1}>
          {renderClassesAndBranches(livre.classes, livre.branches)}
        </Text> ) : ''}
        <View style={{flexDirection: 'row'}}>
          {livre.nbre_chapitres? ( 
            <Text>
              {livre.nbre_chapitres} Chapitres 
            </Text>) : ''}
          {livre.nbre_chapitres && livre.nbre_pages ? <Text> - </Text> : ''} 
          {livre.nbre_pages ? (
          <Text>
            {livre.nbre_pages} Pages
          </Text> ) : ''}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bande: {
    flexDirection: "row",
    backgroundColor: blue,
    height: 110,
    marginBottom: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 20,
    },
    shadowOpacity: 0.76,
    shadowRadius: 11.14,
    elevation: 17,
  },
  right: {
    flexDirection: 'column',
    marginTop: 10,
    fontSize: 17,
  },
  titleLivre: {
    fontSize: 22,
  },
  normalText: {
    fontSize: 18,
    color: 'black'
  }, 
  normalTextH: {
    fontSize: 17,
  },
  left: {
    alignSelf: "center",
    justifyContent: "center",
  },
  imageH: {
    width: 70,
    height: 80,
    borderRadius: 10,
    margin: 5,
    marginTop: 20,
  },
  contentH: {
    flexDirection: 'column',
    justifyContent: 'center',
    paddingHorizontal: 10
  },
});

export default HeaderCorr;
