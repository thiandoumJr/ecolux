import Ionicons from "@expo/vector-icons/Ionicons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  createDrawerNavigator, DrawerItemList
} from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createContext, React, useEffect, useState } from "react";
import { Image, SafeAreaView, Text, View } from "react-native";
import "react-native-gesture-handler"; //Must Be at the top of imports
import { blue, gray, idProf, idStudent } from "../../assets/constants";
import ProfileScreen from "../screens/profile/Profile";
import Etape1 from "../screens/profs/candidature/Etape1";
import Etape2 from "../screens/profs/candidature/Etape2";
import Etape3 from "../screens/profs/candidature/Etape3";
import Etape4 from "../screens/profs/candidature/Etape4";
import Etape5 from "../screens/profs/candidature/Etape5";
import Etape6 from "../screens/profs/candidature/Etape6";
import CourseScreen from "../screens/profs/course/Course";
import VisibilityScreen from "../screens/profs/visibility/Visibility";
import ChapitreScreen from "../screens/recherches/home/ChapitreScreen";
import Corrections from "../screens/recherches/home/Corrections";
import Images from "../screens/recherches/home/Images";
import Notation1 from "../screens/recherches/home/notation/Notation1";
import Notation2 from "../screens/recherches/home/notation/Notation2";
import Notation3 from "../screens/recherches/home/notation/Notation3";
import Notation4 from "../screens/recherches/home/notation/Notation4";
import ProposCorrection from "../screens/recherches/home/ProposCorrection";
import CameraCouvert from "../screens/recherches/home/proposition/CameraCouvert";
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
import CameraComp from "../screens/recherches/home/solution/CameraComp";
import Gallery from "../screens/recherches/home/solution/Gallery";
import Solution1 from "../screens/recherches/home/solution/Solution1";
import Solution2 from "../screens/recherches/home/solution/Solution2";
import Solution3 from "../screens/recherches/home/solution/Solution3";
import FinanceScreen from "../screens/support/finance";
import SupportScreen from "../screens/support/index";
import Login from "../screens/user/Login";
import Logout from "../screens/user/Logout";
import NotKnownUser from "../screens/user/NotKnownUser";
import SignUp1Screen from "../screens/user/signUp/Signup1";
import SignUp2Screen from "../screens/user/signUp/Signup2";
import SignUp3Screen from "../screens/user/signUp/Signup3";
import SignUp4Screen from "../screens/user/signUp/Signup4";
import { getUserData } from "./UserData";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

export const AuthContext = createContext({});

/* <> </> */
const UserStack = ({ navigation }) => {
  return (
    <Drawer.Navigator
      screenOptions={() => ({
        headerShown: true,
        headerTitle: "Mon profil",
        headerTitleStyle: {
          fontSize: 26,
        },
        headerStyle: {
          backgroundColor: blue,
        },
      })}
      drawerContent={(props) => {
        return (
          <SafeAreaView
            style={{ flex: 1, paddingTop: 20, backgroundColor: gray }}
          >
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                height: 140,
              }}
            >
              <Image
                style={{ width: 120, resizeMode: "contain" }}
                source={require("../../assets/icon-1.png")}
              />
            </View>
            <DrawerItemList {...props} />
            <Text
              style={{
                fontSize: 12,
                fontStyle: "italic",
                color: "black",
                marginTop: 30,
                alignSelf: "center",
              }}
            >
              {" "}
              Alhamdoulilah <Ionicons
                name="heart"
                color="black"
                size={20}
              />{" "}
            </Text>
          </SafeAreaView>
        );
      }}
    >
      <Drawer.Screen
        name="profile"
        component={ProfileScreen}
        options={{
          title: "Mon profil",
          drawerIcon: () => <Ionicons name="person" color="black" size={20} />,
        }}
      />
      <Drawer.Screen
        name="logout"
        component={Logout}
        options={{
          title: "Se déconnecter",
          drawerIcon: () => <Ionicons name="log-out" color="black" size={20} />,
        }}
      />
    </Drawer.Navigator>
  );
};

const AuthStack = ({ navigation }) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" component={Login} />
      <Stack.Screen name="sign_up_1" component={SignUp1Screen} />
      <Stack.Screen name="sign_up_2" component={SignUp2Screen} />
      <Stack.Screen name="sign_up_3" component={SignUp3Screen} />
      <Stack.Screen name="sign_up_4" component={SignUp4Screen} />
    </Stack.Navigator>
  );
};

