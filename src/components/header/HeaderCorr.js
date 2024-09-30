import { View, Text, StyleSheet, Image, TouchableOpacity, Modal } from "react-native";
import React, {useState} from "react";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import { blue } from "../../../assets/constants";

const HeaderCorr = ({livre, navigation }) => {

  const [isPhotoCouvertureModalVisible, setIsPhotoCouvertureModalVisible] = useState(false);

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
            source={require("../../../assets/livre-ouvert.png")}
            resizeMode="contain"
          />
        ) : (
          <TouchableOpacity onPress={() => setIsPhotoCouvertureModalVisible(true)}>
            <Image
              style={styles.imageH}
              source={{ uri: livre.couverture }}
              resizeMode="cover"
            />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.contentH}>
        <Text numberOfLines={1} style={styles.titleLivre}>
          {livre.nom ? livre.nom : ""}
        </Text>
        {livre.matieres ? (
        <Text numberOfLines={1} style={{...styles.normalTextH, fontWeight: "bold"}}>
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

      {isPhotoCouvertureModalVisible &&
        <View style={{position: "absolute", flex: 1, elevation: 1000, zIndex: 1000}}>
            <Modal 
                visible={isPhotoCouvertureModalVisible}
                onRequestClose={() => setIsPhotoCouvertureModalVisible(false)}
                transparent={false}
                animationType="fade"
            >
                <View style={{flex:1, backgroundColor: "black"}}>

                    {livre.couverture &&
                      <Image source={{uri: livre.couverture}} style={{flex:1}} resizeMode="contain"/>
                    }

                    <View style={{bottom: 50, flexDirection:"row", justifyContent: "center"}}>
                        <TouchableOpacity onPress={() => setIsPhotoCouvertureModalVisible(false)} style={{paddingVertical: 10}}>
                            <Text style={{...styles.normalText, color: "white"}}>
                                <Ionicons name="arrow-undo-outline" color="white" size={20}/>
                                {" retour"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
        }
    </View>

  );
};

const styles = StyleSheet.create({
  bande: {
    flexDirection: "row",
    backgroundColor: blue,
    height: 110,
    marginBottom: 5,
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
    height: 90,
    borderRadius: 10,
    margin: 5,
    marginTop: 10,
  },
  contentH: {
    flexDirection: 'column',
    justifyContent: 'center',
    paddingLeft: 5,
  },
});

export default HeaderCorr;
