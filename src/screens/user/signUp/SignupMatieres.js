import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { delayBetweenTwoPrincipalesInfosUpdates, green, lightBlue } from "../../../../assets/constants";
import MatieresSelection from "../../../components/form/MatieresSelection";
import { AuthContext } from "../../../navigation";


/* <> </> */
const SignupMatieresScreen = ({navigation, route}) => {

  console.log("@@@@@@@@@@@@@@@@@@@@@@@");

  const { form1 } = route.params;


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
          Speech.speak("Précisez les matières ou disciplines que vous enseignez.", {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
      } catch (error) {
          console.log(error);
      }
                          
              
  }, []);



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
    <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                              style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                              resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
      <ScrollView>
            <View style={{...styles.container, backgroundColor: backgroundColorOnBackgroundImage}}>
              <View style={{width: '100%'}}>
                <Text style={{...styles.header, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Inscription</Text>

                <Text style={{...styles.consigne, fontFamily: "OpenSansRegularItalic", color: fontColorOnBackgroundColor}}>Les infos que vous soumettez ne seront pas modifiables pendant <Text style={{...styles.normalText, fontFamily: "OpenSansBold"}}>{delayBetweenTwoPrincipalesInfosUpdates} jours</Text>. Veuillez bien vérifier avant de soumettre.</Text>
              
                <Text style={{...styles.texte, marginTop: 10, fontFamily:"OpenSansBold", color: fontColorOnBackgroundColor}}>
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

                    customStyle={{color: fontColorOnBackgroundColor, color2: backgroundColorOnBackgroundImage2}}
                />

              </View>
            </View>
      </ScrollView>
    </ImageBackground>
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