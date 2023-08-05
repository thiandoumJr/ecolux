import { React, useEffect, useState } from "react"
import { ScrollView, View, TextInput, Text, TouchableOpacity, StyleSheet } from "react-native"
import { gray, green } from "../../../../assets/constants";


/* <> </> */
const SignUp3Screen = ({navigation, route}) => {
    const {form1} = route.params;
    const [inputCode, setInputCode] = useState("");
    const [generatedCode, setGeneratedCode] = useState("");
    const [errorCode, setErrorCode] = useState(false);
    const [errorCodeMessage, setErrorCodeMessage] = useState("");

    useEffect(() => {
        sendCode();
    }, []);

    const handlePart3Signup = () => {
        if(inputCode.trim().length > 0){
            if(inputCode.trim() == generatedCode.trim()){
                navigation.navigate('sign_up_4', {form1: form1});
            }else{
                setErrorCode(true);
                setErrorCodeMessage('Le code que vous avez saisi est incorrect!');
            }
        }
    }

    const randomIntFromInterval = (min, max) => { // min and max included 
        return Math.floor(Math.random() * (max - min + 1) + min);
    }

    const dictionnaire = [];
    dictionnaire[0] = 'A';
    dictionnaire[1] = 'B';
    dictionnaire[2] = 'C';
    dictionnaire[3] = 'D';
    dictionnaire[4] = 'E';
    dictionnaire[5] = 'F';
    dictionnaire[6] = 'G';
    dictionnaire[7] = 'H';
    dictionnaire[8] = 'I'; 
    dictionnaire[9] = 'J';
    dictionnaire[10] = 'K';
    dictionnaire[11] = 'L';
    dictionnaire[12] = 'M';
    dictionnaire[13] = 'N';
    dictionnaire[14] = 'O';
    dictionnaire[15] = 'P';
    dictionnaire[16] = 'Q';
    dictionnaire[17] = 'R';
    dictionnaire[18] = 'S';
    dictionnaire[19] = 'T';
    dictionnaire[20] = 'U';
    dictionnaire[21] = 'V';
    dictionnaire[22] = 'W';
    dictionnaire[23] = 'X';
    dictionnaire[24] = 'Y';
    dictionnaire[25] = 'Z';

    const generateCode = (nombreDeCaracteres) => {
        let lettre, chiffre, code = '', lettreOuChiffre;
        for(let i=1; i<=nombreDeCaracteres; i++){
            lettreOuChiffre = randomIntFromInterval(1,2);
            if(lettreOuChiffre == 1) {
                lettre = randomIntFromInterval(0, 25);
                code = code + dictionnaire[lettre]; 
            }else{
                chiffre = randomIntFromInterval(1, 9);
                code = code + chiffre;
            }
        }
        return code;
    }

    const sendCode = () => {
        let code = generateCode(6);
        setGeneratedCode(code);
        console.log(code);

    }

    const updateInputCode = (text) => {
        setInputCode(text);
        if(errorCode){
            setErrorCode(false);
            setErrorCodeMessage("");
        }
    }



    return (
        <ScrollView>
        <View style={styles.container}>
                <View style={{width: '100%'}}>
                    <Text style={styles.header}>Code de confirmation</Text>
                    <Text style={styles.texte}>Vous allez recevoir par Whatsapp un code de confirmation de votre numéro de téléphone. Merci de le saisir.</Text>
                </View>
                <View style={styles.section}>
                    <Text style={styles.sectionHeader}>Code</Text>
                    <TextInput style={styles.sectionField} onChangeText={updateInputCode} value={inputCode}/>
                    {errorCode?(<Text style={styles.error}>{errorCodeMessage}</Text>):''}
                </View>
                <TouchableOpacity style={styles.btn} onPress={() => handlePart3Signup()}>
                    <Text style={styles.btnText}>envoyer</Text>
                </TouchableOpacity>
        </View>
        </ScrollView>
    );
}

export default SignUp3Screen;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        backgroundColor: gray,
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
        fontWeight: 'bold',
        fontSize: 25
      },
      texte: {
        fontSize: 18
      },
      section: {
        marginTop: 20,
        width: '100%'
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
       sectionHeader: {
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
      }    
});