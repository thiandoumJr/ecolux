import { Ionicons } from "@expo/vector-icons";
import * as Speech from 'expo-speech';
import { useContext, useEffect } from "react";
import { ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { lightBlue } from "../../../../assets/constants";
import EmailValidation from "../../../components/form/EmailValidation";
import { AuthContext } from "../../../navigation";


/* <> </> */
const SignUp3Screen = ({navigation, route}) => {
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
                    Speech.speak("Installes l'application Gmail ou Mail sur PlayStore ou AppStore. Puis ouvres-la et connectes-toi avec ton email renseigné à l'inscription pour lire le code que Ecoluxe t'a envoyer.", {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                } catch (error) {
                    console.log(error);
                }
                    
        
    }, []);

    const actionInSuccess = () => {
        navigation.navigate('sign_up_4', {form1: form1});
    }

    const actionInFailure = () => {
        navigation.goBack();
    }


    return (
        <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                        style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                        resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
            <ScrollView>
            <View style={{...styles.container, backgroundColor: backgroundColorOnBackgroundImage}}>
                <EmailValidation email={form1.email} codeForEmailCheck={form1.codeForEmailCheck} actionInSuccess={actionInSuccess} actionInFailure={actionInFailure} customStyle={{color: fontColorOnBackgroundColor, color2: backgroundColorOnBackgroundImage2}}/>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{paddingVertical: 10, alignSelf: "flex-end"}}>
                    <Text style={{fontSize: 18, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>
                        <Ionicons name="arrow-undo-sharp" color="black" size={20}/>
                    </Text>
                </TouchableOpacity>
            </View>
            </ScrollView>
        </ImageBackground>
    );
}

export default SignUp3Screen;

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
});