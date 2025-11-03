import { Ionicons } from "@expo/vector-icons";
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import { Alert, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { API_SERVER, lightBlue } from "../../../../assets/constants";
import SettingNewPassword from "../../../components/form/SettingNewPassword";
import { AuthContext } from "../../../navigation";
import { getIdsFromObjs } from "../../../navigation/algos";


/* <> </> */
const SignUp4Screen = ({navigation, route}) => {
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

    const [isLoadingPwd, setIsLoadingPwd] = useState(false);

    const [formSetPwd, setFormSetPwd] = useState({
      motDePasse: '',
      motDePasse2: '',
      errorMatching: false,
      errorMatchingMessage: '',  
    });

    useEffect(() => {
                
                    try {
                        Speech.speak("Maintenant, définis ton mot de passe de connexion.", {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                    } catch (error) {
                        console.log(error);
                    }
                        
            
        }, []);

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
      <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                              style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                              resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
        <ScrollView>
          <View style={{...styles.container, backgroundColor: backgroundColorOnBackgroundImage}}>
              <View style={{width: '100%'}}> 
                  <Text style={{...styles.header, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Mot de passe</Text> 
                  <Text style={{...styles.texte, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>Veuillez définir votre mot de passe.</Text>  
              </View>  
            <SettingNewPassword navigation={navigation} form={formSetPwd} setForm={setFormSetPwd} actionInSuccess={actionInSuccess} 
            isLoadingPwd={isLoadingPwd} setIsLoadingPwd={setIsLoadingPwd} 
            customStyle={{color: fontColorOnBackgroundColor, color2: backgroundColorOnBackgroundImage2}}/>

            <TouchableOpacity onPress={() => navigation.goBack()} style={{paddingVertical: 10, alignSelf: "flex-end"}}>
                <Text style={{fontSize: 18, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>
                    <Ionicons name="arrow-undo-sharp" color={fontColorOnBackgroundColor} size={20}/>
                </Text>
            </TouchableOpacity>
          </View> 
        </ScrollView>
      </ImageBackground>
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
    //fontWeight: "bold",
    fontSize: 25,
  },  
});
