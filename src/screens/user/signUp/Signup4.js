import { React, useEffect, useState } from "react";
import { TextInput, View, ScrollView, Text, TouchableOpacity, StyleSheet, Alert} from "react-native";
import { gray, green, API_SERVER } from "../../../../assets/constants";

/* <> </> */
const SignUp4Screen = ({navigation, route}) => {
    const {form1} = route.params;
    const [motDePasse, setMotDePasse] = useState(''); 
    const [motDePasse2, setMotDePasse2] = useState('');
    const [errorMatching, setErrorMatching] = useState(false);
    const [errorMatchingMessage, setErrorMatchingMessage] = useState('');  

    const handlePart4Signup = () => {
        if((motDePasse.trim().length>0) || (motDePasse2.trim().length>0)){
          if(motDePasse == motDePasse2){
            register();
          }else{
            setErrorMatching(true);
            setErrorMatchingMessage('Les mots de passes écrits ne correspondent pas.');
          }
        }
    }

    const register = async () => {
      try 
      {
        // Call backend API to authenticate user and get token
        fetch(API_SERVER + "/register/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            first_name: form1.prenom,
            last_name: form1.nom,
            tel: form1.phoneNumber,
            indicatif: '+221',
            password: motDePasse,
            statut: form1.selectedStatus.id,
            niveau: (form1.selectedNiveau? form1.selectedNiveau.id : null),
            classe: (form1.selectedClasse? form1.selectedClasse.id : null),
            branche: (form1.selectedBranche? form1.selectedBranche.id : null)
          }),
        })
          .then((response) => {
            console.log(response);
            if(response.status == 201) {
              navigation.navigate("login");
            }else{
              Alert.alert('Oups', 'Un probléme est survenu lors de votre inscription. Merci de réessayer.', [{text: 'Ok', onPress: () => {}}]);
            }
            
          })
          .catch((error) => console.log(error));
      } catch (error) {
        console.error("Une erreur est survenue lors de l'inscription:", error);
      }
    };

    const updatePwd = (text) => {
      setMotDePasse(text);
      if(errorMatching){
        setErrorMatching(false);
        setErrorMatchingMessage('');
      }
    }

    const updatePwd2 = (text) => {
      setMotDePasse2(text);
      if(errorMatching) {
        setErrorMatching(false);
        setErrorMatchingMessage('');
      }
    }


    return (
        <ScrollView>
            <View style={styles.container}>
                <View style={{width: '100%'}}> 
                    <Text style={styles.header}>Mot de passe</Text> 
                    <Text style={styles.texte}>Veuillez définir votre mot de passe.</Text>  
                </View>   
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>mot de passe</Text>
                    <TextInput style={styles.sectionField} onChangeText={updatePwd} value={motDePasse} secureTextEntry={true}/>
                    {errorMatching?(<Text style={styles.error}>{errorMatchingMessage}</Text>):''}
                </View>
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>confirmer votre mot de passe</Text>
                    <TextInput style={styles.sectionField} onChangeText={updatePwd2} value={motDePasse2} secureTextEntry={true}/>
                    {errorMatching?(<Text style={styles.error}>{errorMatchingMessage}</Text>):''}
                </View>
                <TouchableOpacity style={styles.btn} onPress={() => handlePart4Signup()}>
                    <Text style={styles.btnText}>terminer</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

export default SignUp4Screen;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        backgroundColor: gray,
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
        fontWeight: 'bold',
        fontSize: 25
      },
      texte: {
        fontSize: 18
      },
      section: {
        marginTop: 20,
        width: '100%'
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
       sectionHeader: {
        fontSize: 18,
        color: 'black'  
       },
       sectionField: {
        width: '100%',
        height: 40,
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: 'black',
        fontSize: 18,
        color: 'black',
        paddingHorizontal: 10
      },
      error: {
        fontSize: 14,
        color: 'red'
      }    
});
