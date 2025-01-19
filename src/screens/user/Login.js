import * as SecureStore from 'expo-secure-store';
import React, { useContext, useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView, Image, ActivityIndicator, Alert
} from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { API_SERVER } from "../../../assets/constants";
import { AuthContext } from "../../navigation/index";
import { saveUserData } from '../../navigation/UserData';
import { blue } from '../../../assets/constants';

/* <> </> */
const Login = ({navigation}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [logErr, setLogErr] = useState(null);
  const {userData, setUserData, updateUserData} = useContext(AuthContext);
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
      <ScrollView>
      <Text style={styles.headerTxt}>Ecolux</Text>
      <View style={styles.subView}>
        <Text style={styles.subTxt}>Se connecter</Text>
        {logErr && 
        <View style={{flexDirection: "row", justifyContent: "flex-start", alignItems: "baseline"}}>
          <Text style={styles.error}>{logErr}</Text>
          <TouchableOpacity onPress={() => actionPwdForgotten()}>
            <Text> Oublié?</Text>
          </TouchableOpacity>
        </View> 
        }
        
    
        <TextInput
              style={styles.nameInput}
              defaultValue={email}
              placeholder="Email"
              onChangeText={updateEmail}
        />
        
        <TextInput
          defaultValue={password}
          secureTextEntry={true}
          style={styles.nameInput}
          placeholder="Mot de passe"
          onChangeText={updatePwd}
        />
        {isLoading ? 
            <ActivityIndicator style={{ alignSelf: 'center', marginTop: styles.btn.marginTop }} />
        :
          <TouchableOpacity style={styles.btn} onPress={() => {setIsLoading(true); handleLogin();}}>
            <Text style={styles.btnTxt}>Se connecter</Text>
          </TouchableOpacity>
        }
        <Text style={{marginTop: 30}}>Vous êtes nouveau ?</Text>
        <TouchableOpacity style={{marginTop: 5}} onPress={() => navigation.navigate("sign_up_1")}>
          <Text style={{...styles.endTxt, color: (isLightOn ? styles.lightOn.color : styles.lightOff.color)}}>{"--> Créer un compte"}</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </View>
    </View>
  );
};
export default Login;

const styles = StyleSheet.create({
  container: {
    backgroundColor: blue,
    flex: 1,
  },
  headerTxt: {
    fontWeight: "bold",
    alignSelf: 'center',
    fontSize: 40,
    marginTop: 50,
    color: "white",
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
    fontWeight: "bold",
    color: "black",
    marginTop: 20,
    fontSize: 30,
  },
  error: {
    
    marginTop: 5,
    color: "red",
  },
  nameInput: {
    height: 40,
    width: '90%',
    borderBottomWidth: 1,
    marginTop: 30,
    fontSize: 20,
    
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
    fontWeight: "bold",
    fontSize: 20,
  },
  endBtn: {
    marginTop: 30,
  },
  endTxt: {
    fontSize: 15,
    fontWeight: "bold",
  },
  lightOn: {
      backgroundColor: blue,
      color: 'black'
  },
  lightOff: {
      backgroundColor: 'black',
      color: blue
  }
});