const LivreStack = ({ navigation }) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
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
    </Stack.Navigator>
  );
};

const SupportStack = ({ navigation }) => {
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

const CandidatureStack = ({ navigation }) => {
  return (
    <Stack.Navigator
      screenOptions={() => ({
        headerShown: true,
        headerTitle: "Ma candidature",
        headerTitleStyle: {
          fontSize: 26,
        },
        headerStyle: {
          backgroundColor: blue,
        },
      })}
    >
      <Stack.Screen name="profil_prof1" component={Etape1} />
      <Stack.Screen name="profil_prof2" component={Etape2} />
      <Stack.Screen name="profil_prof3" component={Etape3} />
      <Stack.Screen name="profil_prof4" component={Etape4} />
      <Stack.Screen name="profil_prof5" component={Etape5} />
      <Stack.Screen name="profil_prof6" component={Etape6} />
    </Stack.Navigator>
  );
};

const CourseStack = ({ navigation }) => {
  return (
    <Stack.Navigator
      screenOptions={() => ({
        headerShown: true,
        headerTitle: "Mes cours particuliers",
        headerTitleStyle: {
          fontSize: 26,
        },
        headerStyle: {
          backgroundColor: blue,
        },
      })}
    >
      <Stack.Screen name="courses-index" component={CourseScreen} />
    </Stack.Navigator>
  );
};

const VisibilityStack = ({ navigation }) => {
  return (
    <Stack.Navigator
      screenOptions={() => ({
        headerShown: true,
        headerTitle: "Ma visibilité",
        headerTitleStyle: {
          fontSize: 26,
        },
        headerStyle: {
          backgroundColor: blue,
        },
      })}
    >
      <Stack.Screen name="visibility-index" component={VisibilityScreen} />
    </Stack.Navigator>
  );
};

const Navigation = () => {
  const [userData, setUserData] = useState({ user: null, token: null });

  useEffect(() => {
    getUserData()
      .then((response) => {
        if (response && response.user && response.token) {
          console.log("User Data Successfully retrieved from SecureStore!");
          console.log(response.user);
          console.log(response.token);
          setUserData({
            ...userData,
            user: JSON.parse(response.user),
            token: response.token,
          });
        } else {
          console.log(
            "Echec de récupèration des données de l'utilisateur dans SecureStore!"
          );
        }
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <AuthContext.Provider value={{ userData, setUserData }}>
      <NavigationContainer>
        {userData && userData.user && userData.token ? (
          //S'il s'agit d'un élève
          userData.user.statut == idStudent ? (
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
                  } else if (route.name == "user") {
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
              <Tab.Screen name="user" component={UserStack} />
              <Tab.Screen name="livre" component={LivreStack} />
              <Tab.Screen name="support" component={SupportStack} />
            </Tab.Navigator>
          ) : //S'il s'agit d'un professeur
          userData.user.statut == idProf ? (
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
                  if (route.name == "course") {
                    iconName = focused ? "briefcase" : "briefcase-outline";
                  } else if (route.name == "visibility") {
                    iconName = focused ? "globe" : "globe-outline";
                  } else if (route.name == "user") {
                    iconName = focused ? "person" : "person-outline";
                  } else if (route.name == "candidature") {
                    iconName = focused ? "hand-left" : "hand-left-outline";
                  } else if (route.name == "support") {
                    iconName = focused ? "heart" : "heart-outline";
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
              <Tab.Screen name="user" component={UserStack} />
              <Tab.Screen name="candidature" component={CandidatureStack} />
              <Tab.Screen name="course" component={CourseStack} />
              <Tab.Screen name="visibility" component={VisibilityStack} />
              <Tab.Screen name="support" component={SupportStack} />
            </Tab.Navigator>
          ) : (
            //S'il ne s'agit ni d'un professeur ni d'un élève
            <Stack.Navigator>
              <Stack.Screen name="Not-known" component={NotKnownUser} />
              <Stack.Screen name="logout" component={Logout} />
            </Stack.Navigator>
          )
        ) : (
          <AuthStack />
        )}
      </NavigationContainer>
    </AuthContext.Provider>
  );
};

export default Navigation;
