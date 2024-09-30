import * as SecureStore from 'expo-secure-store';
import { React, useContext } from "react";
import { AuthContext } from "../../navigation/index";


/* <> </> */
const Logout = ({navigation}) => {
  const {userData, setUserData} = useContext(AuthContext);
  const logout = async () => {
    try {
      await SecureStore.deleteItemAsync("token");
      await SecureStore.deleteItemAsync("user");
      await SecureStore.deleteItemAsync("eleve");
      await SecureStore.deleteItemAsync("expoNotifTokenSentOnServer");
      await SecureStore.deleteItemAsync("expoNotifToken");
      setUserData({token: null, user: null});
      console.log("Déconnexion réussie!");
    } catch (error) {
      console.log("Echec déconnexion " + error);
      navigation.navigate('login');
    }
  }

  const handleLogout = () => {
    logout()
    .then()
    .catch()
  }

  return handleLogout();
}

export default Logout;