import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { blue } from "../../../assets/constants";

const TreeContentShow = ({ partie, chemin, setChemin }) => {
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
      if(item && item.sousParties && (item.sousParties.length>0)) {
        console.log("ééééééééééééééééé");
        console.log(item.id);
        console.log(item);
        setPartieCourante(item);
        setChemin([...chemin, index]);
      } 
    };


    const printHistory = (partie, chemin) => {
        let active = partie, val = "", error = false;
        if(chemin) {
            for (let i = 0; i < chemin.length; i++) {
                if (active && active.sousParties && (chemin[i] != undefined) && (active.sousParties.length > chemin[i])){
                    active = active.sousParties[chemin[i]];
                    val = val + (active && active.resume_titre && active.resume_titre.trim()) + " >> ";
                }
                else{
                    error = true;
                    break;
                }
            }

            if(!error){
                return val;
            }else{
                return "";
            }
        }
        return "";
    }


    useEffect(() => {
      console.log('okaaay');
      setPartieCourante(selectPartieCourante(partie, chemin));
    }, []);


    
    
    
  
    return (
      <ScrollView style={{flex: 1}}>
      <View style={{ marginTop: 10, flex: 1, width: "100%", flexDirection: "column", alignItems: "center" }}>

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

        {partieCourante && partieCourante.titre &&
          <Text style={{...styles.titre, fontFamily: "OpenSansMediumItalic"}}>
            {partieCourante.titre}
          </Text>
        }

        {partieCourante && partieCourante.sousParties && (partieCourante.sousParties.length > 0)
            && partieCourante.sousParties.map((item, index) => (
              <TouchableOpacity
                key={"partie" + index}
                style = {{flexDirection: "column", alignItems: "center", justifyContent: "center", marginVertical: 30, borderWidth: 1, borderRadius: 30, padding: 10}}
                onPress={() => handleItemPress(item, index)}
              >
                <Text style ={{...styles.normalText, fontFamily: "OpenSansBold", backgroundColor: "black", color: "white", paddingVertical: 2, paddingHorizontal: 5, borderRadius: 10, marginBottom: 5}}>
                    {index + 1}
                </Text>

                {item && item.image && 
                  <Image style={{width: 100, height: 100}} source={item.image}/> 
                }
                {item && item.texte &&
                  <Text style ={{...styles.texte, fontFamily: "OpenSansRegular"}}>
                    {item.texte}
                  </Text>
                }
              </TouchableOpacity>
            ))
        }

        {/*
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
        */}
      </View>
      </ScrollView>
    );
};

export default TreeContentShow;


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
    titre: {
      fontSize: 20,
      textAlign: "center",
      //fontStyle: 'italic',
      //fontWeight: "700",
      paddingVertical: 10
    },
    texte: {
      fontSize: 16,
      textAlign: "center",
      paddingVertical: 5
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
  

  