import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity, ActivityIndicator
} from "react-native";
import { API_SERVER, blue, gray, green, delayBetweenTwoPrincipalesInfosUpdates, lightBlue } from "../../../../assets/constants";
import MatieresSelection from "../../../components/form/MatieresSelection";


/* <> </> */
const SignupMatieresScreen = ({navigation, route}) => {

  console.log("@@@@@@@@@@@@@@@@@@@@@@@");

  const { form1 } = route.params;

  console.log(form1.trailingNiveauxIdsSelected);

  //console.log(form1);

  const [formGlobal, setFormGlobal] = useState({
    ...form1,
    selectedMatieres: [],
    matieresToRender: []
  });

  const [formGlobalError, setFormGlobalError] = useState({
    matiereError: false
  });

  const [formGlobalErrorMessage, setFormGlobalErrorMessage] = useState({
    matiereErrorMessage: false
  });



 


  return (
    <ScrollView>
          <View style={styles.container}>
            <View style={{width: '100%'}}>
              <Text style={styles.header}>Inscription</Text>

              <Text style={styles.consigne}>Les infos que vous soumettez ne seront pas modifiables pendant <Text style={{...styles.normalText, fontWeight: "bold"}}>{delayBetweenTwoPrincipalesInfosUpdates} jours</Text>. Veuillez bien vérifier avant de soumettre.</Text>
             
              <Text style={{...styles.texte, marginTop: 10, fontWeight: "bold"}}>
                  Quelles matières ou disciplines enseignez-vous ?
              </Text>

              <MatieresSelection 
                  form={formGlobal} setForm={setFormGlobal} 
                  formError={formGlobalError} setFormError={setFormGlobalError} 
                  formErrorMessage={formGlobalErrorMessage} setFormErrorMessage={setFormGlobalErrorMessage}

                  finalAction={() => {
                    setFormGlobal((f) => {
                      let obj = {...f};
                      navigation.navigate('sign_up_2', {form1: {...f}});

                      return obj;
                    });
                  }} 
                  
                  cancelAction={() => {
                    navigation.goBack();
                  }}
              />

            </View>
          </View>
    </ScrollView>
  )
}

export default SignupMatieresScreen;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: lightBlue,
    width: '94%',
    borderRadius: 10,
    marginHorizontal: '3%',
    marginVertical: 30,
    paddingHorizontal: '2%',
    paddingTop: 20,
    alignItems: 'center',
    borderWidth: 1
  },
  header: {
    fontWeight: "bold",
    fontSize: 25,
    alignSelf: 'center'
  },
  texte: {
    
    fontSize: 18
  },
  btn:{
    width: '30%',
    height: 40,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: green,
    marginTop: 40,
    marginBottom: 20
  },
   btnText:{
    
    fontSize: 18,
    color: 'black'
  },
  consigne: {
    fontSize: 16,
    fontStyle: "italic",
    textAlign: "center",
    color: 'blue',
  }

});