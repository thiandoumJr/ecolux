import {React} from "react";
import {View, Text, TouchableOpacity, ScrollView, StyleSheet} from "react-native";
import { gray, green, delayBetweenTwoPrincipalesInfosUpdates, lightBlue, blue } from "../../../../assets/constants";
import ConfirmFormInscription from "../../../components/form/ConfirmFormInscription";


/* <> </> */
const SignUp2Screen = ({navigation, route}) => {
    const {form1} = route.params;

    const handlePart2Signup = () => {
        navigation.navigate('sign_up_3', {form1: form1});
    }

    return (
        <ScrollView>
        <View style={styles.container}>
            <View style={{width: '100%'}}>
            <Text style={styles.header}>Inscription</Text>
            <Text style={styles.consigne}>Veuillez confirmer les infos que vous avez soumises. Elles ne seront pas modifiables pendant <Text style={{fontWeight: "bold",}}>{delayBetweenTwoPrincipalesInfosUpdates} jours</Text>.</Text>
            </View>

            <ConfirmFormInscription form1={form1}/>

            <View style={{flexDirection: "row", justifyContent: "space-around", alignItems: "center"}}>
                <TouchableOpacity style={styles.btn} onPress={() => handlePart2Signup()}>
                    <Text style={styles.btnText}>confirmer</Text>
                </TouchableOpacity>

                <TouchableOpacity style={{...styles.btn, backgroundColor: blue}} onPress={() => navigation.goBack()}>
                    <Text style={styles.btnText}>corriger</Text>
                </TouchableOpacity>
            </View>
        </View>
        </ScrollView>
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
        fontWeight: "bold",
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
        fontStyle: "italic",
        textAlign: "center",
        color: 'blue',
      }
});