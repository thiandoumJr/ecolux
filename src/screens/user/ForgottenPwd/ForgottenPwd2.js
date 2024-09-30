import { React, useState } from "react"
import { ScrollView, View, StyleSheet } from "react-native"
import { gray, lightBlue} from "../../../../assets/constants";
import EmailValidation from "../../../components/form/EmailValidation";


/* <> </> */
const ForgottenPwd2 = ({navigation, route}) => {
    
    const {formForgottenPwd} = route.params;

    const actionInSuccess = () => {
        navigation.navigate('forgotten_pwd_3', {formForgottenPwd: formForgottenPwd});
    }

    const actionInFailure = () => {
        navigation.goBack();
    }


    return (
        <ScrollView>
        <View style={styles.container}>
            <EmailValidation email={formForgottenPwd.email} actionInSuccess={actionInSuccess} actionInFailure={actionInFailure}/>
        </View>
        </ScrollView>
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