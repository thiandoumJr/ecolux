import { React, useState } from "react"
import { StyleSheet, Text, View,
        ScrollView, TouchableOpacity, TextInput } from "react-native"
import { gray, green, API_SERVER, lightBlue} from "../../../../assets/constants";


/* <> </> */
const ForgottenPwd1 = ({navigation, route}) => {
    
    const [formForgottenPwd, setFormForgottenPwd] = useState({
        email: ""
    });

    const [formForgottenPwdError, setFormForgottenPwdError] = useState({
        emailError: false,
    });

    const [formForgottenPwdErrorMessage, setFormForgottenPwdErrorMessage] = useState({
        emailErrorMessage: "",
    });

    const updateEmail = (text) => {
        setFormForgottenPwd({...formForgottenPwd, email: text});
    
        if(formForgottenPwdError.emailError) {
          setFormForgottenPwdError((f) => {let obj = {...f, emailError: false}; return obj;});
          setFormForgottenPwdErrorMessage((f) => {let obj = {...f, emailErrorMessage: ""}; return obj;});
        }
    };

    const checkEmailExistence = async (email) => {
        fetch(API_SERVER + '/api/utilisateurs/exists/' + email)
        .then((response) => response.json())
        .then((response) => {
          response = JSON.parse(response);
          //console.log(response); 
          if(response){
            if(response["userExists"] == true){
              setFormForgottenPwdError((f) => {let obj = {...f, emailError: false}; return obj;});
              setFormForgottenPwdErrorMessage((f) => {let obj = {...f, emailErrorMessage: ''}; return obj;});
              console.log('Total Success!');
              navigation.navigate('forgotten_pwd_2', {formForgottenPwd: {...formForgottenPwd, email: email}});
              
            }else{
              setFormForgottenPwdError((f) => {let obj = {...f, emailError: true}; return obj;});
              setFormForgottenPwdErrorMessage((f) => {let obj = {...f, emailErrorMessage: "Ce compte n'existe pas!"}; return obj;});
              console.log('Email does not exist!');
            }
          }
        })
        .catch((error) => console.log(error));
    }


    const validateFormBeforeSendingIt = () => {
        let emailErr, emailMess;
        if(formForgottenPwd.email){
          if(formForgottenPwd.email.trim().length == 0){
            emailErr = true;
            emailMess = "Veuillez bien renseigner votre email!"; 
          }else{
            if(!formForgottenPwd.email.trim().match(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/)){
              emailErr = true;
              emailMess = "Veuillez renseigner une bonne adresse email!"; 
            }else{
              emailErr = false;
              emailMess = ""; 
            }
          }
        }else{
          emailErr = true;
          emailMess = "Veuillez bien renseigner votre email!"; 
        }
        setFormForgottenPwdError((f) => {let obj = {...f, emailError: emailErr}; return obj;});
        setFormForgottenPwdErrorMessage((f) => {let obj = {...f, emailErrorMessage: emailMess}; return obj;});
    
    
        if(!emailErr){
          return true;
        }else{
          return false;
        }
    }
    
    const handlePart1Signup = () => {
        if(validateFormBeforeSendingIt()){ 
          console.log('Correct Form!');
          checkEmailExistence(formForgottenPwd.email.trim().toLowerCase());
        }else{
          console.log('Wait! Incorrect Form!');
        }
      }

    return (
        <ScrollView>
        <View style={styles.container}>
        <View style={{width: '100%'}}>
            <Text style={styles.header}>Mot de passe oublié ?</Text>
            <Text style={styles.texte}>Veuillez entrer votre email</Text>
        </View>

        <View style={styles.section}>
            <Text style={styles.sectionHeader}>Email</Text>
            <TextInput style={styles.sectionField} onChangeText={updateEmail} value={formForgottenPwd.email}/>
            {formForgottenPwdError.emailError?(<Text style={styles.error}>{formForgottenPwdErrorMessage.emailErrorMessage}</Text>):''}
        </View>

       
        <TouchableOpacity style={styles.btn} onPress={() => handlePart1Signup()}>
            <Text style={styles.btnText}>envoyer</Text>
        </TouchableOpacity>
        </View>
        </ScrollView>
    );
}

export default ForgottenPwd1;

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
    section: {
        marginTop: 20,
        width: '100%'
    },
    section2: {
        marginTop: 30,
        width: '100%'
    },
    sectionHeader:{
      
      fontSize: 20
    },
    sectionValue: {
        fontWeight: "bold",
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
    header: {
      fontWeight: "bold",
      fontSize: 25,
    },
    texte: {
      
      fontSize: 18
    } 
});