import { Ionicons } from "@expo/vector-icons";
import * as Speech from 'expo-speech';
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { blue, LABELS_PARTIES } from "../../../assets/constants";
import { printHistory } from "../../navigation/algos";

const Parties = ({ partie, chemin, setChemin, finalAction }) => {
    const [partieCourante, setPartieCourante] = useState(null);


    const selectPartieCourante = (partie, chemin) => {
      let error = false;

      if (partie && chemin) {
        for (let i = 0; i < chemin.length; i++) {
          if (partie && partie.sousParties && (chemin[i] != undefined) && (partie.sousParties.length > chemin[i])) {
            partie = partie.sousParties[chemin[i]];
          } else{
            error = true;
          }
        }
      }else{
        error = true;
      }
        
      if (error) {
        return null;
      }

      return partie;
    }
    
    const goBack = () => {
      setChemin((c) => {
        const c1 = c.slice(0, -1);
        setPartieCourante(selectPartieCourante(partie, c1));
        return c1;
      });
    };



    const handleItemPress = (item, index) => {

      try {
          if ((item && item.titre && item.titre.trim()) || (item && item.nom && item.nom.trim())) {
            Speech.speak((item && item.titre && item.titre.trim()) || (item && item.nom && item.nom.trim())
            , {"language": "fr-FR", rate: 1, pitch: 1, volume: 2}); 
          }
      } catch (error) {
        console.log(error);
      }

      

      if(item && item.sousParties && (item.sousParties.length>0)) {
        console.log("ééééééééééééééééé");
        console.log(item.id);
        console.log(item);
        setPartieCourante(item);
        setChemin([...chemin, index]);
      } else if(item && item.id && item.category && (item.category == LABELS_PARTIES.EXO.key)){
          console.log("###########");
          console.log(item);
          finalAction(item, [...chemin, index]);
      } else{
        Alert.alert('Solutions inaccessibles', "Les solutions dans cette section sont inaccessibles pour le moment!");
      }   
      
    };


    useEffect(() => {
      console.log('okaaay');
      setPartieCourante(selectPartieCourante(partie, chemin));
    }, []);


    
    
    
  
    return (
      <View style={{ marginTop: 10, marginBottom: 40, width: "100%" }}>

        {(chemin && (chemin.length > 0)) &&
            <Text style={{...styles.link, fontFamily: "OpenSansRegular"}}>
            {printHistory(partie, chemin)}
            </Text>
        }

        {(chemin && chemin.length > 0) && (
                <TouchableOpacity style={styles.btn} onPress={() => goBack()}>
                    <Ionicons name="arrow-back-outline" color={blue} size={30}/>
                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}> Retour</Text>
                </TouchableOpacity>
        )}
        
        {(partieCourante && partieCourante.sousParties && partieCourante.sousParties.length > 0) ? 
          partieCourante.sousParties.map(
            (item, index) => (
                <TouchableOpacity
                  key={"partie" + index}
                  style={styles.partie}
                  onPress={() => handleItemPress(item, index)}
                >
                  <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", textAlign: "center"}}>{ item.titre || item.nom }</Text>
                </TouchableOpacity>
              )
            ) : 
            <Text style={{fontSize: 18, fontFamily: "OpenSansRegular"}}>
                Aucun élément à afficher.
            </Text>
        }

        {(chemin && chemin.length > 0) && (
                <TouchableOpacity style={styles.btn} onPress={() => goBack()}>
                    <Ionicons name="arrow-back-outline" color={blue} size={30}/>
                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}> Retour</Text>
                </TouchableOpacity>
        )}

        {(chemin && (chemin.length > 0)) &&
            <Text style={{...styles.link, fontFamily: "OpenSansRegular"}}>
            {printHistory(partie, chemin)}
            </Text>
        }
      </View>
    );
};

export default Parties;


const styles = StyleSheet.create({
    
    normalText: {
      fontSize: 18,
      color: 'black'
    },
    link: {
      fontSize: 16,
      alignSelf: "flex-start",
      textDecorationLine:  'underline',
      color: 'blue',
      paddingLeft: 10,
      marginVertical: 10
    }, 
    partie: {
      paddingHorizontal: 10,
      paddingVertical: 10,
      borderRadius: 10,
      borderColor: 'black',
      borderWidth: 1,
      backgroundColor: blue,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      marginVertical: 5
    },
    btn:{
      borderRadius: 10,
      borderColor: 'black',
      borderWidth: 1,
      backgroundColor: 'black',
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
     btnText:{
      fontSize: 18,
      color: blue
    },
  });
  

  