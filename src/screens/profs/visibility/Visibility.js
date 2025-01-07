import * as SecureStore from 'expo-secure-store';
import React, { useContext} from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView
} from "react-native";
import { API_SERVER } from "../../../../assets/constants";
import { AuthContext } from "../../../navigation/index";

/* <> </> */
const VisibilityScreen = ({navigation}) => {
  
  const {userData, setUserData} = useContext(AuthContext);

  return (<Text>Visibilité</Text>);
}



export default VisibilityScreen;
