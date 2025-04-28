import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../navigation";
import { ActivityIndicator, ScrollView, View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { API_SERVER, blue } from "../../../assets/constants";
import { printMatieresSelected, printNiveaux } from "../../navigation/algos";
import { getChallenges, getIdChallenge } from "../../navigation/UserData";
import { Ionicons } from "@expo/vector-icons";


const ChallengesScreen = ({navigation}) => {
    const {userData, setUserData, updateUserData, challenges, setChallenges, updateChallenges} = useContext(AuthContext);
    const [isLoading, setIsLoading] = useState(true);

    const [isLightOn, setIsLightOn] = useState(false);

    useEffect(() => {
        const intervalId = setInterval(() => {
          setIsLightOn(prevState => !prevState);
        }, 2000); // 2000ms = 2 seconds
    
        // Clean up the interval on component unmount
        return () => clearInterval(intervalId);
      
       }, []
    );
    

    
    useEffect(()=>{
        getChallenges()
        .then((response) => {
            if (response && response.challenges && response.challenges.onGoing && response.challenges.onGoing.id) {
                setChallenges(response.challenges);
                setIsLoading(false);

            }else{
                console.log('IdChallenge !!!!!!!!!!!!');
                getIdChallenge()
                .then((response) => {
                    if (response && response.challenges_onGoing_id) {
                        requestChallenge(response.challenges_onGoing_id);
                        console.log(response.challenges_onGoing_id);

                    }else{
                        setChallenges(null);
                        setIsLoading(false);
                    }
                })
                .catch((error)=> {
                    setChallenges(null);
                    setIsLoading(false);
                    console.log(error);
                });
            }
        })
        .catch((error)=> {
            setChallenges(null);
            setIsLoading(false);
            console.log(error);
        });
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
            setChallenges({onGoing: objectResponse});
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
            <Text style={styles.title}>Mes documents</Text>
            <TouchableOpacity 
                onPress={() => {
                    navigation.navigate("var_solutions", {isLivre: false});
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
            
            {challenges && challenges.onGoing && challenges.onGoing.documents && (challenges.onGoing.documents.length>0) ?
                <View style= {{flexDirection:"column"}}>
                    <View style={{flexDirection: "row", width: "100%", justifyContent: "flex-start", alignItems: "center", marginVertical: 20, paddingHorizontal: 10}}>
                        <Ionicons name="rocket" color="blue" size={25} />
                        <Text style={{...styles.consigne, fontSize: 20, fontWeight: "bold", alignSelf: "flex-start", paddingHorizontal: 10}}>
                            Challenge en cours :
                        </Text>
                    </View>
            
                    <TouchableOpacity style={{flexDirection:"column", alignItems: "center", marginVertical: 10, marginHorizontal:5}} 
                    onPress = {() => navigation.navigate('challenge_scene', {challenge: challenges.onGoing})}>
                        
                        {challenges.onGoing.documents[0].pdf
                        ? 
                            <Image source={require("../../../assets/pdf.png")} 
                            style= {{height:128, width: 128}} resizeMode = "cover" /> 
                        : (challenges.onGoing.documents[0].image
                            ?
                                <Image source = {{uri: challenges.onGoing.documents[0].image}} 
                                style= {styles.image}
                                resizeMode = "cover" /> 
                            :   <Image source={require("../../../assets/file.png")} 
                                style= {{height:128, width: 128}}
                                resizeMode = "cover" /> 

                        )}

                        <Text style={{...styles.normalText, fontWeight : "700", marginTop: 10 }}>
                            {challenges.onGoing.type_epreuve? challenges.onGoing.type_epreuve.nom + " " + challenges.onGoing.numero + " " + printMatieresSelected(challenges.onGoing.matieres): "Document"}   
                        </Text>

                        <Text style={styles.normalText}>
                            {printNiveaux(challenges.onGoing.niveaux) + " " + challenges.onGoing.annee_scolaire}     
                        </Text>

                        {challenges.onGoing.ecole && 
                            <Text style={styles.normalText}>
                                {challenges.onGoing.ecole.nom}
                            </Text>
                        }

                    </TouchableOpacity>
                </View>
            :
                <View style={{flexDirection:"column", alignItems: "center", marginVertical : 10,marginHorizontal : 5 }} >
                    <Image source={require("../../../assets/inspiringCelebrity/nikola-tesla.jpg")} 
                    style={{height:200, width: 200}} 
                    resizeMode = "contain" /> 
                    <Text style={{...styles.consigne, textAlign: "center", fontSize: 20, fontWeight: "bold", marginVertical: 10}}>
                        Prêt(e) à relever un nouveau défi ? 
                    </Text>
                </View>
            }

            <TouchableOpacity style={{...styles.btn, backgroundColor: (isLightOn ? styles.lightOn.backgroundColor : styles.lightOff.backgroundColor)}}
                 onPress = {() => navigation.navigate('nouveau_challenge')} >
                <Text style={{...styles.btnText, color: (isLightOn ? styles.lightOn.color : styles.lightOff.color)}}>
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
        height: 170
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
    },
    lightOn: {
        backgroundColor: blue,
        color: 'black'
    },
    lightOff: {
        backgroundColor: 'black',
        color: blue
    },
});