import { React, useState } from "react";
import { ScrollView, StyleSheet, Alert, View, Text } from "react-native";
import { gray, green, API_SERVER, lightBlue } from "../../../../assets/constants";
import SettingNewPassword from "../../../components/form/SettingNewPassword";
import { getIdsFromObjs } from "../../../navigation/algos"; 

/* <> </> */
const SignUp4Screen = ({navigation, route}) => {
    const {form1} = route.params;

    const [isLoadingPwd, setIsLoadingPwd] = useState(false);

    const [formSetPwd, setFormSetPwd] = useState({
      motDePasse: '',
      motDePasse2: '',
      errorMatching: false,
      errorMatchingMessage: '',  
    });

    const actionInSuccess = () => {
      setIsLoadingPwd(true);
      register();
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
            first_name: form1.prenom && form1.prenom.trim(),
            last_name: form1.nom && form1.nom.trim(),
            email: form1.email && form1.email.trim(),
            tel: form1.phoneNumber && form1.phoneNumber.trim(),
            indicatif: form1.pays.indicatif,
            password: formSetPwd.motDePasse,
            statut: form1.selectedStatus.id,
            niveau: (form1.selectedNiveauObj? form1.selectedNiveauObj.id : null),
            niveaux: (form1.trailingNiveauxObjsSelected && form1.trailingNiveauxObjsSelected.length > 0) ? getIdsFromObjs(form1.trailingNiveauxObjsSelected) : null,
            matieres: (form1.matieresObjsSelected && form1.matieresObjsSelected.length > 0) ? getIdsFromObjs(form1.matieresObjsSelected) : null
          }),
        })
          .then((response) => {
            //console.log(response);
            if(response.status == 201) {
              Alert.alert('Inscription réussie', 'Votre inscription a réussi. Allons nous connecter.', [{text: 'Ok', onPress: () => {navigation.navigate("login");}}]);
            }else{
              setIsLoadingPwd(false);
              Alert.alert('Oups', 'Votre inscription a échoué. Merci de réessayer.', [{text: 'Ok', onPress: () => {}}]);
            }
            
          })
          .catch((error) => {
            setIsLoadingPwd(false);
            console.log(error);
          });
      } catch (error) {
        setIsLoadingPwd(false);
        console.log("Votre inscription a échoué:", error);
      }
    };


    return (
        <ScrollView>
          <View style={styles.container}>
              <View style={{width: '100%'}}> 
                  <Text style={styles.header}>Mot de passe</Text> 
                  <Text style={styles.texte}>Veuillez définir votre mot de passe.</Text>  
              </View>  
            <SettingNewPassword navigation={navigation} form={formSetPwd} setForm={setFormSetPwd} actionInSuccess={actionInSuccess} 
            isLoadingPwd={isLoadingPwd} setIsLoadingPwd={setIsLoadingPwd} />
          </View> 
        </ScrollView>
    );
}

export default SignUp4Screen;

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
  },  
});
