import { React, useState, useContext } from "react"
import { ScrollView, View, StyleSheet, ImageBackground } from "react-native"
import { gray, lightBlue, blue} from "../../../../assets/constants";
import EmailValidation from "../../../components/form/EmailValidation";
import { AuthContext } from "../../../navigation";


/* <> </> */
const ForgottenPwd2 = ({navigation, route}) => {
    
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
        

    const actionInSuccess = () => {
        navigation.navigate('forgotten_pwd_3', {formForgottenPwd: formForgottenPwd});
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
                    <EmailValidation email={formForgottenPwd.email} actionInSuccess={actionInSuccess} actionInFailure={actionInFailure} customStyle={{color: fontColorOnBackgroundColor, color2: backgroundColorOnBackgroundImage2}}/>
                </View>
            </ScrollView>
        </ImageBackground>
    );
}

export default ForgottenPwd2;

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