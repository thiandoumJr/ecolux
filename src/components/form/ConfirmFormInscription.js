import {View, Text, StyleSheet} from "react-native";
import { printFullSelectedNiveaux } from "../../navigation/algos";


/* <> </> */
const ConfirmFormInscription = ({form1}) => {

    return (
        <View style={{width: '100%'}}>
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>prénom</Text>
                <Text style={styles.sectionValue}>{form1.prenom}</Text>
            </View>
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>nom</Text>
                <Text style={styles.sectionValue}>{form1.nom}</Text>
            </View>
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>email</Text>
                <Text style={styles.sectionValue}>{form1.email}</Text>
            </View>
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>pays d'étude</Text>
                <Text style={styles.sectionValue}>{form1.pays.nom}</Text>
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
                <Text style={styles.sectionValue}>{printFullSelectedNiveaux(form1.selectedNiveaux)}</Text>
            </View>) : ''}
        </View>
    );
}

export default ConfirmFormInscription;

const styles = StyleSheet.create({
      texte: {
        fontSize: 18
      },
      section: {
        marginTop: 20,
        width: '100%'
      },
       sectionHeader: {
        fontSize: 18,
        color: 'black'  
       },
       sectionValue: {
        fontWeight: "bold",
        fontSize: 18,
        color: 'black'
      }
});