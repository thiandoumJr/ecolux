import React from "react";
import {
  Text,
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity
} from "react-native";
import { treatedDossier, submittedDossier } from "../../../assets/constants";


// the filter
const ListDossier = ({dossiers, navigation, deleteDossier}) => {
  const Item = ({item}) => (
      <View style={styles.item}>
          <View style={styles.content}>
              <Text style={styles.normalText}>Dépôt de dossier</Text>
              <Text style={styles.smallText}>
                  <Text style={styles.header}>Date: </Text>
                  <Text>{new Date(item.created_at).toLocaleDateString('fr-FR')}</Text>
              </Text>
              <Text style={styles.smallText}>
                  <Text style={styles.header}>Autorisations avant dépôt:</Text>{'\n'}
                  <Text>{item.prior_authorizations != '' ? item.prior_authorizations : 'Aucune'}</Text>
              </Text>
              <Text style={styles.smallText}>
                  <Text style={styles.header}>Etat: </Text>
                  <Text>{(item.etat == treatedDossier) ?
                  'Traité'
                  : ((item.etat == submittedDossier)?
                  'En cours de traitement' : '')}</Text>
              </Text>
              {(item.etat == treatedDossier) && item.message &&
              <Text style={styles.smallText}>
                  <Text style={styles.header}>Message Ecolux aprés traitement: </Text>
                  <Text>{item.message}</Text>
              </Text>
              }
              
              {item.etat == submittedDossier &&
              <TouchableOpacity onPress={()=>deleteDossier(item.id)} style={{alignSelf: 'flex-end'}}>
                <Text style={styles.redLink}>annuler</Text>
              </TouchableOpacity>
              }
          </View>
      </View>
  );
  
  return (
      <View style={{marginTop: 10}}>
          <FlatList
             data={dossiers}
             renderItem={({item}) => <Item item={item} key={item.id}/>}
             keyExtractor={(item) => item.id}
          />
      </View>
  );
}


const styles = StyleSheet.create({
  container: {
    marginTop: 10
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
  content: {
    flexDirection: "column",
    paddingLeft: 10,
    marginTop: 10
  },
  item: {
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 10,
    marginLeft: 20,
    marginRight: 20,
  },
  redLink: {
    fontSize: 13,  
    color: 'red', 
    marginRight: 20, 
    textDecorationLine: 'underline'
  }
});

export default ListDossier;
