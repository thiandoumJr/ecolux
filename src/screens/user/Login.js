import * as SecureStore from 'expo-secure-store';
import React, { useContext, useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView
} from "react-native";
import { API_SERVER } from "../../../assets/constants";
import { AuthContext } from "../../navigation/index";

/* <> </> */
const Login = ({navigation}) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [logErr, setLogErr] = useState(null);
  const {userData, setUserData} = useContext(AuthContext);

  useEffect(()=> {
    console.log('Login Component Charged!');
    console.log('Token:'+userData.token);
    console.log('User:'+userData.user);
  },[]);

  const handleLogin = async () => {
    if(phoneNumber && password){
      try {
        // Call backend API to authenticate user and get token
        const response = await fetch(API_SERVER + "/login/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ tel: phoneNumber, password: password }),
        });
        const responseJson = await response.json();
        console.log(responseJson);
        // Check if authentication succeeded
        //console.log("REPONSE " + JSON.stringify(response));
        if (response.status === 200) {
          console.log("Connexion réussie!");
          // Store token and user in SecureStore
          await SecureStore.setItemAsync("token", responseJson.token);
          await SecureStore.setItemAsync("user", JSON.stringify(responseJson.user));
          setUserData({...userData, user: responseJson.user, token: responseJson.token});
        
        } else if (response.status === 404 || response.status === 400) {
          setLogErr("Télephone et/ou mot de passe incorrecte.");
        } else{
          setLogErr("Echec de connexion");
          console.log("Echec de connexion");
          return false;
        }
      } catch (err) {
        setLogErr("Echec de connexion");
        console.log("Authentication error:"+err);
        return false;
      }
  }else{
    setLogErr("Veuillez renseigner votre téléphone et mot de passe.");
  }
  };

  const updatePhoneNumber = (text) => {
    setPhoneNumber(text);
    setLogErr('');
  }

  const updatePwd = (text) => {
    setPassword(text);
    setLogErr('');
  }

  return (
    <ScrollView>
    <View style={styles.container}>
      <Text style={styles.headerTxt}>Ecolux</Text>
      <View style={styles.subView}>
        <Text style={styles.subTxt}>Se connecter</Text>
        {logErr ? <Text style={styles.error}>{logErr}</Text> : null}
        <TextInput
          style={styles.nameInput}
          defaultValue={phoneNumber}
          placeholder="Téléphone"
          onChangeText={updatePhoneNumber}
        />
        <TextInput
          defaultValue={password}
          secureTextEntry={true}
          style={styles.nameInput}
          placeholder="Mot de passe"
          onChangeText={updatePwd}
        />
        <TouchableOpacity style={styles.btn} onPress={() => handleLogin()}>
          <Text style={styles.btnTxt}>Se connecter</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.endBtn} onPress={() => navigation.navigate("sign_up_1")}>
          <Text style={styles.endTxt}>Créer un compte ?</Text>
        </TouchableOpacity>
      </View>
    </View>
    </ScrollView>
  );
};
export default Login;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#4DD4FF",
  },
  headerTxt: {
    alignSelf: 'center',
    fontSize: 40,
    marginTop: 50,
    fontWeight: "bold",
    color: "white",
  },
  subView: {
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: "white",
    marginTop: 50,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    height: 450
    
  },
  subTxt: {
    color: "black",
    marginTop: 20,
    fontSize: 30,
    fontWeight: "bold",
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
    fontSize: 20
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
  }
});
