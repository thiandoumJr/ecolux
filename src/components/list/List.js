import { Ionicons } from "@expo/vector-icons";
import * as Speech from 'expo-speech';
import { useContext } from "react";
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { blue, bookStates, lightBlue } from "../../../assets/constants";
import { AuthContext } from "../../navigation";


// the filter
const List = ({livres, matieres, niveaux, navigation, previousPage, nextPage, requestPaginatedBooks, setIsloading}) => {

  const {globalData, setGlobalData} = useContext(AuthContext);

  const fontColorOnBackgroundColor = globalData?.globalDataObject?.font_color_on_background_color || "black";
  const fontColorOnBackgroundImage = globalData?.globalDataObject?.font_color_on_background_image || "black";
  const backgroundColorOnBackgroundImage = globalData?.globalDataObject?.background_color_on_background_image || lightBlue;
  const fontColorOnBackgroundImage2 = globalData?.globalDataObject?.font_color_on_background_image_2 || fontColorOnBackgroundImage;
  const fontColorOnBackgroundImage3 = globalData?.globalDataObject?.font_color_on_background_image_3 || fontColorOnBackgroundImage2;
  const fontColorOnBackgroundColor2 = globalData?.globalDataObject?.font_color_on_background_color_2 || fontColorOnBackgroundColor;
  const fontColorOnBackgroundColor3 = globalData?.globalDataObject?.font_color_on_background_color_3 || fontColorOnBackgroundColor2;
  const backgroundColorOnBackgroundImage2 = globalData?.globalDataObject?.background_color_on_background_image_2 || backgroundColorOnBackgroundImage;
  const backgroundColorOnBackgroundImage3 = globalData?.globalDataObject?.background_color_on_background_image_3 || backgroundColorOnBackgroundImage2;

  const renderMatieres = (matieres) => {
    let toRender = [], i=0, id, matiere;
    if (matieres && matieres.length > 0){
      for (i=0; i<matieres.length -1; i++) {
        id = matieres[i];
        matiere = getMatiereById(id);
        toRender[i] = (<Text key={matiere.id} style={{color: fontColorOnBackgroundColor}}>{matiere.nom}, </Text>);
      }
      id = matieres[i];
      matiere = getMatiereById(id);
      toRender[i] = (<Text key={matiere.id} style={{color: fontColorOnBackgroundColor}}>{matiere.nom}</Text>);
    }
    return toRender;
  }


  const textMatieres = (matieres) => {
    let toPrint = "", i=0, id, matiere;
    if (matieres && matieres.length > 0){
      for (i=0; i<matieres.length -1; i++) {
        id = matieres[i];
        matiere = getMatiereById(id);
        toPrint = toPrint + matiere.nom + "  ";
      }
      id = matieres[i];
      matiere = getMatiereById(id);
      toPrint = toPrint + matiere.nom + " ";
    }
    return toPrint;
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
          toRender.push(<Text key={niveau.id} style={{color: fontColorOnBackgroundColor, fontFamily: "OpenSansRegular", fontSize: 18}}>{niveau.nom}, </Text>);
        }
      }
      id = niveauxIds[i];
      niveau = getNiveauById(id);
      delta = niveaux.filter((niv) => niv && (niv.id != niveau.id));
      if(!isParentSomewhereElse(niveau, delta)){
        toRender.push(<Text key={niveau.id} style={{color: fontColorOnBackgroundColor, fontFamily: "OpenSansRegular", fontSize: 18}}>{niveau.nom}</Text>);
      }
    }
    return toRender;
  }


  const textNiveaux = (niveauxIds) => {
    let toPrint = "", i=0, id, niveau, delta;
    if (niveauxIds && niveauxIds.length > 0){
      for (i=0; i<niveauxIds.length -1; i++) {
        id = niveauxIds[i];
        niveau = getNiveauById(id);
        delta = niveaux.filter((niv) => niv && (niv.id != niveau.id));
        if(!isParentSomewhereElse(niveau, delta)){
          toPrint = toPrint + niveau.nom + "  ";
        }
      }
      id = niveauxIds[i];
      niveau = getNiveauById(id);
      delta = niveaux.filter((niv) => niv && (niv.id != niveau.id));
      if(!isParentSomewhereElse(niveau, delta)){
        toPrint = toPrint + niveau.nom + " ";
      }
    }
    return toPrint;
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
          navigation.navigate('livre_scene', {idLivre: item.id});

          try {
         
            if (item && item.nom && item.nom.trim()) {
              let text = item.nom.trim();

              if (item.matieres && (item.matieres.length > 0)) {
                text = text + " " + textMatieres(item.matieres);
              }

              if (item.niveaux && (item.niveaux.length > 0)) { 
                text = text + " " + textNiveaux(item.niveaux);
              }
              
              text = text.trim();
              console.log(text);

              Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
            }
          } catch (error) {
            console.log(error);
          }

          
            
        }else if(item.etat){
          if (item.etat == bookStates.ACCEPTE) {
            Alert.alert('Infos', 'Cette proposition de livre a été validée par Ecolux. Ce livre sera bientôt disponible', [{text: 'OK', onPress: () => {}}]);
          } else if (item.etat == bookStates.SUCCESS_EXECUTION) {
            Alert.alert('Infos', 'Ce livre est disponible dans Ecolux. Allons le chercher', [{text: 'OK', onPress: () => {
              navigation.navigate('rechercher', {searchText: item.nom});
            }}]);
          } else if (item.etat == bookStates.REJETE) {
            Alert.alert('Infos', "Cette proposition de livre n'a pas été acceptée!" + (item.message && item.message.trim() ? " \nMessage: " + item.message : ""), [
              {text: 'Ok', onPress: () => {}},
            ])
          } else if (item.etat == bookStates.A_TRAITER) {
            Alert.alert('Infos', "Cette proposition de livre est à traiter par Ecolux!", [
              {text: 'Ok', onPress: () => {}},
            ])
          }
        }else {
          Alert.alert('Infos', "Ce livre sera peut-être disponible dans quelque temps!", [
            {text: 'Ok', onPress: () => {}},
          ])
        } 
      }} style={{...styles.item, marginHorizontal: 10, backgroundColor: backgroundColorOnBackgroundImage}}
    >
        {item.couverture == null ? (
          <Image
            style={styles.image}
            source={require("../../../assets/livre-ouvert.png")}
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
          <Text style={{...styles.nomLivre, color: fontColorOnBackgroundColor, fontFamily: "OpenSansBold"}}>{item.nom}</Text>
          {item.matieres && (item.matieres.length > 0)? ( 
          <Text style={{...styles.matieresLivre, color: fontColorOnBackgroundColor, fontFamily: "OpenSansRegularItalic"}}>
            {renderMatieres(item.matieres)}
          </Text>) : ''}
          {item.niveaux && (item.niveaux.length > 0) ? ( 
          <Text style={{...styles.classesLivre, color: fontColorOnBackgroundColor, fontFamily: "OpenSansRegular"}}>
            {renderNiveaux(item.niveaux)}
          </Text>) : ''}
          {item.nbre_chapitres && (item.nbre_chapitres > 0) ? ( 
          <Text style={{...styles.smallText, color: fontColorOnBackgroundColor, fontFamily: "OpenSansRegular"}}>
            {item.nbre_chapitres} Chapitres
          </Text>) : ''}
          {item.nbre_pages && (item.nbre_pages > 0) ? ( 
          <Text style={{...styles.smallText, color: fontColorOnBackgroundColor, fontFamily: "OpenSansRegular"}}>
            {item.nbre_pages} Pages
          </Text>) : ''}
          {((item.etat == bookStates.ACCEPTE) || (item.etat == bookStates.SUCCESS_EXECUTION) || (item.etat == bookStates.A_TRAITER)
          || (item.etat == bookStates.REJETE)) && 
          <Text style={{...styles.smallText, color: fontColorOnBackgroundColor, fontFamily: "OpenSansRegular"}}>
            <Text style={{...styles.smallText, color: fontColorOnBackgroundColor, fontFamily: "OpenSansRegular"}}>
                <Text style={{...styles.header, color: fontColorOnBackgroundColor, fontFamily: "OpenSansBold"}}>Etat: </Text>
                {(item.etat == bookStates.REJETE) &&
                <Text style={{...styles.smallText, color: "red", fontFamily: "OpenSansRegular"}}>
                    Non Acceptée
                </Text>
                }
                {(item.etat == bookStates.A_TRAITER) &&
                <Text style={{...styles.smallText, color: fontColorOnBackgroundColor, fontFamily: "OpenSansRegular"}}>
                    A Traiter
                </Text>
                }
                {(item.etat == bookStates.ACCEPTE) &&
                <Text style={{...styles.smallText, color: "green", fontFamily: "OpenSansRegular"}}>
                    Acceptée
                </Text>
                }
                {(item.etat == bookStates.SUCCESS_EXECUTION) &&
                <Text style={{...styles.smallText, color: blue, fontFamily: "OpenSansRegular"}}>
                    Disponible
                </Text>
                }              
            </Text>
            {item.utilisateur &&
              <Text style={{...styles.smallText, color: fontColorOnBackgroundColor, fontFamily: "OpenSansRegularItalic"}}>
                  Proposé par {item.utilisateur.first_name + " " + item.utilisateur.last_name}
              </Text>
            }
          </Text>
          }
      </View>
    </Pressable>
  );

  return (
    <View style={{...styles.container}}>

      <FlatList
        data={livres}
        renderItem={({item}) => <Item item={item} key={item.id}/>}
        keyExtractor={(item) =>  item.id}
        extraData={(matieres, niveaux, navigation)}
      />
      
      {(previousPage || nextPage) ? (
      <View style={styles.pagination}>
        {previousPage ? (
        <TouchableOpacity onPress={() => {setIsloading(true); requestPaginatedBooks(previousPage);}} style={styles.btnPagination}>
          <Ionicons name='chevron-back-outline' color='gray' size={20}/><Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}> Précédent</Text>
        </TouchableOpacity> ) : <View></View>}
        {nextPage ? (
        <TouchableOpacity onPress={() => {setIsloading(true); requestPaginatedBooks(nextPage);}} style={styles.btnPagination}>
          <Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}>Suivant </Text><Ionicons name='chevron-forward-outline' color='gray' size={20}/>
        </TouchableOpacity> ) : <View></View>}
      </View> ) : ''} 
    </View>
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
    //fontWeight: "bold",
    fontSize: 18
  },
  smallText: {
    fontSize: 14,
    marginBottom: 7,
  },
  nomLivre: {
    fontSize: 18,
    //fontWeight: "bold",
    marginBottom: 7,
  },
  matieresLivre: {
    fontSize: 18,
    //fontStyle: "italic",
    marginBottom: 7,
  },
  classesLivre: {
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
