import { View, Text, StyleSheet, Image, TouchableOpacity} from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import { blue } from "../../../assets/constants";
import { printMatieresSelected, printNiveaux, printNomTypeEpreuve } from "../../navigation/algos";


const HeaderEpreuve = ({ epreuve, navigation, setIsDocumentModalVisible}) => {


  console.log("bbbbbbbbbbbbbbbbffffffffffffffffffff");
  console.log(epreuve);
  console.log(epreuve.composition.sousParties);

  if(!(epreuve && epreuve.id)){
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

        <Image
            style={styles.imageH}
            source={require("../../../assets/file.png")}
            resizeMode="contain"
          />
      </View>
    );
  }


  console.log("aaaaaaaaaaaaadddddddddddddddddddd");

  console.log(epreuve.documents[0].image);


  return (
    <View style={styles.bande}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >
          <AntDesign name="left" size={40} color="black" />
        </TouchableOpacity>
        
        {epreuve && epreuve.documents && (epreuve.documents.length > 0) && epreuve.documents[0] && 
        
          (((!epreuve.documents[0].pdf) && (!epreuve.documents[0].image)) ? 
              <Image
                style={styles.imageH}
                source={require("../../../assets/file.png")}
                resizeMode="contain"
              />
             : ((epreuve.documents[0].pdf) ?
                <TouchableOpacity
                  onPress={() => setIsDocumentModalVisible(true)}
                >
                  <Image
                    style={styles.imageH}
                    source={require("../../../assets/pdf.png")}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
                  : 
                <TouchableOpacity onPress={() => setIsDocumentModalVisible(true)}>
                    <Image style={styles.imageH} source={{uri: epreuve.documents[0].image}} resizeMode="cover" />
                </TouchableOpacity>
              )
           )
        }

        {epreuve &&
          <TouchableOpacity onPress={() => setIsDocumentModalVisible(true)} style = {styles.contentH}>
              <Text numberOfLines={1} style={{fontSize : 22}}>{printNomTypeEpreuve(epreuve.type_epreuve)}</Text>
              <Text numberOfLines={1} style={{...styles.normalText, fontWeight: 'bold'}}>{printNiveaux(epreuve.niveaux)}</Text>

              <Text numberOfLines={1} style={{...styles.normalText}}>{epreuve.annee_scolaire}</Text>

              <Text numberOfLines={1} style={{...styles.normalText}}>{printMatieresSelected(epreuve.matieres)}</Text>
          </TouchableOpacity>
        }


      </View>
);

}

const styles = StyleSheet.create({
  bande: {
    flexDirection: "row",
    backgroundColor: blue,
    height: 110,
    elevation: 17,
    justifyContent: "flex-start",
    alignItems: "center"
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

export default HeaderEpreuve;
