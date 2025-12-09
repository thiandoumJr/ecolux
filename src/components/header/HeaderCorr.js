import { AntDesign, Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { blue } from "../../../assets/constants";

const HeaderCorr = ({livre, navigation, handleGoBack = null}) => {

  const [isPhotoCouvertureModalVisible, setIsPhotoCouvertureModalVisible] = useState(false);

  const renderMatieres = (matieres) => {
    let toRender = [], i=0;
    for (i=0; i<matieres.length -1; i++) {
      toRender[i] = (<Text>{matieres[i].nom}, </Text>);
    }
    toRender[i] = (<Text>{matieres[i].nom}</Text>);
    return toRender;
  }



  const renderNiveaux = (niveaux) => {
    //console.log(niveaux);
    let toRender = [], i=0, niveau, delta;
    if (niveaux && niveaux.length > 0){
      for (i=0; i<niveaux.length -1; i++) {
        niveau = niveaux[i];
        delta = niveaux.filter((niv) => niv && (niv.id != niveau.id));
        if(!isParentSomewhereElse(niveau, delta)){
          toRender.push(<Text key={niveau.id}>{niveau.nom}, </Text>);
        }
      }
      niveau = niveaux[i];
      delta = niveaux.filter((niv) => niv && (niv.id != niveau.id));
      if(!isParentSomewhereElse(niveau, delta)){
        toRender.push(<Text key={niveau.id}>{niveau.nom}</Text>);
      }
    }
    return toRender;
  }
  

  const isParentSomewhereElse = (niveau, allNiveaux) => {
    if(allNiveaux && niveau) {
      for (let i = 0; i < allNiveaux.length; i++) {
        let niveauToCheck = allNiveaux[i];
        while (niveauToCheck) {
          if (niveauToCheck.id == niveau.id) {
            return true;
          }
          niveauToCheck = niveauToCheck.niveau_parent;
        }
      }
    }

    return false;
  };


  if(!livre){
    return (
      <View style={styles.bande}>
        <TouchableOpacity
          style={styles.left}
          // onPress={() =>
          //   navigation.navigate("chapitre", {
          //     item: item,
          //   })
          // }
          onPress={() => {
            try{
              if(handleGoBack) {
                handleGoBack();
              }else{
                navigation.goBack();
              }
            }catch(e) {
              console.log(e);
            }
          }}
        >
          <AntDesign name="left" size={40} color="black" />
        </TouchableOpacity>

        <Image
            style={styles.imageH}
            source={require("../../../assets/livre-ouvert.png")}
            resizeMode="contain"
          />
      </View>
    );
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
        onPress={() => {
          try{
            if(handleGoBack) {
                handleGoBack();
            }else{
              navigation.goBack();
            }
          }catch(e) {
            console.log(e);
          }
        }}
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
        <Text numberOfLines={1} style={{...styles.titleLivre, fontFamily: "OpenSansRegular"}}>
          {livre.nom ? livre.nom : ""}
        </Text>
        {livre.matieres ? (
        <Text numberOfLines={1} style={{...styles.normalTextH, fontFamily: "OpenSansBold"}}>
          {renderMatieres(livre.matieres)}
        </Text> ) : ''}
        {livre.niveaux ? (
        <Text numberOfLines={1} style={{...styles.normalTextH, fontFamily: "OpenSansBold"}}>
          {renderNiveaux(livre.niveaux)}
        </Text> ) : ''}
        <View style={{flexDirection: 'row'}}>
          {livre.nbre_chapitres? ( 
            <Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}>
              {livre.nbre_chapitres} Chapitres 
            </Text>) : ''}
          {livre.nbre_chapitres && livre.nbre_pages ? <Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}> - </Text> : ''} 
          {livre.nbre_pages ? (
          <Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}>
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
                backdropColor={"black"}
            >
                <View style={{flex:1, backgroundColor: "black"}}>

                    {livre.couverture &&
                      <Image source={{uri: livre.couverture}} style={{flex:1}} resizeMode="contain"/>
                    }

                    <View style={{bottom: 50, flexDirection:"row", justifyContent: "center"}}>
                        <TouchableOpacity onPress={() => setIsPhotoCouvertureModalVisible(false)} style={{paddingVertical: 10}}>
                            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", color: "white"}}>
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
