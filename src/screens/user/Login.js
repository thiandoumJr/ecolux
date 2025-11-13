import NetInfo from "@react-native-community/netinfo";
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator, Alert,
  ImageBackground,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { API_SERVER, blue, lightBlue } from "../../../assets/constants";
import { AuthContext } from "../../navigation/index";
import { saveUserData } from '../../navigation/UserData';


/* <> </> */
const Login = ({navigation}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [logErr, setLogErr] = useState(null);
  const {userData, setUserData, updateUserData, globalData, setGlobalData} = useContext(AuthContext);

  const similarColorToBackgroundImage = globalData?.globalDataObject?.similar_color_to_background_image || "white";
  const fontColorOnBackgroundColor = globalData?.globalDataObject?.font_color_on_background_color || "black";
  const fontColorOnBackgroundImage = globalData?.globalDataObject?.font_color_on_background_image || "black";
  const backgroundColorOnBackgroundImage = globalData?.globalDataObject?.background_color_on_background_image || lightBlue;
  const fontColorOnBackgroundImage2 = globalData?.globalDataObject?.font_color_on_background_image_2 || fontColorOnBackgroundImage;
  const fontColorOnBackgroundImage3 = globalData?.globalDataObject?.font_color_on_background_image_3 || fontColorOnBackgroundImage2;
  const fontColorOnBackgroundColor2 = globalData?.globalDataObject?.font_color_on_background_color_2 || fontColorOnBackgroundColor;
  const fontColorOnBackgroundColor3 = globalData?.globalDataObject?.font_color_on_background_color_3 || fontColorOnBackgroundColor2;
  const backgroundColorOnBackgroundImage2 = globalData?.globalDataObject?.background_color_on_background_image_2 || backgroundColorOnBackgroundImage;
  const backgroundColorOnBackgroundImage3 = globalData?.globalDataObject?.background_color_on_background_image_3 || backgroundColorOnBackgroundImage2;

  const [isLoading, setIsLoading] = useState(false);

  const [isLightOn, setIsLightOn] = useState(false);
  
  useEffect(() => {
          const intervalId = setInterval(() => {
            setIsLightOn(prevState => !prevState);
          }, 2000); // 2000ms = 2 seconds
      
          // Clean up the interval on component unmount
          return () => clearInterval(intervalId);
        
    }, []
  );
  

  useEffect(()=> {
    console.log('Login Component Charged!');
    console.log('Token:'+userData.token);
    console.log('User:'+userData.user);


  },[]);



  useEffect(() => {
      
          try {
              Speech.speak("Bienvenue dans Ecoluxe.    Si tu es nouveau, appuie sur créer un compte.    Si tu as déjà un compte, connectes-toi avec ton email et mot de passe.", {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
          } catch (error) {
              console.log(error);
          }
              
  
  }, []);

  const handleLogin = async () => {
    if(email && password){
      try {
        // Call backend API to authenticate user and get token
        const response = await fetch(API_SERVER + "/login/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: email.trim().toLowerCase(), password: password }),
        });
        const responseJson = await response.json();
        //console.log(responseJson);
        // Check if authentication succeeded
        //console.log("REPONSE " + JSON.stringify(response));
        if (response.status === 200) {
          console.log("Connexion réussie!");
          // Store token and user in SecureStore
          if(saveUserData(responseJson.user, responseJson.token)){
            updateUserData({...userData, user: responseJson.user, token: responseJson.token});
          }
        
        } else if (response.status === 404 || response.status === 400) {
          setLogErr("Email et/ou mot de passe incorrecte.");
        } else{
          setLogErr("Echec de connexion");
          console.log("Echec de connexion");
          return false;
        }
        setIsLoading(false);
      } catch (err) {
        setIsLoading(false);
        setLogErr("Echec de connexion");
        console.log("Authentication error:"+err);
        
        NetInfo.fetch().then(state => {
          /*console.log("Connection type", state.type);
          console.log("Is connected?", state.isConnected);
          console.log("Is internet reachable?", state.isInternetReachable);
          console.log("Details", state.details);*/
          if (state.isInternetReachable && state.isConnected) {
            Alert.alert('Rendez-vous dans quelque temps', "Le service sera disponible dans quelque temps.");
          }else{
            Alert.alert("Pas d'internet", "Veuillez vérifier votre connexion internet!");
          }
        });

        return false;
      }
  }else{
    setLogErr("Veuillez renseigner votre email et mot de passe.");
    setIsLoading(false);
  } 
  };

  const updateEmail = (text) => {
    setEmail(text);
    setLogErr('');
  }

  const updatePwd = (text) => {
    setPassword(text);
    setLogErr('');
  }

  const actionPwdForgotten = () => {
    setLogErr(null);
    navigation.navigate('forgotten_pwd_1');
  }

  return (
    <View style={{flex: 1}}>
    <View style={styles.container}>
      <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                              style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                              resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
        <ScrollView>
        <Text style={{...styles.headerTxt, fontFamily: "OpenSansBold", color: fontColorOnBackgroundImage}}>Ecolux</Text>
        <View style={{...styles.subView, backgroundColor: backgroundColorOnBackgroundImage}}>
          <Text style={{...styles.subTxt, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Se connecter</Text>
          {logErr && 
          <View style={{flexDirection: "column", alignItems: "center"}}>
            <Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{logErr}</Text>
            <TouchableOpacity onPress={() => actionPwdForgotten()} style={{borderBottomWidth: 1, marginTop: 10}}>
              <Text style={{fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}> J'ai oublié mon mot de passe?</Text>
            </TouchableOpacity>
          </View> 
          }
          
          { (Platform.OS == "ios" || Platform.OS == "macos") ?
              <View style={{flexDirection: "column", width: "90%"}}>
                <View style={{ flexDirection: "column", alignItems: "flex-start", width: "100%", marginTop: 30}}>
                  <Text style={{fontSize: 20, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>
                    Email
                  </Text>
                  <TextInput
                    style={{...styles.nameInput, fontFamily: "OpenSansRegular", borderBottomColor: fontColorOnBackgroundColor, color: fontColorOnBackgroundColor}}
                    defaultValue={email}
                    placeholder="Email"
                    onChangeText={updateEmail}
                    placeholderTextColor={fontColorOnBackgroundColor}
                  />
                </View>
                <View style={{ flexDirection: "column", alignItems: "flex-start", width: "100%", marginTop: 30}}>
                  <Text style={{fontSize: 20, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>
                    Mot de passe
                  </Text>
                  <TextInput
                    defaultValue={password}
                    secureTextEntry={true}
                    style={{...styles.nameInput, fontFamily: "OpenSansRegular", borderBottomColor: fontColorOnBackgroundColor, color: fontColorOnBackgroundColor}}
                    placeholder="Mot de passe"
                    onChangeText={updatePwd}
                    placeholderTextColor={fontColorOnBackgroundColor}
                  />
                </View>
              </View> :
              <View style={{flexDirection: "column", width: "90%"}}>
                <TextInput
                    style={{...styles.nameInput, fontFamily: "OpenSansRegular", marginTop: 30, borderBottomColor: fontColorOnBackgroundColor, color: fontColorOnBackgroundColor}}
                    defaultValue={email}
                    placeholder="Email"
                    onChangeText={updateEmail}
                    placeholderTextColor={fontColorOnBackgroundColor}
                />

                <TextInput
                    defaultValue={password}
                    secureTextEntry={true}
                    style={{...styles.nameInput, fontFamily: "OpenSansRegular", marginTop: 30, borderBottomColor: fontColorOnBackgroundColor, color: fontColorOnBackgroundColor}}
                    placeholder="Mot de passe"
                    onChangeText={updatePwd}
                    placeholderTextColor={fontColorOnBackgroundColor}
                />
              </View>
          }
          
          
          
          {isLoading ? 
              <ActivityIndicator style={{ alignSelf: 'center', marginTop: styles.btn.marginTop }} color={fontColorOnBackgroundColor}/>
          :
            <TouchableOpacity style={{...styles.btn, backgroundColor: fontColorOnBackgroundColor}} onPress={() => {setIsLoading(true); handleLogin();}}>
              <Text style={{...styles.btnTxt, fontFamily: "OpenSansBold", color: backgroundColorOnBackgroundImage}}>Se connecter</Text>
            </TouchableOpacity>
          }
          <Text style={{marginTop: 30, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>Vous êtes nouveau ?</Text>
          <TouchableOpacity style={{marginTop: 5}} onPress={() => navigation.navigate("sign_up_1")}>
            <Text style={{...styles.endTxt, fontFamily: "OpenSansBold", color: (isLightOn ? fontColorOnBackgroundColor : 
              ((backgroundColorOnBackgroundImage2 != backgroundColorOnBackgroundImage) ? backgroundColorOnBackgroundImage2 : similarColorToBackgroundImage) )}}>{"--> Créer un compte"}</Text>
          </TouchableOpacity>
        </View>
        </ScrollView>
      </ImageBackground>
    </View>
    </View>
  );
};
export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerTxt: {
    //fontWeight: "bold",
    alignSelf: 'center',
    fontSize: 40,
    marginTop: 50,
    color: "white",
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  subView: {
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: "white",
    marginTop: 50,
    borderRadius: 40,
    height: 450
    
  },
  subTxt: {
    //fontWeight: "bold",
    color: "black",
    marginTop: 20,
    fontSize: 30,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  error: { 
    marginTop: 5,
    color: "red",
  },
  nameInput: {
    height: 40,
    width: '100%',
    borderBottomWidth: 1,
    fontSize: 20,
    paddingHorizontal: 3,
    paddingVertical: 5
  },
  nameInputTel: {
    height: 40,
    fontSize: 20,
    
  },
  btn: {
    height: 50,
    width: '50%',
    backgroundColor: "#4DD4FF",
    borderRadius: 80,
    borderWidth: 1,
    marginTop: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  btnTxt: {
    color: "white",
    //fontWeight: "bold",
    fontSize: 20,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  endBtn: {
    marginTop: 30,
  },
  endTxt: {
    fontSize: 15,
    //fontWeight: "bold",
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  lightOn: {
      backgroundColor: blue,
      color: 'black'
  },
  lightOff: {
      backgroundColor: 'black',
      color: 'blue'
  }
});
