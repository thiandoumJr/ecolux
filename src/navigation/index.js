import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { blue } from "../../assets/constants";
import CameraComp from "../screens/recherches/home/solution/CameraComp";
import ChapitreScreen from "../screens/recherches/home/ChapitreScreen";
import Corrections from "../screens/recherches/home/Corrections";
import Gallery from "../screens/recherches/home/solution/Gallery";
import Images from "../screens/recherches/home/Images";
import Login from "../screens/recherches/home/Login";
import Notation1 from "../screens/recherches/home/notation/Notation1";
import Notation2 from "../screens/recherches/home/notation/Notation2";
import Notation3 from "../screens/recherches/home/notation/Notation3";
import Notation4 from "../screens/recherches/home/notation/Notation4";
import Profile from "../screens/recherches/home/Profile";
import ProposCorrection from "../screens/recherches/home/ProposCorrection";
import ProposLivre from "../screens/recherches/home/proposition/ProposLivre";
import ProposLivre1 from "../screens/recherches/home/proposition/ProposLivre1";
import ProposLivre2 from "../screens/recherches/home/proposition/ProposLivre2";
import ProposLivre3 from "../screens/recherches/home/proposition/ProposLivre3";
import ProposLivre4 from "../screens/recherches/home/proposition/ProposLivre4";
import ProposLivre5 from "../screens/recherches/home/proposition/ProposLivre5";
import ProposLivre6 from "../screens/recherches/home/proposition/ProposLivre6";
import ProposLivre7 from "../screens/recherches/home/proposition/ProposLivre7";
import RetourCorrect from "../screens/recherches/home/RetourCorrect";
import SearchScreen from "../screens/recherches/home/SearchSreen";
import Solution1 from "../screens/recherches/home/solution/Solution1";
import Solution2 from "../screens/recherches/home/solution/Solution2";
import Solution3 from "../screens/recherches/home/solution/Solution3";
import SupportScreen from "../screens/support/index";
import FinanceScreen from "../screens/support/finance";
import CameraCouvert from "../screens/recherches/home/proposition/CameraCouvert";
import Etape1 from "../screens/salleDesProfs/candidature/Etape1";
import Photo from "../screens/salleDesProfs/candidature/Photo";
import Etape2 from "../screens/salleDesProfs/candidature/Etape2";
import Etape3 from "../screens/salleDesProfs/candidature/Etape3";
import Etape4 from "../screens/salleDesProfs/candidature/Etape4";
import Etape5 from "../screens/salleDesProfs/candidature/Etape5";
import Etape6 from "../screens/salleDesProfs/candidature/Etape6";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const AuthContext = React.createContext();

const LivreStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="profil_prof1" component={Etape1} />
      <Stack.Screen name="profil_prof2" component={Etape2} />
      <Stack.Screen name="profil_prof3" component={Etape3} />
      <Stack.Screen name="profil_prof4" component={Etape4} />
      <Stack.Screen name="profil_prof5" component={Etape5} />
      <Stack.Screen name="profil_prof6" component={Etape6} />

      <Stack.Screen name="login" component={Login} />
      <Stack.Screen name="rechercher" component={SearchScreen} />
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
      <Stack.Screen name="gallery" component={Gallery} />
      <Stack.Screen name="prop_livre" component={ProposLivre} />
      <Stack.Screen name="prop_livre1" component={ProposLivre1} />
      <Stack.Screen name="prop_livre2" component={ProposLivre2} />
      <Stack.Screen name="prop_livre3" component={ProposLivre3} />
      <Stack.Screen name="prop_livre4" component={ProposLivre4} />
      <Stack.Screen name="prop_livre5" component={ProposLivre5} />
      <Stack.Screen name="prop_livre6" component={ProposLivre6} />
      <Stack.Screen name="prop_livre7" component={ProposLivre7} />
      <Stack.Screen name="cam_couv" component={CameraCouvert} />
      <Stack.Screen name="photo_nin" component={Photo} />
    </Stack.Navigator>
  );
};

const SupportStack = () => {
  return (
    <Stack.Navigator
      screenOptions={() => ({
        headerShown: true,
        headerTitle: "Supporter Ecolux",
        headerTitleStyle: {
          fontSize: 26,
        },
        headerStyle: {
          backgroundColor: blue,
        },
      })}
    >
      <Stack.Screen name="supportIndex" component={SupportScreen} />
      <Stack.Screen name="supportFinance" component={FinanceScreen} />
    </Stack.Navigator>
  );
};

const Navigation = () => {
  return (
    <AuthContext.Provider value="token">
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: {
              backgroundColor: blue,
            },
            tabBarActiveTintColor: "black",
            tabBarShowLabel: false,
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name == "livre") {
                iconName = focused ? "book" : "book-outline";
              } else if (route.name == "support") {
                iconName = focused ? "heart" : "heart-outline";
              } else if (route.name == "profile") {
                iconName = focused ? "person" : "person-outline";
              }
              return (
                <Ionicons
                  name={iconName}
                  color={color}
                  size={focused ? 35 : size}
                />
              );
            },
          })}
        >
          <Tab.Screen name="profile" component={Profile} />
          <Tab.Screen name="livre" component={LivreStack} />
          <Tab.Screen name="support" component={SupportStack} />
        </Tab.Navigator>
      </NavigationContainer>
    </AuthContext.Provider>
  );
};

export default Navigation;
