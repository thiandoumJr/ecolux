import * as Speech from 'expo-speech';
import { useContext, useEffect } from "react";
import { ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { delayBetweenTwoPrincipalesInfosUpdates, green, lightBlue } from "../../../../assets/constants";
import ConfirmFormInscription from "../../../components/form/ConfirmFormInscription";
import { AuthContext } from "../../../navigation";

/* <> </> */
const SignUp2Screen = ({navigation, route}) => {
    const {form1} = route.params;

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

    useEffect(() => {
        
            try {
                Speech.speak("Vérifies à nouveau avant de confirmer.", {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
            } catch (error) {
                console.log(error);
            }
                
    
    }, []);
    
    const handlePart2Signup = () => {
        navigation.navigate('sign_up_3', {form1: form1});
    }

    return (
        <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                                          style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                                          resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
          <ScrollView>
          <View style={{...styles.container, backgroundColor: backgroundColorOnBackgroundImage}}>
              <View style={{width: '100%'}}>
              <Text style={{...styles.header, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Inscription</Text>
              <Text style={{...styles.consigne, fontFamily: "OpenSansRegularItalic", color: fontColorOnBackgroundColor}}>Veuillez confirmer les infos que vous avez soumises. Elles ne seront pas modifiables pendant <Text style={{fontFamily: "OpenSansBold", fontSize: 18}}>{delayBetweenTwoPrincipalesInfosUpdates} jours</Text>.</Text>
              </View>

              <ConfirmFormInscription form1={form1} customStyle={{color: fontColorOnBackgroundColor}}/>

              <View style={{flexDirection: "row", justifyContent: "space-around", alignItems: "center"}}>
                  <TouchableOpacity style={{...styles.btn, backgroundColor: fontColorOnBackgroundColor}} onPress={() => handlePart2Signup()}>
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: backgroundColorOnBackgroundImage}}>confirmer</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={{...styles.btn, backgroundColor: backgroundColorOnBackgroundImage2}} onPress={() => navigation.goBack()}>
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor2}}>corriger</Text>
                  </TouchableOpacity>
              </View>
          </View>
          </ScrollView>
        </ImageBackground>
    );
}

export default SignUp2Screen;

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
        borderWidth: 1
      },
      header: {
        //fontWeight: "bold",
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
        //fontStyle: "italic",
        textAlign: "center",
        color: 'blue',
      }
});