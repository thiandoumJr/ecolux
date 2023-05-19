import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ChapitreScreen from "../screens/recherches/home/ChapitreScreen";
import ProposCorrection from "../screens/recherches/home/ProposCorrection";
import Corrections from "../screens/recherches/home/Corrections";
import SearchScreen from "../screens/recherches/home/SearchSreen";
import Images from "../screens/recherches/home/Images";
import Notation1 from "../screens/recherches/home/Notation1";
import Notation2 from "../screens/recherches/home/Notation2";
import RetourCorrect from "../screens/recherches/home/RetourCorrect";
import Notation3 from "../screens/recherches/home/Notation3";
import Notation4 from "../screens/recherches/home/Notation4";
import Login from "../screens/recherches/home/Login";
import signup from "../screens/recherches/home/Signup";
import Solution1 from "../screens/recherches/home/Solution1";
import Solution2 from "../screens/recherches/home/Solution2";
import Solution3 from "../screens/recherches/home/Solution3";
import CameraComp from "../screens/recherches/home/CameraComp";
import { getToken } from "../../assets/constants";
import React from "react";

const Stack = createNativeStackNavigator();
const AuthContext = React.createContext();


const Navigation = () => {

  const getTokens = async () => {
   result = await getToken();
  }

  return (
    <AuthContext.Provider value="token">
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" component={Login} />
        <Stack.Screen name="rechercher" component={SearchScreen} />
        <Stack.Screen name="signup" component={signup} />        
        <Stack.Screen name="chapitre" component={ChapitreScreen} />
        <Stack.Screen name="propos" component={ProposCorrection} />
        <Stack.Screen name="correction" component={Corrections} />
        <Stack.Screen name="img" component={Images} />
        <Stack.Screen name="note1" component={Notation1} />
        <Stack.Screen name="note2" component={Notation2} />
        <Stack.Screen name="note3" component={Notation3} />
        <Stack.Screen name="note4" component={Notation4} />
        <Stack.Screen name="retour" component={RetourCorrect} />
        <Stack.Screen name="sol1" component={Solution1} />
        <Stack.Screen name="sol2" component={Solution2} />
        <Stack.Screen name="sol3" component={Solution3} />
        <Stack.Screen name="camera" component={CameraComp} />
      </Stack.Navigator>
    </NavigationContainer>
    </AuthContext.Provider>
  );
};

export default Navigation;
