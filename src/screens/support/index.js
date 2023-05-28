import {React} from "react";
import {Text, TouchableOpacity, StyleSheet} from "react-native";
import {Ionicons} from '@expo/vector-icons';

/* <> </> */
const SupportScreen = ({navigation}) => {
    return (    <>
                    <TouchableOpacity style={styles.item} onPress={()=>{console.log("ok")}}>
                        <Ionicons name="share-social" color="black" size={35} style={styles.contentItemLeft}/>
                        <Text style={styles.text}> Partager l'app avec vos camarades </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.item} onPress={()=>{navigation.navigate("supportFinance")}}>
                        <Ionicons name="cash" color="green" size={35} style={styles.contentItemLeft}/>
                        <Text style={styles.text}> Soutenir financièrement </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.item} onPress={()=>{console.log("ok")}}>
                        <Ionicons name="construct" color="orange" size={35} style={styles.contentItemLeft}/>
                        <Text style={styles.text}> Signaler un probléme </Text>
                        <Ionicons name="play" color="gray" size={20} style={styles.contentItemRight}/>
                    </TouchableOpacity>      
                </>
    );
}

const styles = StyleSheet.create({
    item: { 
        flexDirection: "row",
        alignItems: "center",
        height: 70,
        width: "100%",
        borderBottomWidth: 1,   
    },
    text:{
        fontSize: 16
    },
    contentItemLeft: {
        paddingLeft: 10,
        paddingRight: 10
    },
    contentItemRight: {
        position: "absolute",
        right: 10
    }

    
});
export default SupportScreen;