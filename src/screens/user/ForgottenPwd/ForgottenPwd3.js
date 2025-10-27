import { useContext, useState } from "react";
import { Alert, ImageBackground, ScrollView, StyleSheet, Text, View } from "react-native";
import { API_SERVER, lightBlue } from "../../../../assets/constants";
import SettingNewPassword from "../../../components/form/SettingNewPassword";
import { AuthContext } from "../../../navigation";

/* <> </> */
const ForgottenPwd3 = ({navigation, route}) => {
    const {formForgottenPwd} = route.params;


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
      <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                                                  style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                                                  resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
        <ScrollView>
          <View style={{...styles.container, backgroundColor: backgroundColorOnBackgroundImage}}>
              <View style={{width: '100%'}}> 
                  <Text style={{...styles.header, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Mot de passe</Text> 
                  <Text style={{...styles.texte, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>Veuillez définir votre mot de passe.</Text>  
              </View>  
            <SettingNewPassword navigation={navigation} form={formSetPwd} setForm={setFormSetPwd} 
            isLoadingPwd={isLoadingPwd} setIsLoadingPwd={setIsLoadingPwd}
            actionInSuccess={actionInSuccess} customStyle={{color: fontColorOnBackgroundColor, color2: backgroundColorOnBackgroundImage2}}/>
          </View> 
        </ScrollView>
      </ImageBackground>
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
    //fontWeight: "bold",
    fontSize: 25,
  },
  texte: {
    
    fontSize: 18
  } 
});
