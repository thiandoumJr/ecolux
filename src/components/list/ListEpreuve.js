import React from "react";
import {
  Text,
  View,
  FlatList,
  SafeAreaView,
  Image,
  StyleSheet,
  TouchableOpacity, Alert, Pressable
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { blue, bookStates } from "../../../assets/constants";


// the filter
const ListEpreuve = ({epreuves, matieres, niveaux, navigation, previousPage, nextPage, requestPaginatedBooks, setIsloading}) => {

  const renderMatieres = (matieres) => {
    let toRender = [], i=0, id, matiere;
    if (matieres && matieres.length > 0){
      for (i=0; i<matieres.length -1; i++) {
        id = matieres[i];
        matiere = getMatiereById(id);
        toRender[i] = (<Text key={matiere.id}>{matiere.nom}, </Text>);
      }
      id = matieres[i];
      matiere = getMatiereById(id);
      toRender[i] = (<Text key={matiere.id}>{matiere.nom}</Text>);
    }
    return toRender;
  }
  
  const getMatiereById = (id) => {
    let i=0;
    for(i=0; i<matieres.length; i++) {
      if (matieres[i].id == id) {
        return matieres[i];
      }
    }
    return null;
  }

  
  
  const renderNiveaux = (niveauxIds) => {
    let toRender = [], i=0, id, niveau, delta;
    if (niveauxIds && niveauxIds.length > 0){
      for (i=0; i<niveauxIds.length -1; i++) {
        id = niveauxIds[i];
        niveau = getNiveauById(id);
        delta = niveaux.filter((niv) => niv && (niv.id != niveau.id));
        if(!isParentSomewhereElse(niveau, delta)){
          toRender.push(<Text key={niveau.id}>{niveau.nom}, </Text>);
        }
      }
      id = niveauxIds[i];
      niveau = getNiveauById(id);
      delta = niveaux.filter((niv) => niv && (niv.id != niveau.id));
      if(!isParentSomewhereElse(niveau, delta)){
        toRender.push(<Text key={niveau.id}>{niveau.nom}</Text>);
      }
    }
    return toRender;
  }
  
  const getNiveauById = (id) => {
    let i=0;
    for(i=0; i<niveaux.length; i++) {
      if (niveaux[i].id == id) {
        return niveaux[i];
      }
    }
    return null;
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
  
  

  const Item = ({ item }) => (
    <Pressable
      onPress={() => {
        if(item.actif){
          navigation.navigate('challenge_scene', {idEpreuve: item.id});
        }else if(item.etat){
          if (item.etat == bookStates.ACCEPTE) {
            Alert.alert('Infos', "Cette proposition d'épreuve a été validée par Ecolux. Cette épreuve sera bientôt disponible", [{text: 'OK', onPress: () => {}}]);
          } else if (item.etat == bookStates.SUCCESS_EXECUTION) {
            Alert.alert('Infos', "Cette épreuve est disponible dans Ecolux. Allons le chercher", [{text: 'OK', onPress: () => {
              navigation.navigate('rechercher', {searchText: item.nom});
            }}]);
          } else if (item.etat == bookStates.REJETE) {
            Alert.alert('Infos', "Cette proposition d'épreuve n'a pas été acceptée!" + (item.message && item.message.trim() ? " \nMessage: " + item.message : ""), [
              {text: 'Ok', onPress: () => {}},
            ])
          } else if (item.etat == bookStates.A_TRAITER) {
            Alert.alert('Infos', "Cette proposition d'épreuve est à traiter par Ecolux!", [
              {text: 'Ok', onPress: () => {}},
            ])
          }
        }else {
          Alert.alert('Infos', "Cette épreuve sera peut-être disponible dans quelque temps!", [
            {text: 'Ok', onPress: () => {}},
          ])
        } 
      }
        
      }
    >
      <View style={styles.item}>
        {(item.documents && item.documents[0].pdf)
              ? 
                <Image source={require("../../../assets/pdf.png")} 
                style= {{height:128, width: 128}} resizeMode = "cover" /> 
              : (item.documents && item.documents[0].image
                    ?
                  <Image source = {{uri: item.documents[0].image}} 
                    style= {styles.image} resizeMode = "cover" /> 
                    :   
                  <Image source={require("../../../assets/file.png")} 
                    style= {{height:128, width: 128}} resizeMode = "cover" /> 
                )
        }           


        <View style={styles.content}>
          {item.ecole && 
                <Text style={styles.normalText}>
                  {item.ecole.nom}
                </Text>
          }
          <Text style={styles.normalText}>
            {"Année scolaire " + item.annee_scolaire}     
          </Text>
          <Text style={{...styles.normalText, fontWeight : "700" }}>
            {item.type_epreuve? item.type_epreuve.nom + " " + item.numero : "Document"}   
          </Text>
          {item.matieres && (item.matieres.length > 0)? ( 
          <Text style={styles.matieres}>
            {renderMatieres(item.matieres)}
          </Text>) : ''}
          {item.niveaux && (item.niveaux.length > 0) ? ( 
          <Text style={styles.classes}>
            {renderNiveaux(item.niveaux)}
          </Text>) : ''}
          {item.nbre_pages && (item.nbre_pages > 0) ? ( 
          <Text style={styles.smallText}>
            {item.nbre_pages} Pages
          </Text>) : ''}
          {((item.etat == bookStates.ACCEPTE) || (item.etat == bookStates.SUCCESS_EXECUTION) || (item.etat == bookStates.A_TRAITER)
          || (item.etat == bookStates.REJETE)) && 
          <Text style={styles.smallText}>
            <Text style={styles.smallText}>
                <Text style={styles.header}>Etat: </Text>
                {(item.etat == bookStates.REJETE) &&
                <Text style={{...styles.smallText, color: "red"}}>
                    Non Acceptée
                </Text>
                }
                {(item.etat == bookStates.A_TRAITER) &&
                <Text style={{...styles.smallText}}>
                    A Traiter
                </Text>
                }
                {(item.etat == bookStates.ACCEPTE) &&
                <Text style={{...styles.smallText, color: "green"}}>
                    Acceptée
                </Text>
                }
                {(item.etat == bookStates.SUCCESS_EXECUTION) &&
                <Text style={{...styles.smallText, color: blue}}>
                    Disponible
                </Text>
                }              
            </Text>
            {item.utilisateur &&
              <Text style={{...styles.smallText, fontStyle: "italic"}}>
                  Proposé par {item.utilisateur.first_name + " " + item.utilisateur.last_name}
              </Text>
            }
          </Text>
          }
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={epreuves}
        renderItem={({item}) => <Item item={item} key={item.id}/>}
        keyExtractor={(item) =>  item.id}
        extraData={(matieres, niveaux, navigation)}
      />
      {(previousPage || nextPage) ? (
      <View style={styles.pagination}>
        {previousPage ? (
        <TouchableOpacity onPress={() => {setIsloading(true); requestPaginatedBooks(previousPage);}} style={styles.btnPagination}>
          <Ionicons name='chevron-back-outline' color='gray' size={20}/><Text> Précedent</Text>
        </TouchableOpacity> ) : <View></View>}
        {nextPage ? (
        <TouchableOpacity onPress={() => {setIsloading(true); requestPaginatedBooks(nextPage);}} style={styles.btnPagination}>
          <Text>Suivant </Text><Ionicons name='chevron-forward-outline' color='gray' size={20}/>
        </TouchableOpacity> ) : <View></View>}
      </View> ) : ''} 
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: 10
  },
  image: {
    width: 110,
    height: 150
  },
  normalText: {
    fontSize: 18,
    marginBottom: 7,
  },
  header: {
    fontWeight: "bold",
  },
  smallText: {
    fontSize: 14,
    marginBottom: 7,
  },
  nom: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 7,
  },
  matieres: {
    fontSize: 18,
    fontStyle: "italic",
    marginBottom: 7,
  },
  classes: {
    fontSize: 18,
    marginBottom: 7,
  },
  content: {
    flexDirection: "column",
    paddingLeft: 10,
    marginTop: 10,
    flex: 1
  },
  item: {
    flexDirection: "row",
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 10,
    marginLeft: 20,
    marginRight: 20,
  },
  pagination: {
    flexDirection: 'row',
    marginTop: 10,
    marginHorizontal: 5,
    justifyContent: 'space-between'
  },
  btnPagination: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderColor: 'gray',
    borderRadius: 10,
    borderWidth: 1,
    color: 'gray',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 15,
  },
});

export default ListEpreuve;
