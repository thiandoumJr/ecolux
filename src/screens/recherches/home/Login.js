import { useNavigation } from "@react-navigation/native";
import * as SecureStore from 'expo-secure-store';
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { API_SERVER, getToken } from "../../../../assets/constants";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [logErr, setLogErr] = useState(null);

  const navigation = useNavigation();

  const checkLogin = async () => {
    let result = await getToken()

    if (!result) {
      navigation.navigate("rechercher");
    }
  }

  useEffect(() => {
    
    checkLogin();

  }, []);
  

  const handleLogin = async () => {
    try {
      // Call backend API to authenticate user and get token
      const response = await fetch(API_SERVER + "/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });
      const responseJson = await response.json();
      // Check if authentication succeeded
      //console.log("REPONSE " + JSON.stringify(response));
      if (response.status === 200) {

        // Store token in SecureStore
        await SecureStore.setItemAsync("token", responseJson.token);
        
          navigation.navigate("rechercher");
      
      } else if (response.status === 404) {
        setLogErr("Login et/ou mot de passe incorrect");
      } else{
        console.log("Authentication failed");
        return false;
      }
    } catch (err) {
      console.log("Authentication error:");
      return false;
    }
  };

  return (
    <View style={styles.cantainer}>
      <Text style={styles.headerTxt}>WELCOME</Text>
      <View style={styles.subView}>
        <Text style={styles.subTxt}>Login</Text>
        {logErr ? <Text style={styles.error}>{logErr}</Text> : null}
        <TextInput
          style={styles.nameInput}
          defaultValue={username}
          placeholder="Téléphone"
          onChangeText={setUsername}
        />
        <TextInput
          defaultValue={password}
          secureTextEntry={true}
          style={styles.nameInput}
          placeholder="Password"
          onChangeText={setPassword}
        />
        <TouchableOpacity style={styles.btn} onPress={handleLogin}>
          <Text style={styles.btnTxt}>Login</Text>
        </TouchableOpacity>
        <View style={styles.endView}>
          <Text style={styles.endTxt}>Create an account?</Text>
          <TouchableOpacity
            style={styles.endBtn}
            onPress={() => navigation.navigate("signup")}
          >
            <Text style={styles.loginTxt}>SignUp</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default Login;

const styles = StyleSheet.create({
  cantainer: {
    backgroundColor: "#4DD4FF",
    height: 700,
  },
  subView: {
    backgroundColor: "white",
    height: 430,
    marginTop: 240,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
  },
  headerTxt: {
    fontSize: 40,
    marginLeft: 40,
    fontWeight: "bold",
    color: "white",
    position: "absolute",
    marginTop: 140,
  },
  error: {
    marginLeft: 40,
    marginTop: 5,
    color: "red",
  },
  subTxt: {
    color: "black",
    marginTop: 20,
    fontSize: 30,
    fontWeight: "bold",
    marginLeft: 40,
  },
  nameInput: {
    height: 40,
    width: 270,
    marginLeft: 40,
    borderBottomWidth: 1,
    marginTop: 30,
  },
  btn: {
    height: 50,
    width: 200,
    backgroundColor: "#4DD4FF",
    borderRadius: 80,
    borderWidth: 1,
    marginLeft: 70,
    marginTop: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  btnTxt: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
  },
  endView: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  endTxt: {
    fontSize: 15,
    marginTop: 30,
    marginLeft: 60,
    fontWeight: "bold",
  },
  endBtn: {
    marginRight: 80,
  },
  loginTxt: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 24,
  },
});
