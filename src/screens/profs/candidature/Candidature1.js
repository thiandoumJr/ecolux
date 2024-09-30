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
const Candidature1Screen = ({navigation}) => {
  
  const {userData, setUserData} = useContext(AuthContext);

  return (<Text>Candidature</Text>);
}



export default Candidature1Screen;
