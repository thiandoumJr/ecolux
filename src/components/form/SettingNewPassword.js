import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { green } from "../../../assets/constants";


/* <> </> */
const SettingNewPassword = ({navigation, form, setForm, isLoadingPwd, setIsLoadingPwd, actionInSuccess, actionInFailure, customStyle={}}) => {

    const handlePart4Signup = () => {
        if((form.motDePasse.trim().length>0) && (form.motDePasse2.trim().length>0)){
          if(form.motDePasse == form.motDePasse2){ 
            actionInSuccess();
          }else{
            setForm((f) => {return {...f, errorMatching: true, errorMatchingMessage: 'Les mots de passes écrits ne correspondent pas.'}});
          }
        }else{
          setForm((f) => {return {...f, errorMatching: true, errorMatchingMessage: 'Définissez et confirmez votre mot de passe.'}});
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
                    <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>mot de passe</Text>
                    <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={updatePwd} value={form.motDePasse} secureTextEntry={true}/>
                    {form.errorMatching?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form.errorMatchingMessage}</Text>):''}
                </View>
                <View style={styles.section}>
                    <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>confirmer votre mot de passe</Text>
                    <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={updatePwd2} value={form.motDePasse2} secureTextEntry={true}/>
                    {form.errorMatching?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form.errorMatchingMessage}</Text>):''}
                </View>
                {isLoadingPwd ? 
                    <ActivityIndicator style={{ alignSelf: 'center', marginTop: styles.btn.marginTop, marginBottom: styles.btn.marginBottom }} color={customStyle?.color}/>
                  :
                  <TouchableOpacity style={{...styles.btn, backgroundColor: customStyle?.color}} onPress={() => {handlePart4Signup();}}>
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: customStyle?.color2}}>terminer</Text>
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