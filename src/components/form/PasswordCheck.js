import { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { API_SERVER, green } from "../../../assets/constants";

/* <> </> */
const PasswordCheck = ({identifier, actionInSuccess, actionInFailure, actionPwdForgotten}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [logErr, setLogErr] = useState(null);

  const handleLogin = async () => {
    if(identifier && password){
      try {
        // Call backend API to authenticate user and get token
        const response = await fetch(API_SERVER + "/login/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: identifier.trim().toLowerCase(), password: password }),
        });
        const responseJson = await response.json();
        //console.log(responseJson);
        // Check if authentication succeeded
        //console.log("REPONSE " + JSON.stringify(response));
        if (response.status === 200) {
          console.log("Authentification réussie!");
          actionInSuccess();
        
        } else if (response.status === 404 || response.status === 400) {
          setLogErr("mot de passe incorrecte.");
        } else{
          setLogErr("Oups, requête non traitée!");
          return false;
        }
        setIsLoading(false);
      } catch (err) {
        setIsLoading(false);
        setLogErr("Oups, requête non traitée!");
        return false;
      }
  }else{
    setLogErr("Veuillez renseigner votre mot de passe.");
    setIsLoading(false);
  }
  };


  const updatePwd = (text) => {
    setPassword(text);
    setLogErr('');
  }

  return (
    <View style={{width: '100%'}}>
        <Text style={{...styles.texte, fontFamily: "OpenSansRegular"}}>Merci de renseigner votre mot de passe pour certifier que c'est vous.</Text>
        <TextInput
          defaultValue={password}
          secureTextEntry={true}
          style={{...styles.nameInput, fontFamily: "OpenSansRegular"}}
          placeholder="Mot de passe"
          onChangeText={updatePwd}
        />
        {logErr ? 
        
        <View style={{flexDirection: "column", alignItems: "center"}}>
          <Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{logErr}</Text>
          <TouchableOpacity onPress={() => actionPwdForgotten()} style={{borderBottomWidth: 1, marginTop: 10}}>
            <Text style={{fontFamily: "OpenSansRegular"}}> J'ai oublié mon mot de passe?</Text>
          </TouchableOpacity>
        </View> 

           : null}

        {isLoading ? 
            <ActivityIndicator style={{ alignSelf: 'center', marginTop: styles.btn.marginTop, marginBottom: styles.btn.marginBottom }} />
        :
          <TouchableOpacity style={styles.btn} onPress={() => {setIsLoading(true); handleLogin();}}>
            <Text style={{...styles.btnTxt, fontFamily: "OpenSansRegular"}}>Envoyer</Text>
          </TouchableOpacity>
        }

        
    </View>
  );
};
export default PasswordCheck;

const styles = StyleSheet.create({
  texte: {
    fontSize: 18
  },
  error: {
    marginTop: 5,
    color: "red",
  },
  nameInput: {
    height: 40,
    width: '90%',
    borderBottomWidth: 1,
    paddingVertical: 5,
    marginTop: 30,
    fontSize: 20
  },
  btn: {
    width: '30%',
    height: 40,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 40,
    marginBottom: 20,
    paddingHorizontal: 5,
    backgroundColor: green
  },
  btnTxt:{
    fontSize: 18,
    color: 'black'
  }
});
