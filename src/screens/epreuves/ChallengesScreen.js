import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../navigation";
import { ActivityIndicator, ScrollView, View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { API_SERVER, blue } from "../../../assets/constants";
import { printMatieresSelected, printNiveaux } from "../../navigation/algos";


const ChallengesScreen = ({navigation}) => {
    const {userData, setUserData, updateUserData, challenges, setChallenges, updateChallenges} = useContext(AuthContext);
    const [isLoading, setIsLoading] = useState(true);
    const [onGoingChallenge, setOnGoingChallenge] = useState(null);

    
    useEffect(()=>{
        if (challenges && challenges.onGoing && challenges.onGoing.id) {
            console.log("okkaaayyyy");
            console.log(challenges)
            console.log(challenges.onGoing.id);
            requestChallenge(challenges.onGoing.id);
        } else {
            setIsLoading(false);
        }
    }, []);
    
    const requestChallenge = async(idChallenge) => {
        fetch(API_SERVER + '/api/epreuves/?epreuve=' +  idChallenge,
            {
                method: "GET",
                headers: {
                    "content_Type" : "application/json",
                    "Authorization" : "Token " + userData.token
                }
            }
        ).then((response) => response.json())
        .then((objectResponse) => {
            setOnGoingChallenge(objectResponse);
            setIsLoading(false);
        })
        .catch((error)=>{
            setIsLoading(false);
            console.log(error);
        });
    }


    return(
        <View>

        <View style={{backgroundColor: blue, width: "100%"}}>
            <View style={{flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginHorizontal: 10}}>
            <Text style={styles.title}>Plus Ultra</Text>
            <TouchableOpacity 
                onPress={() => {
                    navigation.navigate("var_solutions");
                }} style={{borderBottomWidth: 1, marginTop: 5, marginLeft: 5}}>
                    <Text style={styles.VAR}>voir à la une</Text>
            </TouchableOpacity>
            </View>
        </View>
      
        {isLoading ? (
            <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} />
        ) :
        <ScrollView>
            <View style={{flexDirection:"column", alignItems:"center"}}>
            
            {onGoingChallenge && onGoingChallenge.documents && (onGoingChallenge.documents.length>0) ?
                <View style= {{flexDirection:"column"}}>
                    <Text style= {{...styles.consigne, fontSize: 20, fontWeight : "bold", alignSelf: "flex-start", marginVertical: 10}}>
                        {"Challenge en cours :"}
                    </Text>
                    <TouchableOpacity style={{flexDirection:"column", alignItems: "center", marginVertical: 10, marginHorizontal:5}} 
                    onPress = {() => navigation.navigate('challenge_scene', {challenge: onGoingChallenge})} >
                        
                        {onGoingChallenge.documents[0].pdf
                        ? 
                            <Image source={require("../../../assets/pdf.png")} 
                            style= {{height:128, width: 128}} resizeMode = "cover" /> 
                        : (onGoingChallenge.documents[0].image
                            ?
                                <Image source = {{uri: onGoingChallenge.documents[0].image}} 
                                style= {styles.image}
                                resizeMode = "cover" /> 
                            :   <Image source={require("../../../assets/file.png")} 
                                style= {{height:128, width: 128}}
                                resizeMode = "cover" /> 

                        )}

                        <Text style={{...styles.normalText, fontWeight : "700" }}>
                            {onGoingChallenge.type_epreuve? onGoingChallenge.type_epreuve.nom + " " + onGoingChallenge.numero + " " + printMatieresSelected(onGoingChallenge.matieres): "Document"}   
                        </Text>

                        <Text style={styles.normalText}>
                            {printNiveaux(onGoingChallenge.niveaux) + " " + onGoingChallenge.annee_scolaire}     
                        </Text>

                        {onGoingChallenge.ecole && 
                            <Text style={styles.normalText}>
                                {onGoingChallenge.ecole.nom}
                            </Text>
                        }

                    </TouchableOpacity>
                </View>
            :
                <View style={{flexDirection:"column", alignItems: "center", marginVertical : 10,marginHorizontal : 5 }} >
                    <Image source={require("../../../assets/stadium.png")} 
                    style={{height:200, width: 200}} 
                    resizeMode = "contain" /> 
                    <Text style={{...styles.normalText, textAlign: "center", marginVertical: 10}}>
                        Challengez-vous pour savoir si vous êtes prêt
                    </Text>
                </View>
            }

            <TouchableOpacity style={styles.btn} onPress = {() => navigation.navigate('nouveau_challenge')} >
                <Text style={styles.btnText}>
                    Nouveau Challenge
                </Text>
            </TouchableOpacity>
            </View>    
        </ScrollView>
        }
        </View>
);
}


export default ChallengesScreen;



const styles = StyleSheet.create({
    normalText: {
      fontSize: 18,
      color: 'black'
    },
    btn:{
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 10,
      borderColor: 'black',
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'black',
      marginTop: 40,
      marginBottom: 20
    },
     btnText:{
      fontSize: 18,
      color: blue
    },
    image: {
        width: 150,
        height: undefined,
        aspectRatio: 1
    },
    title: {
      fontWeight: "500",
      fontSize: 26,
      color: "black",
      margin: 10,
      alignSelf: "center",
      marginTop: 15
    },
    VAR: {
      fontSize: 15,
      color: 'black',
      fontStyle: 'italic',
    },
    consigne: {
      fontSize: 16,
      fontStyle: "italic",
      textAlign: "center",
      color: 'blue',
    }
});