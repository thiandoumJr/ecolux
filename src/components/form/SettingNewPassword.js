import { React, useState } from "react"
import { View, TextInput, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native"
import { gray, green } from "../../../assets/constants";


/* <> </> */
const SettingNewPassword = ({navigation, form, setForm, actionInSuccess, actionInFailure}) => {

    const [isLoading, setIsLoading] = useState(false);

    const handlePart4Signup = () => {
        if((form.motDePasse.trim().length>0) || (form.motDePasse2.trim().length>0)){
          if(form.motDePasse == form.motDePasse2){
            actionInSuccess();
          }else{
            setIsLoading(false);
            setForm((f) => {return {...f, errorMatching: true, errorMatchingMessage: 'Les mots de passes écrits ne correspondent pas.'}});
          }
        }
    }

    const updatePwd = (text) => {
      setForm((f) => {return {...f, motDePasse: text}});
      if(form.errorMatching){
        setForm((f) => {return {...f, errorMatching: false, errorMatchingMessage: ''}});
      }
    }

    const updatePwd2 = (text) => {
      setForm((f) => {return {...f, motDePasse2: text}});
      if(form.errorMatching){
        setForm((f) => {return {...f, errorMatching: false, errorMatchingMessage: ''}});
      }
    }



    return (
            <View style={{width: '94%', flexDirection: "column", alignSelf: "center", justifyContent: "center", alignItems: "center"}}>
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>mot de passe</Text>
                    <TextInput style={styles.sectionField} onChangeText={updatePwd} value={form.motDePasse} secureTextEntry={true}/>
                    {form.errorMatching?(<Text style={styles.error}>{form.errorMatchingMessage}</Text>):''}
                </View>
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>confirmer votre mot de passe</Text>
                    <TextInput style={styles.sectionField} onChangeText={updatePwd2} value={form.motDePasse2} secureTextEntry={true}/>
                    {form.errorMatching?(<Text style={styles.error}>{form.errorMatchingMessage}</Text>):''}
                </View>
                {isLoading ? 
                    <ActivityIndicator style={{ alignSelf: 'center', marginTop: styles.btn.marginTop, marginBottom: styles.btn.marginBottom }} />
                  :
                  <TouchableOpacity style={styles.btn} onPress={() => {setIsLoading(true); handlePart4Signup()}}>
                      <Text style={styles.btnText}>terminer</Text>
                  </TouchableOpacity>
                }
            </View>
    );
}

export default SettingNewPassword;

const styles = StyleSheet.create({
    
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