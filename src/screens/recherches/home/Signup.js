import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { set } from "react-hook-form";
import { API_SERVER } from "../../../../assets/constants";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [last_name, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [first_name, setFirstname] = useState("");
  const [username_err, setUsernameErr] = useState("");
  const [email_err, setEmailErr] = useState("");
  const [password_err, setPasswordErr] = useState("");
  const navigation = useNavigation();

  const handleSignup = async () => {
    try {
      // Call backend API to authenticate user and get token
      const response = await fetch(API_SERVER+"/api/register/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          first_name,
          last_name,
          username,
          email,
          password,
          password2,
        }),
      })
        .then((response) => response.json())
        .then((result) => {
          console.log(result);
          setUsernameErr(result.username);
          setEmailErr(result.email);
          setPasswordErr(result.password);
          if (result.username === username && result.email === email) {
            navigation.navigate("login");
          }
        })
        .catch((error) => console.log(error));
    } catch (error) {
      console.error("Error occurred during signup:", error);
    }
  };

  return (
    <View style={styles.cantainer}>
      <Text style={styles.headerTxt}>WELCOME</Text>
      <View style={styles.subView}>
        <Text style={styles.subTxt}>Signup</Text>
        <TextInput
          defaultValue={last_name}
          onChangeText={setLastname}
          style={styles.nameInput}
          placeholder="Nom"
        />
        <TextInput
          defaultValue={first_name}
          onChangeText={setFirstname}
          style={styles.nameInput}
          placeholder="Prénom"
        />
        <TextInput
          defaultValue={username}
          style={styles.nameInput}
          placeholder="Téléphone"
          onChangeText={setUsername}
        />
        {username_err ? <Text style={styles.error}>{username_err}</Text> : null}
        <TextInput
          defaultValue={email}
          style={styles.nameInput}
          placeholder="Email"
          onChangeText={setEmail}
        />
        {email_err ? <Text style={styles.error}>{email_err}</Text> : null}
        <TextInput
          defaultValue={password}
          style={styles.nameInput}
          placeholder="Password"
          secureTextEntry={true}
          onChangeText={setPassword}
        />
        {password_err ? (
          <Text style={styles.error}>{password_err[0]} </Text>
        ) : null}
        {password_err ? (
          <Text style={styles.error}>{password_err[1]} </Text>
        ) : null}
        <TextInput
          defaultValue={password2}
          style={styles.nameInput}
          placeholder="Retape Password"
          secureTextEntry={true}
          onChangeText={setPassword2}
        />
        <TouchableOpacity style={styles.btn} onPress={handleSignup}>
          <Text style={styles.btnTxt}>SignUp</Text>
        </TouchableOpacity>
        <View style={styles.endView}>
          <Text style={styles.endTxt}>Already have an account?</Text>
          <TouchableOpacity
            style={styles.endBtn}
            onPress={() => navigation.navigate("login")}
          >
            <Text style={styles.loginTxt}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default Signup;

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
  error: {
    marginLeft: 40,
    marginTop: 5,
    color: "red",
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
