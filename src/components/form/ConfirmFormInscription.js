import { StyleSheet, Text, View } from "react-native";
import { printFullSelectedNiveaux, printMatieresSelected } from "../../navigation/algos";


/* <> </> */
const ConfirmFormInscription = ({form1, customStyle={}}) => {

    return (
        <View style={{width: '100%'}}>
            <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>prénom</Text>
                <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{form1.prenom}</Text>
            </View>
            <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>nom</Text>
                <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{form1.nom}</Text>
            </View>
            <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>email</Text>
                <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{form1.email}</Text>
            </View>
            <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>pays d'étude</Text>
                <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{form1.pays.nom}</Text>
            </View>
            <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>téléphone</Text>
                <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{form1.phoneNumber}</Text>
            </View>
            <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>statut</Text>
                <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{form1.selectedStatus ? form1.selectedStatus.nom : 'Unknown'}</Text>
            </View>

            {form1.selectedNiveauObj ? 
            <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>niveau</Text>
                <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{printFullSelectedNiveaux([form1.selectedNiveauObj])}</Text>
            </View> : 
            (form1.trailingNiveauxObjsSelected && form1.trailingNiveauxObjsSelected.length > 0? 
                <View style={styles.section}>
                    <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>
                        Niveaux enseignés
                    </Text>
                    <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>
                        {printFullSelectedNiveaux(form1.trailingNiveauxObjsSelected)}
                    </Text>
                </View>
                : ''
            )}
            {(!form1.selectedNiveauObj) && form1.matieresObjsSelected && form1.matieresObjsSelected.length > 0?
                <View style={styles.section}>
                    <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>
                        Matières enseignées
                    </Text>
                    <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>
                        {printMatieresSelected(form1.matieresObjsSelected)}
                    </Text>
                    </View>
                : null
            }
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
        //fontWeight: "bold",
        fontSize: 18,
        color: 'black'
      }
});