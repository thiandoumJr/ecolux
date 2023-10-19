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
import { acceptedBook, rejectedBook, submittedBook } from "../../../assets/constants";


// the filter
const List = ({livres, matieres, branches, classes, niveaux, navigation, previousPage, nextPage, requestPaginatedBooks, setIsloading}) => {

  const renderMatieres = (matieres) => {
    let toRender = [], i=0, id, matiere;
    for (i=0; i<matieres.length -1; i++) {
      id = matieres[i];
      matiere = getMatiereById(id);
      toRender[i] = (<Text key={matiere.id}>{matiere.nom} ,</Text>);
    }
    id = matieres[i];
    matiere = getMatiereById(id);
    toRender[i] = (<Text key={matiere.id}>{matiere.nom}</Text>);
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
  
  const renderClassesAndBranches = (classes, branches) => {
    let toRender = [];
    for (let i=0; i<classes.length; i++) {
      let branchesToRender = "";
      let classe = getClasseById(classes[i]);
      for (let j=0; j<branches.length; j++) {
        let branche = getBrancheById(branches[j]);
        if (branche.classe == classe.id) {
          branchesToRender = branchesToRender + branche.nom + ', ';
        }
      }
      //delete the last two characters ', '
      if (branchesToRender.length > 2) {
        branchesToRender = branchesToRender.slice(0, branchesToRender.length - 2);
      }
      toRender[i] = (<Text key={classe.id}>{classe.nom} {branchesToRender}</Text>);
    }
    return toRender;
  }
  
  const getClasseById = (id) => {
    let i=0;
    for(i=0; i<classes.length; i++) {
      if (classes[i].id == id) {
        return classes[i];
      }
    }
    return null;
  }
  
  
  const getBrancheById = (id) => {
    let i=0;
    for(i=0; i<branches.length; i++) {
      if (branches[i].id == id) {
        return branches[i];
      }
    }
    return null;
  }

  const Item = ({ item }) => (
    <Pressable
      onPress={() => {
        if(item.etat == acceptedBook){
          navigation.navigate('chapitre', {idLivre: item.id});
        }else {
          Alert.alert('Infos', "Ce livre n'est pas encore accepté dans la plateforme!", [
            {text: 'Ok', onPress: () => {}},
          ])
        } 
      }
        
      }
    >
      <View style={styles.item}>
        {item.couverture == null ? (
          <Image
            style={styles.image}
            source={require("../../../assets/favicon.png")}
            resizeMode="cover"
          />
        ) : (
          <Image
            style={styles.image}
            source={{ uri: item.couverture }}
            resizeMode="cover"
          />
        )}
        <View style={styles.content}>
          <Text style={styles.nomLivre}>{item.nom}</Text>
          {item.matieres? ( 
          <Text style={styles.matieresLivre}>
            {renderMatieres(item.matieres)}
          </Text>) : ''}
          {item.classes && item.branches? ( 
          <Text style={styles.classesLivre}>
            {renderClassesAndBranches(item.classes, item.branches)}
          </Text>) : ''}
          {item.nbre_chapitres? ( 
          <Text style={styles.smallText}>
            {item.nbre_chapitres} Chapitres
          </Text>) : ''}
          {item.nbre_pages? ( 
          <Text style={styles.smallText}>
            {item.nbre_pages} Pages
          </Text>) : ''}
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={livres}
        renderItem={({item}) => <Item item={item} key={item.id}/>}
        keyExtractor={(item) =>  item.id}
        extraData={(matieres, branches, classes, niveaux, navigation)}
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
  smallText: {
    fontSize: 14,
    marginBottom: 7,
  },
  nomLivre: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 7,
  },
  matieresLivre: {
    fontSize: 18,
    marginBottom: 7,
    fontStyle: 'italic'
  },
  classesLivre: {
    fontSize: 18,
    marginBottom: 7,
  },
  content: {
    flexDirection: "column",
    paddingLeft: 10,
    marginTop: 10
  },
  item: {
    flexDirection: "row",
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 10,
    marginLeft: 20,
    marginRight: 20,
    shadowColor: "black",
    shadowOpacity: 0.4,
    shadowRadius: 5,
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

export default List;
