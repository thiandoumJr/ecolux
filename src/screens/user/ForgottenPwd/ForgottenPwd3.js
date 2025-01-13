import { React, useState } from "react";
import { ScrollView, StyleSheet, Alert, View, Text} from "react-native";
import { gray, green, API_SERVER, lightBlue } from "../../../../assets/constants";
import SettingNewPassword from "../../../components/form/SettingNewPassword";

/* <> </> */
const ForgottenPwd3 = ({navigation, route}) => {
    const {formForgottenPwd} = route.params;

    const [isLoadingPwd, setIsLoadingPwd] = useState(false);
    
    const [formSetPwd, setFormSetPwd] = useState({
      motDePasse: '',
      motDePasse2: '',
      errorMatching: false,
      errorMatchingMessage: '',  
    });

    const actionInSuccess = () => {
      requestResetPwdForgotten(formSetPwd.motDePasse);
    }

    const requestResetPwdForgotten = (resetPwd) => {
      fetch(API_SERVER + '/register/' + formForgottenPwd.email + '/', {
        method: "PUT",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resetPwd: resetPwd,
        })
      })
      .then((response) => {
        if (response.status == 200){
          
          Alert.alert('Success', 'Votre mot de passe a été modifié avec succés!', [
            {text: 'Ok', onPress: () => {}},
          ]);

          navigation.navigate('login');

        }else {
          Alert.alert('Echec', 'Oups, requête non traitée!', [
            {text: 'Ok', onPress: () => {}},
          ]);
        }
      })
      .catch((err) => {
        Alert.alert('Echec', 'Oups, requête non traitée!', [
          {text: 'Ok', onPress: () => {}},
        ]);
        console.log(err);
      })
    };


    return (
        <ScrollView>
          <View style={styles.container}>
              <View style={{width: '100%'}}> 
                  <Text style={styles.header}>Mot de passe</Text> 
                  <Text style={styles.texte}>Veuillez définir votre mot de passe.</Text>  
              </View>  
            <SettingNewPassword navigation={navigation} form={formSetPwd} setForm={setFormSetPwd} 
            isLoadingPwd={isLoadingPwd} setIsLoadingPwd={setIsLoadingPwd}
            actionInSuccess={actionInSuccess}/>
          </View> 
        </ScrollView>
    );
}

export default ForgottenPwd3;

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
  texte: {
    
    fontSize: 18
  } 
});
