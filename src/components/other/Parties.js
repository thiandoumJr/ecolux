import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const Parties = ({ partie, chemin, setChemin, finalAction }) => {
    const partieCourante = selectPartieCourante(partie, chemin);
    
    const handleBack = () => {
      setChemin(chemin.slice(0, -1));
    };


    const handleItemPress = (index) => {
        const item = partieCourante[index];
        if (item.sousParties && Array.isArray(item.sousParties) && item.sousParties.length > 0) {
          setChemin([...chemin, index]);
        } else {
          finalAction(item);
        }
    };
      
    const selectPartieCourante = (partie, chemin) => {
        for (let i = 0; i < chemin.length; i++) {
          partie = partie[chemin[i]].sousParties;
        }
        return partie;
    };
  
    return (
      <View style={{ marginTop: 10, width: "100%" }}>
        {chemin.length > 0 && (
          <TouchableOpacity onPress={handleBack}>
            <Text>Retour</Text>
          </TouchableOpacity>
        )}
        
        {partieCourante.map((item, index) => (
          <TouchableOpacity
            key={partie + index}
            style={{
              width: "100%",
              padding: 5,
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={() => handleItemPress(index)}
          >
            <Text style={styles.normalText}>{item.nom}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
};

export default Parties;


const styles = StyleSheet.create({
    normalText: {
      fontSize: 18,
      color: 'black'
    }
  });
  

  