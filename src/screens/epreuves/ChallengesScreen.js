import { Ionicons } from "@expo/vector-icons";
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import { ActivityIndicator, Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { API_SERVER, blue, lightBlue, statusRank, studentSpeeches } from "../../../assets/constants";
import { AuthContext } from "../../navigation";
import { chooseRandomlyFromTextList, printMatieresSelected, printNiveaux } from "../../navigation/algos";
import { getChallenges, getIdChallenge } from "../../navigation/UserData";



const ChallengesScreen = ({navigation}) => {
    const {userData, setUserData, updateUserData, challenges, setChallenges, updateChallenges, globalData, setGlobalData} = useContext(AuthContext);
    
    const similarColorToBackgroundImage = globalData?.globalDataObject?.similar_color_to_background_image || "white";
    const fontColorOnBackgroundColor = globalData?.globalDataObject?.font_color_on_background_color || "black";
    const fontColorOnBackgroundImage = globalData?.globalDataObject?.font_color_on_background_image || "black";
    const backgroundColorOnBackgroundImage = globalData?.globalDataObject?.background_color_on_background_image || lightBlue;
    const fontColorOnBackgroundImage2 = globalData?.globalDataObject?.font_color_on_background_image_2;
    const fontColorOnBackgroundImage3 = globalData?.globalDataObject?.font_color_on_background_image_3;
    const fontColorOnBackgroundColor2 = globalData?.globalDataObject?.font_color_on_background_color_2;
    const fontColorOnBackgroundColor3 = globalData?.globalDataObject?.font_color_on_background_color_3;
    const backgroundColorOnBackgroundImage2 = globalData?.globalDataObject?.background_color_on_background_image_2;
    const backgroundColorOnBackgroundImage3 = globalData?.globalDataObject?.background_color_on_background_image_3;
    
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
        console.log("reeefffffffffffrrrrrrrrrrrreeeeeeeeeeessssssssssssssshhhhhhhhhhhhiiiiinnnnnnnngggggggggggggg");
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
        <View style={{flex: 1}}>

        <View style={{backgroundColor: blue, width: "100%"}}>
            <View style={{flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginHorizontal: 10}}>
            <Text style={{...styles.title, fontFamily: "OpenSansBold"}}>Mes documents</Text>
            <TouchableOpacity 
                onPress={() => {

                    navigation.navigate("var_solutions", {isLivre: false});

                    try {
                        Speech.speak("à la une du jour", {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});  
                    } catch (error) {
                        console.log(error);
                    } 

                }} style={{borderBottomWidth: 1, marginTop: 5}}>
                    <Text style={{...styles.VAR, fontFamily: "OpenSansRegularItalic", paddingHorizontal: 5}}>voir à la une</Text>
            </TouchableOpacity>
            </View>
        </View> 

        <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                        style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                        resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>

            {isLoading ? (
                <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} color={fontColorOnBackgroundImage}/>
            ) :
            <ScrollView>
                <View style={{flexDirection:"column", alignItems:"center", backgroundColor: backgroundColorOnBackgroundImage, borderRadius: 10, marginHorizontal: 20, marginTop: 20}}>
                
                {challenges && challenges.onGoing && challenges.onGoing.documents && (challenges.onGoing.documents.length>0) ?
                    <View style= {{flexDirection:"column"}}>
                        <View style={{flexDirection: "row", width: "100%", justifyContent: "flex-start", alignItems: "center", marginVertical: 20, paddingHorizontal: 10}}>
                            <Ionicons name={"rocket"} color={fontColorOnBackgroundColor} size={30} />
                            <Text style={{...styles.consigne, color: fontColorOnBackgroundColor, fontSize: 20, fontFamily: "OpenSansBoldItalic", alignSelf: "flex-start", paddingHorizontal: 10}}>
                                Challenge en cours :
                            </Text>
                        </View>
                
                        <TouchableOpacity style={{flexDirection:"column", alignItems: "center", marginVertical: 10, marginHorizontal:5}} 
                            
                            key={challenges.onGoing.id}
                            onPress = {() => {

                                    navigation.navigate('challenge_scene', {challenge: challenges.onGoing});

                                    try {
                                        if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                                          let text = chooseRandomlyFromTextList(studentSpeeches["challenge_document_en_cours"])?.trim();
                                          console.log(text);
                                          if (text) {
                                            Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                                          }
                                        }  
                                    } catch (error) {
                                        console.log(error);
                                    }
                                
                                }
                            
                            }>
                            
                            
                            {challenges.onGoing.documents[0].pdf
                            ? 
                                <Image source={require("../../../assets/pdf.png")}
                                style= {{height:128, width: 128, opacity: 1}} resizeMode = "cover" /> 
                            : (challenges.onGoing.documents[0].image
                                ?
                                    <Image source = {{uri: challenges.onGoing.documents[0].image}} key={challenges.onGoing.documents[0].image}
                                    style= {styles.image}
                                    resizeMode = "cover" /> 
                                :   <Image source={require("../../../assets/file.png")} 
                                    style= {{height:128, width: 128}}
                                    resizeMode = "cover" /> 

                            )}

                            <Text style={{...styles.normalText, color: fontColorOnBackgroundColor, textAlign: "center", fontFamily: "OpenSansMedium", marginTop: 10 }}>
                                {challenges.onGoing.type_epreuve? challenges.onGoing.type_epreuve.nom + " " + challenges.onGoing.numero + " " + printMatieresSelected(challenges.onGoing.matieres): "Document"}   
                            </Text>

                            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor, textAlign: "center"}}>
                                {printNiveaux(challenges.onGoing.niveaux) + " " + challenges.onGoing.annee_scolaire}     
                            </Text>

                            {challenges.onGoing.ecole && 
                                <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor, textAlign: "center"}}>
                                    {challenges.onGoing.ecole.nom}
                                </Text>
                            }

                        </TouchableOpacity>
                    </View>
                :
                    <View style={{flexDirection:"column", alignItems: "center", marginVertical : 10, marginHorizontal : 5 }} >
                        <Image source={require("../../../assets/inspiringCelebrity/nikola-tesla.jpg")} 
                        style={{height:200, width: 200}} 
                        resizeMode = "contain" /> 
                        <Text style={{...styles.consigne, color: fontColorOnBackgroundColor, textAlign: "center", fontSize: 20, fontFamily: "OpenSansBoldItalic", marginVertical: 10}}>
                            Prêt(e) à relever un nouveau défi ? 
                        </Text>
                    </View>
                }

                <TouchableOpacity style={{...styles.btn, backgroundColor: (isLightOn ? fontColorOnBackgroundColor : backgroundColorOnBackgroundImage2)}}
                    onPress = {() => navigation.navigate('nouveau_challenge')} >
                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: (isLightOn ? backgroundColorOnBackgroundImage : fontColorOnBackgroundColor2)}}>
                        Démarrer un nouveau défi
                    </Text>
                </TouchableOpacity>

                </View>   
            </ScrollView>
            }
        </ImageBackground>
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
      //fontWeight: "700",
      fontSize: 26,
      color: "black",
      margin: 10,
      alignSelf: "center",
      marginTop: 15,
      paddingHorizontal: 10,
      paddingVertical: 5
    },
    VAR: {
      fontSize: 15,
      color: 'black',
      //fontStyle: 'italic',
    },
    consigne: {
      fontSize: 16,
      //fontStyle: "italic",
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