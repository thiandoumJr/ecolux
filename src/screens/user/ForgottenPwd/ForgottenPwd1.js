import { useContext, useState } from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet, Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { API_SERVER, green, lightBlue } from "../../../../assets/constants";
import { AuthContext } from "../../../navigation";


/* <> </> */
const ForgottenPwd1 = ({navigation, route}) => {

    const {globalData, setGlobalData} = useContext(AuthContext);
             
    const similarColorToBackgroundImage = globalData?.globalDataObject?.similar_color_to_background_image || "white";
    const fontColorOnBackgroundColor = globalData?.globalDataObject?.font_color_on_background_color || "black";
    const fontColorOnBackgroundImage = globalData?.globalDataObject?.font_color_on_background_image || "black";
    const backgroundColorOnBackgroundImage = globalData?.globalDataObject?.background_color_on_background_image || lightBlue;
    const fontColorOnBackgroundImage2 = globalData?.globalDataObject?.font_color_on_background_image_2 || fontColorOnBackgroundImage;
    const fontColorOnBackgroundImage3 = globalData?.globalDataObject?.font_color_on_background_image_3 || fontColorOnBackgroundImage2;
    const fontColorOnBackgroundColor2 = globalData?.globalDataObject?.font_color_on_background_color_2 || fontColorOnBackgroundColor;
    const fontColorOnBackgroundColor3 = globalData?.globalDataObject?.font_color_on_background_color_3 || fontColorOnBackgroundColor2;
    const backgroundColorOnBackgroundImage2 = globalData?.globalDataObject?.background_color_on_background_image_2 || backgroundColorOnBackgroundImage;
    const backgroundColorOnBackgroundImage3 = globalData?.globalDataObject?.background_color_on_background_image_3 || backgroundColorOnBackgroundImage2;
    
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
      <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                                    style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                                    resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
        <ScrollView>
          <View style={{...styles.container, backgroundColor: backgroundColorOnBackgroundImage}}>
            <View style={{width: '100%'}}>
                <Text style={{...styles.header, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Mot de passe oublié ?</Text>
                <Text style={{...styles.texte, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>Veuillez entrer votre email</Text>
            </View>

            <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>Email</Text>
                <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={updateEmail} value={formForgottenPwd.email}/>
                {formForgottenPwdError.emailError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{formForgottenPwdErrorMessage.emailErrorMessage}</Text>):''}
            </View>

          
            <TouchableOpacity style={{...styles.btn, backgroundColor: fontColorOnBackgroundColor}} onPress={() => handlePart1Signup()}>
                <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: backgroundColorOnBackgroundImage}}>envoyer</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ImageBackground>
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
      //fontWeight: "bold",
      fontSize: 25,
    },
    texte: {
      
      fontSize: 18
    } 
});