import { React } from "react"
import { ScrollView, View, StyleSheet } from "react-native"
import { gray, lightBlue} from "../../../../assets/constants";
import EmailValidation from "../../../components/form/EmailValidation";


/* <> </> */
const SignUp3Screen = ({navigation, route}) => {
    const {form1} = route.params;

    const actionInSuccess = () => {
        navigation.navigate('sign_up_4', {form1: form1});
    }

    const actionInFailure = () => {
        navigation.goBack();
    }


    return (
        <ScrollView>
        <View style={styles.container}>
            <EmailValidation email={form1.email} codeForEmailCheck={form1.codeForEmailCheck} actionInSuccess={actionInSuccess} actionInFailure={actionInFailure}/>
        </View>
        </ScrollView>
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