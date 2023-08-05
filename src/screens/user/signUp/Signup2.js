import {React} from "react";
import {View, Text, TouchableOpacity, ScrollView, StyleSheet} from "react-native";
import { gray, green } from "../../../../assets/constants";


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
            <Text style={styles.texte}>Veuillez confirmer les infos que vous avez soumises. Elles ne seront pas modifiables pendant <Text style={{fontWeight: 'bold'}}>3 mois</Text>.
            </Text>
            </View>
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>prénom</Text>
                <Text style={styles.sectionValue}>{form1.prenom}</Text>
            </View>
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>nom</Text>
                <Text style={styles.sectionValue}>{form1.nom}</Text>
            </View>
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>téléphone</Text>
                <Text style={styles.sectionValue}>{form1.phoneNumber}</Text>
            </View>
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>statut</Text>
                <Text style={styles.sectionValue}>{form1.selectedStatus ? form1.selectedStatus.nom : 'Unknown'}</Text>
            </View>
            {form1.selectedNiveau ? (
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>niveau</Text>
                <Text style={styles.sectionValue}>{form1.selectedNiveau.nom}{form1.selectedClasse ? (', '+ form1.selectedClasse.nom): ''} {form1.selectedBranche ? form1.selectedBranche.nom : ''}</Text>
            </View>) : ''}
            <TouchableOpacity style={styles.btn} onPress={() => handlePart2Signup()}>
                <Text style={styles.btnText}>confirmer</Text>
            </TouchableOpacity>
        </View>
        </ScrollView>
    );
}

export default SignUp2Screen;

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
        fontSize: 25,
        alignSelf: 'center'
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
       sectionValue: {
        fontWeight: 'bold',
        fontSize: 18,
        color: 'black'
      }
});