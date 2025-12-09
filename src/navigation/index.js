import Ionicons from "@expo/vector-icons/Ionicons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { DrawerItemList, createDrawerNavigator } from "@react-navigation/drawer";
import {
  DefaultTheme,
  NavigationContainer
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Linking from 'expo-linking';
import * as Notifications from 'expo-notifications';
import * as WebBrowser from 'expo-web-browser';
import { createContext, useEffect, useRef, useState } from "react";
import { Alert, AppState, Image, Modal, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import 'react-native-gesture-handler'; //Must Be at the top of imports
import { SafeAreaView } from 'react-native-safe-area-context';
import { API_SERVER, APP_VERSION_IN_STORE, blue, delayForChecking, gray, propositionMaxBail, rankGradedStudent, rankProf, rankStudent, scrCamera, statusRank } from "../../assets/constants";
import Loading from "../components/loading/loading";
import InfosComponent from '../components/other/InfosComponent';
import ChallengesScreen from '../screens/epreuves/ChallengesScreen';
import NouveauChallenge from '../screens/epreuves/NouveauChallenge';
import PartiesEpreuveScreen from '../screens/epreuves/PartiesEpreuveScreen';
import ProposEpreuve1 from '../screens/epreuves/proposition/ProposEpreuve1';
import ProposEpreuve2 from '../screens/epreuves/proposition/ProposEpreuve2';
import ProposEpreuve3 from '../screens/epreuves/proposition/ProposEpreuve3';
import ProposEpreuve4 from '../screens/epreuves/proposition/ProposEpreuve4';
import ProposEpreuve5 from '../screens/epreuves/proposition/ProposEpreuve5';
import ProfileScreen from "../screens/profile/Profile";
import CandidatureScreen from "../screens/profs/candidature/Candidature";
import CourseScreen from "../screens/profs/course/Course";
import VisibilityScreen from "../screens/profs/visibility/Visibility";
import ActForAllRankingScreen from '../screens/recherches/home/ActForAllRankingScreen';
import Corrections from "../screens/recherches/home/Corrections";
import Dossier1 from '../screens/recherches/home/dossier/Dossier1';
import ListeSolutions from "../screens/recherches/home/ListeSolutions";
import PartiesLivreScreen from "../screens/recherches/home/PartiesLivreScreen";
import ProposLivre1 from "../screens/recherches/home/proposition/ProposLivre1";
import ProposLivre2 from "../screens/recherches/home/proposition/ProposLivre2";
import ProposLivre3 from "../screens/recherches/home/proposition/ProposLivre3";
import ProposLivre4 from "../screens/recherches/home/proposition/ProposLivre4";
import ProposLivre5 from "../screens/recherches/home/proposition/ProposLivre5";
import SearchScreen from "../screens/recherches/home/SearchSreen";
import VARScreen from '../screens/recherches/home/VARScreen';
import SupportScreen from "../screens/support/index";
import SuperBoxScreen from '../screens/support/SuperBoxScreen';
import AccountScreen from "../screens/user/Account";
import ForgottenPwd1 from '../screens/user/ForgottenPwd/ForgottenPwd1';
import ForgottenPwd2 from '../screens/user/ForgottenPwd/ForgottenPwd2';
import ForgottenPwd3 from '../screens/user/ForgottenPwd/ForgottenPwd3';
import Login from "../screens/user/Login";
import Logout from "../screens/user/Logout";
import NotKnownUser from "../screens/user/NotKnownUser";
import SignUp1Screen from "../screens/user/signUp/Signup1";
import SignUp2Screen from "../screens/user/signUp/Signup2";
import SignUp3Screen from "../screens/user/signUp/Signup3";
import SignUp4Screen from "../screens/user/signUp/Signup4";
import SignupMatieresScreen from '../screens/user/signUp/SignupMatieres';
import { diffHoursFromNow, eligibleToPassProf, eligibleToPayAndPass, passValid } from "./algos";
import {
  getExpoNotificationToken,
  getLRUpdateVersion,
  getPaydunyaToken,
  getPostStats,
  getPreferredBooks, getPropositionRate,
  getUserData,
  getVoteStats,
  getVueStats,
  hasExpired,
  resetPropositionRate,
  saveExpoNotificationToken,
  saveLRUpdateVersion,
  savePaydunyaToken,
  savePropositionRate,
  saveStats,
  saveUser
} from "./UserData";



const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    //primary: 'rgb(255, 45, 85)',
    background:'white'
  },
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

export const AuthContext = createContext({});


/* <> </> */
const UserStack = ({navigation}) => {
  return (
    <Drawer.Navigator screenOptions={() => ({
      headerShown: true,
      headerTitle: "Mon profil",
      headerTitleStyle: {
        fontSize: 26,
        fontFamily: "OpenSansBold",
        paddingHorizontal: 10,
        paddingVertical: 5
      }, 
      headerStyle: {
        backgroundColor: blue,
      }
    })}
    drawerContent={(props) => {
      return (
        <SafeAreaView style={{flex:1, paddingTop: 20, backgroundColor: gray}}>
          <View style={{justifyContent: 'center', alignItems: 'center', height: 140}}>
            <Image style={{width: 120, resizeMode: 'contain'}} 
                  source={require('../../assets/icon-gray.png')}/>
          </View>
          <DrawerItemList {...props}/>
          <View style={{flex: 1, flexDirection: "column", justifyContent: "flex-end", paddingBottom: 20}}>
            <View style={{flexDirection: "row", justifyContent: "center", alignItems: "center"}}>
              <Ionicons name='heart' color={blue} size={20}/>
              <Text style={{ fontSize: 12, color: "black", fontFamily: "OpenSansRegularItalic"}}> Alhamdoulillah </Text> 
              <Ionicons name='heart' color={blue} size={20}/> 
            </View>
          </View>
        </SafeAreaView>
      );
     }}
    >
      <Drawer.Screen name="profile" component={ProfileScreen} options={{title: 'Mon profil', drawerIcon: () => <Ionicons name='person' color='black' size={20}/>}}/>
      <Drawer.Screen name="compte" component={AccountScreen} options={{title: 'Autres', drawerIcon: () => <Ionicons name='alert-circle-outline' color='black' size={20}/>}}/>
      {/*<Drawer.Screen name="logout" component={Logout} options={{title: 'Se déconnecter', drawerIcon: () => <Ionicons name='log-out' color='black' size={20}/>}}/>*/}
    </Drawer.Navigator>
  );
};


const AuthStack = ({navigation}) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" component={Login} />
      <Stack.Screen name="sign_up_1" component={SignUp1Screen} />
      <Stack.Screen name="sign_up_matieres" component={SignupMatieresScreen} />
      <Stack.Screen name="sign_up_2" component={SignUp2Screen} />
      <Stack.Screen name="sign_up_3" component={SignUp3Screen} />
      <Stack.Screen name="sign_up_4" component={SignUp4Screen} />
      <Stack.Screen name="forgotten_pwd_1" component={ForgottenPwd1} />
      <Stack.Screen name="forgotten_pwd_2" component={ForgottenPwd2} />
      <Stack.Screen name="forgotten_pwd_3" component={ForgottenPwd3} />
      <Stack.Screen name="logout" component={Logout} />
    </Stack.Navigator>
  );
};


const LivreStack = ({navigation}) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="rechercher" component={SearchScreen} initialParams={{searchText: ""}}/>
      <Stack.Screen name="livre_scene" component={PartiesLivreScreen}/>
      <Stack.Screen name="solutions" component={ListeSolutions} />
      <Stack.Screen name="correction" component={Corrections} />
      <Stack.Screen name="var_solutions" component={VARScreen} />
      <Stack.Screen name="prop_livre1" component={ProposLivre1} />
      <Stack.Screen name="prop_livre2" component={ProposLivre2} />
      <Stack.Screen name="prop_livre3" component={ProposLivre3} />
      <Stack.Screen name="prop_livre4" component={ProposLivre4} />
      <Stack.Screen name="prop_livre5" component={ProposLivre5} />
      <Stack.Screen name="dossier1" component={Dossier1} />
      <Stack.Screen name="logout" component={Logout} />
    </Stack.Navigator>
  );
};


const ChallengeStack = ({navigation}) => {
  return (
    <Stack.Navigator
      screenOptions={() => ({headerShown: false,})}
    >
      <Stack.Screen name="challenge_welcome" component={ChallengesScreen} />
      <Stack.Screen name="challenge_scene" component={PartiesEpreuveScreen}/>
      <Stack.Screen name="solutions" component={ListeSolutions} />
      <Stack.Screen name="correction" component={Corrections} />
      <Stack.Screen name="nouveau_challenge" component={NouveauChallenge} />
      <Stack.Screen name="var_solutions" component={VARScreen} />
      <Stack.Screen name="prop_epreuve1" component={ProposEpreuve1} />
      <Stack.Screen name="prop_epreuve2" component={ProposEpreuve2} />
      <Stack.Screen name="prop_epreuve3" component={ProposEpreuve3} />
      <Stack.Screen name="prop_epreuve4" component={ProposEpreuve4} />
      <Stack.Screen name="prop_epreuve5" component={ProposEpreuve5} />
      <Stack.Screen name="dossier1" component={Dossier1} />
      <Stack.Screen name="logout" component={Logout} />
    </Stack.Navigator>
  );
};

const SupportStack = ({navigation}) => {
  return (
    <Stack.Navigator
      screenOptions={() => ({
        headerShown: true,
        headerTitle: "Supporters de Ecolux",
        headerTitleStyle: {
          fontSize: 26,
          fontFamily: "OpenSansBold",
          paddingHorizontal: 10,
          paddingVertical: 5
        },
        headerStyle: {
          backgroundColor: blue, 
        }
      })}
    >
      <Stack.Screen name="supportIndex" component={SupportScreen} />
      <Stack.Screen name="super_box" component={SuperBoxScreen} />
      <Stack.Screen name="actforall_ranking" component={ActForAllRankingScreen} />
      <Stack.Screen name="logout" component={Logout} />
    </Stack.Navigator>
  );
};


const CandidatureStack = ({navigation}) => {
  return (
    <Stack.Navigator
      screenOptions={() => ({
        headerShown: true,
        headerTitle: "Ma candidature",
        headerTitleStyle: {
          fontSize: 26,
          fontFamily: "OpenSansBold"
        },
        headerStyle: {
          backgroundColor: blue,
        },
      })}
    >
      <Stack.Screen name="candidature-1" component={CandidatureScreen} />
    </Stack.Navigator>
  );
};


const StudentsUniverseStack = ({ navigation }) => {
  return (
    <Drawer.Navigator screenOptions={() => ({
      headerShown: true,
      headerTitle: "Arène des élèves",
      headerTitleStyle: {
        fontSize: 26,
        fontFamily: "OpenSansBold"
      }, 
      headerStyle: {
        backgroundColor: blue,
      }
    })}
    drawerContent={(props) => {
      return (
        <SafeAreaView style={{flex:1, paddingTop: 20, backgroundColor: gray}}>
          <View style={{justifyContent: 'center', alignItems: 'center', height: 140}}>
            <Image style={{width: 120, resizeMode: 'contain'}} 
                  source={require("../../assets/stadium.png")}/>
          </View>
          <DrawerItemList {...props}/>
        </SafeAreaView>
      );
     }}
    >
      <Drawer.Screen name="livres_universe" component={LivreStack} options={{title: 'Livres', drawerIcon: () => <Ionicons name='book' color='black' size={20}/>}}/>
      <Drawer.Screen name="challenges_universe" component={ChallengeStack} options={{title: 'Epreuves', drawerIcon: () => <Ionicons name='document-text' color='black' size={20}/>}}/>
    </Drawer.Navigator>
  );
};


const CourseStack = ({navigation}) => {
  return (
    <Stack.Navigator
      screenOptions={() => ({
        headerShown: true,
        headerTitle: "Mes cours particuliers",
        headerTitleStyle: {
          fontSize: 26,
          fontFamily: "OpenSansBold"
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


const VisibilityStack = ({navigation}) => {
  return (
    <Stack.Navigator
      screenOptions={() => ({
        headerShown: true,
        headerTitle: "Les Tendances",
        headerTitleStyle: {
          fontSize: 26,
          fontFamily: "OpenSansBold"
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




const Navigation = ({globalData, setGlobalData}) => {
  
  const [celebrities, setCelebrities] = useState({
    solution: null,
    pass: null,
    buy: null,
    bulletin: null,
    passProf: null,
  });
  const [ecoluxCompany, setEcoluxCompany] = useState(null);

  const [appVersion, setAppVersion] = useState(null);
  const [userData, setUserData] = useState({user: null, token: null});
  
  const updateUserData = (newState) => {
    setUserData(newState);
  };

  const [preferredBooks, setPreferredBooks] = useState([]);

  const [challenges, setChallenges] = useState({});
  const updateChallenges = (newState) => {
    console.log("xxxxxxxxxxxxxooooooooooooooooooo");
    setChallenges(newState);
  };

  const [deepLinkData, setDeepLinkData] = useState(null);
  const updateDeepLinkData = (newState) => {
    setDeepLinkData(newState);
  };

  const [isDeepLinkActive, setIsDeepLinkActive] = useState(false);
  const updateIsDeepLinkActive = (newState) => {
    setIsDeepLinkActive(newState);
  };

  console.log("wwwwwwwwwwwwiiiiiiiiiiiiiiiiiiiiiiii");

  const [screen, setScreen] = useState("");
  const [votes, setVotes] = useState(null);
  const [solutions, setSolutions] = useState(null);
  const [isPassModalVisible, setIsPassModalVisible] = useState(false);
  const [isPassProfModalVisible, setIsPassProfModalVisible] = useState(false);
  const [isUpdateAppModalVisible, setIsUpdateAppModalVisible] = useState(false);
  const [pass, setPass] = useState({});
  const [message, setMessage] = useState({title: "", content: ""});
  const [propositionCounter, setPropositionCounter] = useState(0);
  const [isWhereToGoDetermined, setIsWhereToGoDetermined ] = useState(false);
  const [isLoading2, setIsLoading2] = useState(false);
  const [toLoad, setToLoad] = useState();
  const [stats, setStats] = useState({
    nbVotes: 0,
    startingVoteDate: null,
    nbPosts: 0,
    startingPostDate: null,
    nbVues: 0,
    startingVueDate: null 
  });
  const [lastStrategyCheck, setLastStrategyCheck] = useState(null);
  const [lastMaxPropositionCheck, setLastMaxPropositionCheck] = useState(null);
  const [infos, setInfos] = useState(false);
  const [infosComponent, setInfosComponent] = useState(null);
  const paydunyaToken = useRef("");
  const userId = useRef(0);
  const userStatus = useRef(0);
  const browserLaunched = useRef(false);

  const [notification, setNotification] = useState(false);
  const [notificationPrinted, setNotificationPrinted] = useState(false);
  const notificationListener = useRef();
  const responseListener = useRef();



  const checkPassStrategyAndUpdates = (data) => {
    fetch(API_SERVER + '/paydunya/passSupport/',
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Token ' + data.token
      }
    })
    .then((response) => response.json())
    .then((objectResponse) => {
      //console.log(objectResponse);
      setPass({...objectResponse});

      if (data.user && data.user.statut && 
        ((data.user.statut.rang == statusRank.ELEVE) || (data.user.statut.rang == statusRank.ETUDIANT))) {

        if (objectResponse && objectResponse.celebrity) {
          if (celebrities) {
            if (celebrities.pass && celebrities.pass.id) {
              console.log("Nooooo Celebrity update !!!!!!!!!!!!!!!!!!!!");
              
            } else {
              console.log("1 Celebrity update !!!!!!!!!!!!!!!!!!!!");
              console.log(objectResponse);
              console.log(objectResponse.celebrity);
              setCelebrities((c) => ({...c, pass: objectResponse.celebrity}));
            }
          } else {
            console.log("2 Celebrity update !!!!!!!!!!!!!!!!!!!!");
            setCelebrities((c) => ({...c, pass: objectResponse.celebrity}));
          }
        }
        
        //Existe-il une demande de mise à jour prioritaire?
        if (objectResponse.APP_VERSION_IN_STORE && objectResponse.APP_VERSION_IN_STORE.FORCE_UPDATE &&
          (((Platform.OS == 'android') && APP_VERSION_IN_STORE && objectResponse.APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE 
          && objectResponse.APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim() && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim() && (objectResponse.APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim().toLowerCase() != APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim().toLowerCase())))){
          //Si Oui
          setIsUpdateAppModalVisible(true);
          setIsPassModalVisible(false);
        } else if (objectResponse.APP_VERSION_IN_STORE && objectResponse.APP_VERSION_IN_STORE.FORCE_UPDATE &&
          (((Platform.OS == 'ios') && APP_VERSION_IN_STORE && objectResponse.APP_VERSION_IN_STORE.APPLE_STORE && APP_VERSION_IN_STORE.APPLE_STORE 
          && objectResponse.APP_VERSION_IN_STORE.APPLE_STORE.trim() && APP_VERSION_IN_STORE.APPLE_STORE.trim() && (objectResponse.APP_VERSION_IN_STORE.APPLE_STORE.trim().toLowerCase() != APP_VERSION_IN_STORE.APPLE_STORE.trim().toLowerCase())))){
          //Si Oui
          setIsUpdateAppModalVisible(true);
          setIsPassModalVisible(false);  
        }
        else{
          //Si Non
          //Continuons avec la strategie de pass

          setStats((s) => {

            if(objectResponse && objectResponse.user && !((objectResponse.user.passPaid) && (passValid(objectResponse.user.passTo)))){
              //console.log("Pass Invalid!");
              //console.log(objectResponse.passInfo.strategy == objectResponse.STRATEGY_PAY_AND_PASS);
              if((objectResponse.passInfo.strategy == objectResponse.STRATEGY_PAY_AND_PASS) && eligibleToPayAndPass(objectResponse.user, objectResponse.passInfo, s) && (!paydunyaToken.current)){
                setIsPassModalVisible(true);
                setIsUpdateAppModalVisible(false);
              }else {
                setIsPassModalVisible(false);
              }
            }

            return {...s};
          });
        }
      } else if (data.user && data.user.statut && (data.user.statut.rang == statusRank.PROFESSEUR)) {
        if (objectResponse && objectResponse.celebrity) {
          if (celebrities) {
            if (celebrities.passProf && celebrities.passProf.id) {
              console.log("Nooooo Celebrity update !!!!!!!!!!!!!!!!!!!!");
            } else {
              console.log("1 Celebrity update !!!!!!!!!!!!!!!!!!!!");
              setCelebrities((c) => ({...c, passProf: objectResponse.celebrity}));
            }
          } else {
            console.log("2 Celebrity update !!!!!!!!!!!!!!!!!!!!");
            setCelebrities((c) => ({...c, passProf: objectResponse.celebrity}));
          }
        }

        //Existe-il une demande de mise à jour prioritaire?
        if (objectResponse.APP_VERSION_IN_STORE && objectResponse.APP_VERSION_IN_STORE.FORCE_UPDATE &&
          (((Platform.OS == 'android') && APP_VERSION_IN_STORE && objectResponse.APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE 
          && objectResponse.APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim() && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim() && (objectResponse.APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim().toLowerCase() != APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE.trim().toLowerCase())))){
          //Si Oui
          setIsUpdateAppModalVisible(true);
          setIsPassProfModalVisible(false);
        } else if (objectResponse.APP_VERSION_IN_STORE && objectResponse.APP_VERSION_IN_STORE.FORCE_UPDATE &&
          (((Platform.OS == 'ios') && APP_VERSION_IN_STORE && objectResponse.APP_VERSION_IN_STORE.APPLE_STORE && APP_VERSION_IN_STORE.APPLE_STORE 
          && objectResponse.APP_VERSION_IN_STORE.APPLE_STORE.trim() && APP_VERSION_IN_STORE.APPLE_STORE.trim() && (objectResponse.APP_VERSION_IN_STORE.APPLE_STORE.trim().toLowerCase() != APP_VERSION_IN_STORE.APPLE_STORE.trim().toLowerCase())))){
          //Si Oui
          setIsUpdateAppModalVisible(true);
          setIsPassProfModalVisible(false);  
        }
        else if (objectResponse.user && objectResponse.user.professeur 
          && (!(objectResponse.user.professeur.passPaid && passValid(objectResponse.user.professeur.passTo)))) {
          if (eligibleToPassProf(objectResponse.user, objectResponse.amortissement) && (!paydunyaToken.current)) {
            console.log("Yesssssssssssssss");

            setIsUpdateAppModalVisible(false);
            setIsPassProfModalVisible(true);
          } else {
            console.log("Noooooooooooooooo");
            setIsPassProfModalVisible(false);
          }
        }
      }
    })
    .catch((error) => console.log(error));
  }
  
  const checkPayment = (billToken, userId, userStatus, times, maxTimes, invoiceType = "" , orderId = 0) =>{
    if (times <= maxTimes ) {
      fetch(API_SERVER + '/paydunya/check/?billToken=' + billToken + '&userId=' + userId + '&userStatus=' + userStatus
      , { 
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      })
      .then((response) => {
        if(response.status == 200){
          setTimeout(()=>checkPayment(billToken, userId, userStatus, times+1, maxTimes, invoiceType, orderId), 10000);

        }else if(response.status == 201){
          response.json()
          .then((resp) => {
            setUserData((u) => {
              return {...u, user: resp.user};
            });
            setPass((p) => {
              return {...p, user: resp.user};
            });
            saveUser(resp.user);
          }).catch((error) => {
            console.log(error);
          })
          .finally(() => {
            if ((userStatus == statusRank.ELEVE) || (userStatus == statusRank.ETUDIANT)) {
                Alert.alert('Success', 'Votre Carte Supporter Ecolux a été renouvelé avec succés!', [{text: 'Ok', onPress: () => {}}]);
            } else if (userStatus == statusRank.PROFESSEUR) {
              Alert.alert('Success', 'Votre Pass Prof a été renouvelé avec succés!', [{text: 'Ok', onPress: () => {}}]);
            } else {
              Alert.alert('Success', 'Votre Pass a été renouvelé avec succés!', [{text: 'Ok', onPress: () => {}}]);
            }

            setIsPassModalVisible(false);
            setIsPassProfModalVisible(false);
            setIsLoading2(false);
            setToLoad('');
            savePaydunyaToken("");
          });
          
        }else{
          Alert.alert('Expiration page de paiement', "La page de paiement ouverte précédemment dans votre navigateur a expiré, veuillez bien fermer cette page. Le renouvellement de votre pass a échoué!", [{text: 'Ok', onPress: () => {}}]);
        }
      })
      .catch((error) => {
        Alert.alert('Expiration page de paiement', "La page de paiement ouverte précédemment dans votre navigateur a expiré, veuillez bien fermer cette page. Le renouvellement de votre pass a échoué!", [{text: 'Ok', onPress: () => {}}]);
      })
    }
  }

  const checkPaymentAndPassStrategyAndUpdates = (billToken, data) => {
      fetch(API_SERVER + '/paydunya/check/?billToken=' + billToken + '&userId=' + data.user.id 
        + '&userStatus=' + (data.user && data.user.statut && data.user.statut.rang) || 0
      , { 
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      })
      .then((response) => {

        if(response.status == 201){
          response.json()
          .then((resp) => {
            setUserData((u) => {
              return {...u, user: resp.user};
            });
            setPass((p) => {
              return {...p, user: resp.user};
            });
            saveUser(resp.user);
          }).catch((error) => {
            console.log(error);
          })
          .finally(() => {
            if (data.user && data.user.statut && 
              ((data.user.statut.rang == statusRank.ELEVE) || (data.user.statut.rang == statusRank.ETUDIANT))) {
                Alert.alert('Success', 'Votre Carte Supporter Ecolux a été renouvelé avec succés!', [{text: 'Ok', onPress: () => {}}]);
            } else if (data.user && data.user.statut && (data.user.statut.rang == statusRank.PROFESSEUR)) {
              Alert.alert('Success', 'Votre Pass Prof a été renouvelé avec succés!', [{text: 'Ok', onPress: () => {}}]);
            } else {
              Alert.alert('Success', 'Votre Pass a été renouvelé avec succés!', [{text: 'Ok', onPress: () => {}}]);
            }
          });
          
        }
        else{
          Alert.alert('Expiration page de paiement', "La page de paiement ouverte précédemment dans votre navigateur a expiré, veuillez bien fermer cette page. Le renouvellement de votre pass a échoué!", [{text: 'Ok', onPress: () => {}}]);
        }
      })
      .then((response) => {
          checkPassStrategyAndUpdates(data);
      })
      .catch((error) => {
        Alert.alert('Expiration page de paiement', "La page de paiement ouverte précédemment dans votre navigateur a expiré, veuillez bien fermer cette page. Le renouvellement de votre pass a échoué!", [{text: 'Ok', onPress: () => {}}]);
      })
      .finally(() => {savePaydunyaToken("");});
  }

  const usePaydunya = async(sum, tagline, description) => {
    let myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Token " + userData.token);
    fetch(API_SERVER + "/paydunya/PAYviaPAR/", {
        method: "POST",
        headers: myHeaders,
        body: JSON.stringify({
            'total_amount': sum,
            'tagline': tagline,
            'description': description
        })
    })
    .then((response) => { 
        return response.json();
    })
    .then((result) => {
        //console.log(result);
        if(result.response_text && result.response_text.includes("http") && result.token){
            //On garde le token au cas où il ne revient pas dans l'app afin dé checker à son retour
            savePaydunyaToken(result.token)
            .then(()=>{ 
              console.log(result.response_text);
              WebBrowser.openBrowserAsync(result.response_text, { showInRecents: true })
              .then((resp)=>{
                browserLaunched.current = true;
                userId.current = userData.user.id  || 0;
                userStatus.current = (userData.user.statut && userData.user.statut.rang) || 0;
                paydunyaToken.current = result.token;
                console.log('ooooooooooooooooooooooppppppppppppppppp');
                console.log(resp.type);
                if(resp.type != 'opened'){
                  
                  console.log('not opened!');
                  Alert.alert('Echec', "Votre navigateur ne s'est pas ouvert pour le paiement.", [{text: 'Ok', onPress: () => {}}]);
                
                  setIsLoading2(false);
                  setToLoad('');
                  savePaydunyaToken("");
                }else{
                  console.log('opened!');
                }
              }).catch((error) => {
                Alert.alert('Echec', "Votre navigateur ne s'est pas ouvert pour le paiement.", [{text: 'Ok', onPress: () => {}}]);
                
                setIsLoading2(false);
                setToLoad('');
                savePaydunyaToken("");
                // Handle the error appropriately
              })

              .catch((error)=>{
                setIsLoading2(false);
                setToLoad('');
                savePaydunyaToken("");
                //console.log(error);
                Alert.alert('Echec', 'Le renouvellement de votre pass annuel a échoué!', [{text: 'Ok', onPress: () => {}}]);
              })

            })
            .catch((error)=>{
              //console.log(error);
              setIsLoading2(false);
              setToLoad('');
              Alert.alert('Echec', 'Le renouvellement de votre pass annuel a échoué!', [{text: 'Ok', onPress: () => {}}]);
            })           
            
        }else{
            setIsLoading2(false);
            setToLoad('');
            console.log("unexpected result!");
            Alert.alert('Echec', 'Le renouvellement de votre pass annuel a échoué!', [{text: 'Ok', onPress: () => {}}]);
        }
    })
    .catch((error)=>{
        setIsLoading2(false);
        setToLoad('');
        console.log(error);
    })
}


const checkMaxProposition = async () => {
  getPropositionRate()
  .then((response) => {
    //console.log(response);
      if (response && response.propositionSince && response.propositionCount){
          console.log('Good proposition');
          if (hasExpired(response.propositionSince, propositionMaxBail)){
              console.log('expired!');
              resetPropositionRate(0)
              .then((response) => {
                if(response == true){
                  console.log('resetted!');
                  setPropositionCounter(0);
                }else{
                  console.log('not resetted!');
                  //lui maximiser quand même la possibilité de soumettre des solutions
                  setPropositionCounter(0);
                }
              })
          }else{
            setPropositionCounter(response.propositionCount); 
          }
      }else{
          resetPropositionRate(0)
          .then((response) => {
              if(response == true){
                  console.log('resetted!');
                  setPropositionCounter(0);
              }else{
                console.log('not resetted!');
                //lui maximiser quand même la possibilité de soumettre des solutions
                setPropositionCounter(0);
              }
          })
      }
  })
  .finally((res) => {setLastMaxPropositionCheck((l) => { return new Date()});});
}


const redirectToStore = (platform) => {
  fetch(API_SERVER + '/api/storesLink/' 
  , { 
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  })
  .then((response) => {
    if(response.status == 200){
      response.json()
      .then((resp) => {   
                    
          if ((platform == "android") && resp && resp.playStoreLink){
            Linking.openURL(resp.playStoreLink);
          }
          else if ((platform == "ios") && resp && resp.appStoreLink){
            Linking.openURL(resp.appStoreLink);
          }
          else{
            Alert.alert('Infos', "Veuillez aller mettre à jour votre app sur store!", [{text: 'Ok', onPress: () => {}}]);
          }
      }).catch((error) => {
          //console.log(error);
          Alert.alert('Echec', "Oups, requête non traitée!", [{text: 'Ok', onPress: () => {}}]);
      })
    }else{
      Alert.alert('Echec', "Oups, requête non traitée!", [{text: 'Ok', onPress: () => {}}]);
    }
  })
  .catch((error) => {
    Alert.alert('Echec', "Oups, requête non traitée!", [{text: 'Ok', onPress: () => {}}]);          
  })
  .finally(()  => {
    setIsLoading2(false);
    setToLoad("");
  });
}


const requestDeepLinkDefiExoData = ({ livre = 0, epreuve = 0, partie = 0, chemin = "", userToken = ""}) => {

    fetch (API_SERVER + '/api/deep-link/defi-exo/' + '?livre=' + livre + '&epreuve=' + epreuve
        + '&partie=' + partie + '&chemin=' + chemin, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Token ' + userToken
            }
        }
    )
    .then ((response) => {
        if (response.status == 200) {
            response.json()
            .then((resp) => {
                if (resp) {
                    setDeepLinkData(resp);
                    setIsDeepLinkActive(true);
                } else {
                    setDeepLinkData(null);
                    setIsDeepLinkActive(false);
                }
            })
            .catch ((error) => {
                setDeepLinkData(null);
                setIsDeepLinkActive(false);
                console.log("Error parsing json fetched data");
                console.log(error);
            });
        }else {
            setDeepLinkData(null);
            setIsDeepLinkActive(false);
            console.log("Error Fetching Deep Link defi exo data");
        }
    })
    .catch((error) => {
        setDeepLinkData(null);
        setIsDeepLinkActive(false);
        console.log("Error Fetching Deep Link defi exo data");
        console.log(error);
    });
}



Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});


// Can use this function below or use Expo's Push Notification Tool from: https://expo.dev/notifications
async function sendPushNotification(expoPushToken) {
  const message = {
    to: expoPushToken,
    sound: 'default',
    title: 'Original Title',
    body: 'And here is the body!',
    data: { someData: 'goes here' },
  };

  await fetch('https://exp.host/--/api/v2/push/send', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Accept-encoding': 'gzip, deflate',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(message),
  });
}

async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      console.log('Failed to get push token for push notification!');
      return;
    }
    token = await Notifications.getExpoPushTokenAsync({
      projectId: Constants.expoConfig.extra.eas.projectId,
    });
    //console.log(token);
  } else {
    console.log('Must use physical device for Push Notifications');
  }

  return token.data;
}

const requestExpoNotificationTokenChange = (expoToken, userToken) => {
  fetch(API_SERVER + '/api/profil/change/', {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Token ' + userToken
    },
    body: JSON.stringify({
      expoToken: expoToken,
    })
  })
  .then((response) => {
    if (response.status == 200){
      //console.log('Push Notification Token Sent to the serveur');
      response.json()
      .then((resp) => {
        if (resp) {
          console.log(resp);
          setUserData((u) => {
            return {...u, user: resp.user};
          });
          saveUser(resp.user);
        }
      })
      .catch((err) => {
        console.log('Error Pushing Notification Token to the serveur:');
        console.log(err);
      });
    }
  })
  .catch((err) => {
    console.log(err);
  })
}


const regenerateAndSaveNewExpoToken = (userToken) => {
  registerForPushNotificationsAsync()
  .then(token => {
    saveExpoNotificationToken(token);
    console.log("Check "+userToken);
    requestExpoNotificationTokenChange(token, userToken);
  });
}



const handleNotificationResponse = (response) => {
  console.log("Notification response:", response);
  if (response && response.notification && response.notification.request 
    && response.notification.request.content
    && response.notification.request.content.body && (notificationPrinted == false)
  ) {
    
    setInfos(true);
    setInfosComponent(<InfosComponent content={(
      <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", marginBottom: 20, marginTop: 5}}>
        {response.notification.request.content.data && response.notification.request.content.data.uri &&
        <Image source={{uri: response.notification.request.content.data.uri}} 
        style={{height: 100, width: 100, borderRadius: 50}} resizeMode="cover"/>
        }
        {response.notification.request.content.data && response.notification.request.content.data.uri && response.notification.request.content.data.fullname &&
        <Text style={{fontSize: 17, fontFamily: "OpenSansRegularItalic"}}>
          {response.notification.request.content.data.fullname}
        </Text>
        }
        {response.notification.request.content.data && response.notification.request.content.data.uri && response.notification.request.content.data.classe &&
        <Text style={{fontSize: 17,  fontFamily: "OpenSansRegularItalic", marginBottom: 10}}>
          {response.notification.request.content.data.classe}
        </Text>
        }
        <Text style={{fontSize: 18, fontFamily: "OpenSansRegular"}}>
          {response.notification.request.content.body}
        </Text>
      </View>
      )}
      closingAction={() => {
        setInfos(false);
        setInfosComponent(null);
        setNotificationPrinted(true);
      }}
    />);

  }
};



  useEffect(() => {

    setLastStrategyCheck((l) => {return new Date();})

    getUserData()
    .then((response) => { 
      setIsWhereToGoDetermined(true);
      if(userData && userData.user && userData.token){
        console.log("UserData Available!");
        return {user: userData.user, token: userData.token};
      }else if(response && response.user && response.token){
        console.log("User Data Successfully retrieved from SecureStore!");
        console.log(response.user);
        console.log(response.token);
        setUserData((u) => {return {...u, user: response.user, token: response.token};});
        return {user: response.user, token: response.token};
      }else{
        console.log("Echec de récupèration des données de l'utilisateur dans SecureStore!");
        return null;
      }
    })
    .then((resp) => {
      if(resp){
          getPaydunyaToken()
          .then((token)=>{
            //console.log('paydunya Token: ' + token);
            //console.log("first check strategy");
            if(token){
              checkPaymentAndPassStrategyAndUpdates(token, resp);
            }else{
              checkPassStrategyAndUpdates(resp);
            }
          })
          .catch( (error) => {console.log(error)})
          .finally(() => {
            savePaydunyaToken("");
          });
      }
    })
    .catch((error) => console.log(error))
    .finally((res) => setLastStrategyCheck((l) => {return new Date();}));



    getPreferredBooks()
    .then((response) => {
        if(response && response.books){
            setPreferredBooks((p) => {return [...response.books];});
        }
    })
    .catch((error) => console.log(error));



    //console.log("first check max proposition");
    checkMaxProposition();

    setTimeout(() => 
      getLRUpdateVersion()
      .then((version) => {

        setPass((p) => {
          if(p && p.APP_VERSION_IN_STORE && p.APP_VERSION_IN_STORE.UPDATE_NEWS 
            && p.APP_VERSION_IN_STORE.UPDATE_NEWS.trim()){
              //console.log('Okay');
              if(
                  (((Platform.OS == "android") && APP_VERSION_IN_STORE && APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE) 
                    || ((Platform.OS == "ios") && APP_VERSION_IN_STORE && APP_VERSION_IN_STORE.APPLE_STORE
                  )) 
                  && 
                  ((!version) || ((version.trim() != APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE) && (version.trim() != APP_VERSION_IN_STORE.APPLE_STORE)))
                ){
                  //console.log('Okayyyooooooouuuuuuuuuuuuuuu');
                  setInfos(true);
                  setInfosComponent(<InfosComponent content={(
                    <View style={{flexDirection: "column", marginBottom: 20}}>
                      <Text style={{fontSize:18, fontFamily: "OpenSansBold"}}>
                        <Ionicons name='flame' color={blue} size={30} />
                        {" Nouveautés dans Ecolux:"}
                      </Text>
                      <Text style={{fontSize: 18, fontFamily: "OpenSansRegular"}}>
                        {p.APP_VERSION_IN_STORE.UPDATE_NEWS}
                      </Text>
                    </View>
                    )}
                    closingAction={() => {
                      saveLRUpdateVersion((Platform.OS == "android"? APP_VERSION_IN_STORE.GOOGLE_PLAY_STORE: APP_VERSION_IN_STORE.APPLE_STORE));
                      setInfos(false);
                      setInfosComponent(null);
                    }}
                  />);
                }

          }else{
              console.log("No news!");
          }
          return {...p};
        });
      })
    , 10000);


    setTimeout(() => { 
      getUserData()
      .then((response) => { 
        if(response && response.user && response.token){
          if(response.user.expoNotifToken){
            //console.log("There is expo notif!");
            getExpoNotificationToken()
            .then((resp) => {
              //console.log(resp);
              if(resp && resp.expoNotifToken && (resp.expoNotifToken == response.user.expoNotifToken)){
                console.log("Ready for notifications!");
              }else{
                regenerateAndSaveNewExpoToken(response.token); 
              }
            })
          }else{
            //console.log("There isn't expo notif!");
            regenerateAndSaveNewExpoToken(response.token);
          }
        }else{
          console.log("No user data!");
        }
      });
    }, 20000);

    const beingOpened = AppState.addEventListener('change', (nextAppState) => {
      console.log("eeeeeeeeeeeeeeeeeeggggggggggggggggggggg");
      console.log(celebrities && celebrities.pass);
      if (/active|foreground/.test(nextAppState)) {
        if ((browserLaunched.current == true) && (paydunyaToken.current) && (userId.current) && (userStatus.current)) {
          console.log('Coming from browser!')
          checkPayment(paydunyaToken.current, userId.current, userStatus.current, 1, 30);
          browserLaunched.current = false;
        }else{
          
          setStats((s) => {
              if(!s.startingVoteDate){
                  getVoteStats()
                  .then((response) => {
                    //console.log(response);
                      if (response && response.nbVotes && response.startingVoteDate){
                          console.log('Good vote stats');
                          setStats((s) => {
                            return {...s, nbVotes: response.nbVotes, startingVoteDate: response.startingVoteDate};
                          }); 
                          
                      }else{
                          setStats((s) => {
                            return {...s, nbVotes: 0, startingVoteDate: new Date().toDateString()};
                          });
                      }
                  })
                  .catch((error) => {
                    //console.log(error); 
                    setStats((s) => {
                      return {...s, nbVotes: 0, startingVoteDate: new Date().toDateString()};
                    });
                  });
              }


              if(!s.startingPostDate){
                  getPostStats()
                  .then((response) => {
                    //console.log(response);
                      if (response && response.nbPosts && response.startingPostDate){
                          console.log('Good post stats');
                          setStats((s) => {
                            return {...s, nbPosts: response.nbPosts, startingPostDate: response.startingPostDate};
                          }); 
                          
                      }else{
                          setStats((s) => {
                            return {...s, nbPosts: 0, startingPostDate: new Date().toDateString()};
                          });
                      }
                  })
                  .catch((error) => {
                    //console.log(error); 
                    setStats((s) => {
                      return {...s, nbPosts: 0, startingPostDate: new Date().toDateString()};
                    });
                  });
              }

              if(!s.startingVueDate){
                  getVueStats()
                  .then((response) => {
                    //console.log(response);
                      if (response && response.nbVues && response.startingVueDate){
                          console.log('Good vue stats');
                          setStats((s) => {
                            return {...s, nbVues: response.nbVues, startingVueDate: response.startingVueDate};
                          }); 
                          
                      }else{
                          setStats((s) => {
                            return {...s, nbVues: 0, startingVueDate: new Date().toDateString()};
                          });
                      }
                  })
                  .catch((error) => {
                    //console.log(error); 
                    setStats((s) => {
                      return {...s, nbVues: 0, startingVueDate: new Date().toDateString()};
                    });
                  });
              }

            return {...s};
          });


          
          setLastStrategyCheck((l) => {
            if((!l) || (diffHoursFromNow(l) >= delayForChecking)) {
              //console.log("recheck strategy");
              getUserData()
              .then((response) => { 
                if(response && response.user && response.token){
                  //console.log("User Data Successfully retrieved from SecureStore!");
                  //console.log(response.user);
                  //console.log(response.token);
                  setUserData((u) => {return {...u, user: response.user, token: response.token};});
                  return {user: response.user, token: response.token}
                }else{
                  //console.log("Echec de récupèration des données de l'utilisateur dans SecureStore!");
                  return null;
                }
              })
              .then((resp) => {
                if(resp){
                    checkPassStrategyAndUpdates(resp);
                }
              })
              .catch((error) => console.log(error))
              .finally((res) => setLastStrategyCheck((l) => {return new Date();}));
            }
            /*console.log("This is outer :" + l);*/
            return l;
          });



          setLastMaxPropositionCheck((l) => {
            if((!l) || (diffHoursFromNow(l) >= delayForChecking)) {
              //console.log("recheck max proposition");
              checkMaxProposition();
            }
            /*console.log("This is :" + l);*/
            return l;
          });


          /*setStats((s) => {
            console.log(s);
            return {...s};
          });*/

          setTimeout(() => { 
            getUserData()
            .then((response) => { 
              if(response && response.user && response.token){
                if(response.user.expoNotifToken){
                  //console.log("There is expo notif!");
                  getExpoNotificationToken()
                  .then((resp) => {
                    //console.log(resp);
                    if(resp && resp.expoNotifToken && (resp.expoNotifToken == response.user.expoNotifToken)){
                      console.log("Ready for notifications!");
                    }else{
                      regenerateAndSaveNewExpoToken(response.token); 
                    }
                  })
                }else{
                  //console.log("There isn't expo notif!");
                  regenerateAndSaveNewExpoToken(response.token);
                }
              }else{
                console.log("No user data!");
              }
            });
          }, 10000);
        
        }

        
      }
    });

    const beingClosed = AppState.addEventListener('change', (nextAppState) => {
      if (/inactive|background/.test(nextAppState)) {
        setPropositionCounter((p) => {
          savePropositionRate(p) ;
          return p;
        });

        setStats((s) => {
          if(s.startingPostDate && s.startingVoteDate && s.startingVueDate){
            saveStats(s);
          }
          return {...s};
        });
        
      }
    });


    // Vérifier si l'application a été ouverte par une notification
    const checkInitialNotification = async () => {
      const initialNotification = await Notifications.getLastNotificationResponseAsync();
      
      if (initialNotification) {
        // L'application a été lancée par une clic sur une notification
        console.log("App lancée par notification:", initialNotification);
        handleNotificationResponse(initialNotification);
      }
    };

    checkInitialNotification();


    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      setNotification(notification);
    });

    responseListener.current = Notifications.addNotificationResponseReceivedListener(handleNotificationResponse);


    
    return () => {
      beingOpened.remove();
      beingClosed.remove();

      notificationListener?.current?.remove();
      responseListener?.current?.remove();
    }

     
    }, [AppState, userData]);



    useEffect(() => {
      // Get the initial URL if app was opened via deep link
      const getInitialURL = async () => {
        const initialUrl = await Linking.getInitialURL();
        if (initialUrl) {
          console.log('App opened with:', initialUrl);
          // Handle the URL
          handleDeepLink(initialUrl);
        }
      };

      getInitialURL();

      // Listen for incoming links while app is open
      const subscription = Linking.addEventListener('url', ({ url }) => {
        console.log('Received URL:', url);
        handleDeepLink(url);
      });

      return () => subscription.remove();
  }, []);

  const handleDeepLink = (url) => {
    // Parse and handle your deep link
    const { hostname, path, queryParams } = Linking.parse(url);
    console.log('Parsed:', { hostname, path, queryParams });
    // Navigate or perform actions based on the link

    if (path == "defi-exo") {
      if (queryParams && (queryParams.livre || queryParams.epreuve) && queryParams.partie && queryParams.chemin) {
          getUserData()
          .then((response) => {
              if (response && response.user && response.token) {
                  requestDeepLinkDefiExoData({livre: queryParams.livre, epreuve: queryParams.epreuve
                    , partie: queryParams.partie, chemin: queryParams.chemin, userToken: response.token});
              }
          });
      }
    }
    
  };


    console.log("aaaaaaaarrrrrrrrrrrrrr");
    console.log(celebrities && celebrities.pass);



    console.log("[[[[[[[[[[[[[[[[[[[[[[");
    console.log(globalData && globalData.globalDataObject 
          && globalData.globalDataObject.app_background_image);



  return (
    <AuthContext.Provider value={{userData, setUserData, updateUserData, screen, setScreen, solutions, setSolutions, celebrities, setCelebrities, ecoluxCompany, setEcoluxCompany, globalData, setGlobalData, votes, setVotes, pass, setPass, preferredBooks, setPreferredBooks, propositionCounter, setPropositionCounter, stats, setStats, message, setMessage, appVersion, setAppVersion, challenges, setChallenges, updateChallenges, deepLinkData, setDeepLinkData, updateDeepLinkData, isDeepLinkActive, setIsDeepLinkActive, updateIsDeepLinkActive}}>
          <NavigationContainer theme={MyTheme}>
            {(userData && userData.user && userData.token && userData.user.statut)?
            ((isDeepLinkActive && deepLinkData)? 
              (
                <Stack.Navigator screenOptions={{headerShown: false}}>
                  <Stack.Screen name="solutions" component={ListeSolutions} initialParams={{livre: deepLinkData.livre, epreuve: deepLinkData.epreuve, partie: deepLinkData.partie, chemin: deepLinkData.chemin}}/>
                  <Stack.Screen name="correction" component={Corrections} />
                </Stack.Navigator>
              ):
              (           
                //S'il s'agit d'un élève
                ((userData.user.statut.rang == rankStudent) || (userData.user.statut.rang == rankGradedStudent))?
                (
                <Tab.Navigator
                  initialRouteName="livre"
                  screenOptions={({ route }) => {
                      let obj = {
                        headerShown: false,
                        tabBarHideOnKeyboard: true,
                        tabBarStyle: {
                          backgroundColor: blue,
                        },
                        tabBarActiveTintColor: "black",
                        tabBarShowLabel: false,
                        tabBarIcon: ({ focused, color, size }) => {
                          let iconName;
                          if (route.name == "livre") {
                            iconName = focused ? "book" : "book-outline";
                          } else if (route.name == "challenge") {
                            iconName = focused ? "document-text" : "document-text-outline";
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
                              style={{width: 40, height: 40, marginTop: 10}}
                            />
                          );
                        },
                      };
                      if (screen != scrCamera) {
                        return {...obj};
                      }else{
                        return {tabBarStyle: {display: 'none'}, headerShown: false}
                      }
                  }
                }>
                  <Tab.Screen name="user" component={UserStack} />
                  <Tab.Screen name="livre" component={LivreStack} />
                  <Tab.Screen name="challenge" component={ChallengeStack} />
                  <Tab.Screen name="support" component={SupportStack} />
                </Tab.Navigator>
                ) : 
                //S'il s'agit d'un professeur
                ((userData.user.statut.rang == rankProf)?
                (<Tab.Navigator
                  screenOptions={({ route }) => 
                  (screen != scrCamera) ?
                  ({
                    headerShown: false,
                    tabBarStyle: {
                      backgroundColor: blue,
                    },
                    tabBarActiveTintColor: "black",
                    tabBarShowLabel: false,
                    tabBarIcon: ({ focused, color, size }) => {
                      let iconName;
                      /*if (route.name == "course") {
                        iconName = focused ? "briefcase" : "briefcase-outline";
                      } else if (route.name == "visibility") {
                        iconName = focused ? "eye" : "eye-outline";
                      } 
                      */
                      if (route.name == "students_universe") {
                        iconName = focused ? "globe" : "globe-outline";
                      } else if (route.name == "user") {
                        iconName = focused ? "person" : "person-outline";
                      } else if (route.name == "candidature") {
                        iconName = focused ? "hand-left" : "hand-left-outline";
                      } else if (route.name == "visibility") {
                        iconName = focused ? "stats-chart" : "stats-chart-outline";
                      } else if (route.name == "support") {
                        iconName = focused ? "heart" : "heart-outline";
                      }
                      return (
                        <Ionicons
                          name={iconName}
                          color={color}
                          size={focused ? 35 : size}
                          style={{width: 40, height: 40, marginTop: 10}}
                        />
                      );
                    },
                  })
                  :
                    (
                      {
                        headerShown: false,
                      }
                    )
                }>
                  <Tab.Screen name="user" component={UserStack} />
                  <Tab.Screen name="candidature" component={CandidatureStack} />
                  <Tab.Screen name="students_universe" component={StudentsUniverseStack} />
                  {/*<Tab.Screen name="course" component={CourseStack} />*/}
                  <Tab.Screen name="visibility" component={VisibilityStack} />
                  <Tab.Screen name="support" component={SupportStack} />
                </Tab.Navigator>
                )
                :(
                  //S'il ne s'agit ni d'un professeur ni d'un élève
                  <Stack.Navigator>
                    <Stack.Screen name="Not-known" component={NotKnownUser} />
                    <Stack.Screen name="logout" component={Logout} />
                  </Stack.Navigator>
                ))
              )
            ):
            (isWhereToGoDetermined ? <AuthStack/> : 
              <View style={{flex: 1, backgroundColor: blue, justifyContent: "center", alignItems: "center"}}>
                <Text style={{fontSize: 32, fontFamily: "OpenSansBold", color: 'white', padding: 5}}>Ecolux</Text>
                <Text style={{fontSize: 25, fontFamily: "OpenSansBold", color: 'white', padding: 5}}>Welcome!</Text>
              </View>
            )
          }
        
          {isPassModalVisible && userData && userData.token && pass && pass.amount_fcfa &&
              
              <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <Modal 
                  visible={isPassModalVisible} 
                  onRequestClose = {() => console.log("Help please!")}
                  animationType="slide"
                  transparent={true}
                >
                <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                  <View style={styles.container}>
                    <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 5}}>
                      <Text style={{fontSize: 18, fontFamily: "OpenSansBold",}}>
                        <Ionicons name='flag' color='red' size={30} />
                        {" Votre Carte Supporter Ecolux"}
                      </Text>
                    </View>
              
                  
                    <Text style={{marginTop:10, fontSize:18, fontFamily: "OpenSansRegular"}}>
                      {userData.user && userData.user.first_name? 'Hello ' + userData.user.first_name + ', \n': ''}
                      Merci de renouveler votre Carte Supporter Ecolux. Ecolux, au service de l'éducation.
                    </Text>
                    <View style={{flexDirection: "row", justifyContent: "center"}}>
                      <TouchableOpacity
                          onPress={() => {
                            console.log('Good boy!');
                            setIsPassModalVisible(false);
                            setTimeout(() => {
                                setToLoad(<Loading callback={() =>  usePaydunya(pass.amount_fcfa, "Carte Supporter Ecolux"
                                  , "Renouvellement Carte Supporter Ecolux à " + pass.amount_fcfa + " FCFA pour " + userData.user.first_name + "!")} 
                                  infos={"En attente de votre Carte Supporter Ecolux!"}/>); 
                                setIsLoading2(true);
                            }, 100);

                          }}
                          style={{...styles.btn, backgroundColor: blue}}
                      >
                        <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                          Renouveler ma Carte Supporter
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                </Modal>
              </View>
            }
            
            
            {isPassProfModalVisible && userData && userData.token && pass && pass.amount_fcfa &&
              
              <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <Modal 
                  visible={isPassProfModalVisible} 
                  onRequestClose = {() => console.log("Help please!")}
                  animationType="slide"
                  transparent={true}
                >
                <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                  <View style={styles.container}>
                    <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 5}}>
                      <Text style={{fontSize: 18, fontFamily: "OpenSansBold"}}>
                        <Ionicons name='flag' color='red' size={30} />
                        {" Votre Pass Prof"}
                      </Text>
                    </View>
              
                  
                    <Text style={{marginTop:10, fontSize:18, fontFamily: "OpenSansRegular"}}>
                      {userData.user && userData.user.first_name? 'Hello ' + userData.user.first_name + ', \n': ''}
                      Votre Pass Prof a expiré, Merci de le renouveler. Ecolux, à votre service.
                    </Text>
                    <View style={{flexDirection: "row", justifyContent: "center"}}>
                      <TouchableOpacity
                          onPress={() => {
                            console.log('Good Prof!');
                            setIsPassModalVisible(false);
                            setTimeout(() => {
                                setToLoad(<Loading callback={() =>  usePaydunya(pass.amount_fcfa, "Pass Professeur indépendant"
                                  , "Renouvellement Pass Prof à " + pass.amount_fcfa + " FCFA pour " + userData.user.first_name + "!")} infos={"En attente de votre achat de passe !"}/>); 
                                setIsLoading2(true);
                            }, 100);

                          }}
                          style={{...styles.btn, backgroundColor: blue}}
                      >
                        <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                          Renouveler mon pass
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                </Modal>
              </View>
            }


            {isUpdateAppModalVisible && userData && userData.token &&
              
              <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <Modal 
                  visible={isUpdateAppModalVisible} 
                  onRequestClose = {() => setIsUpdateAppModalVisible(false)}
                  animationType="slide"
                  transparent={true}
                >
                <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                  <View style={styles.container}>
      
                    <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 5}}>
                      <View style={{flexDirection: "row", alignItems: "center"}}>
                        {(Platform.OS == 'android') && <Ionicons name='logo-google-playstore' color='green' size={30} />}
                        {(Platform.OS == 'ios') && <Ionicons name='logo-apple-appstore' color='green' size={30} />}
                        <Text style={{fontSize: 18, fontFamily: "OpenSansBold",}}>
                          {" Une nouvelle mise à jour"}
                        </Text>
                      </View>
                      
                      <TouchableOpacity onPress={() => setIsUpdateAppModalVisible(false)}
                          style={{
                                  justifyContent: "center",
                                  alignItems: "center",
                                  padding: 10}}>
                          <Ionicons name='close-outline' color='red' size={40} />
                      </TouchableOpacity>
                    </View>
                  
                    <Text style={{marginTop:10, fontSize:18, fontFamily: "OpenSansRegular"}}>
                      {userData.user && userData.user.first_name? 'Hello ' + userData.user.first_name + ', \n': ''}
                      Merci de télécharger la nouvelle version de Ecolux.
                    </Text>
                    <View style={{flexDirection: "row", justifyContent: "center"}}>
                      <TouchableOpacity
                          onPress={() => {
                            console.log('Good boy!');
                            setIsUpdateAppModalVisible(false);
                            setTimeout(() => {
                                setToLoad(<Loading callback={() => redirectToStore(Platform.OS)}/>); 
                                setIsLoading2(true);
                            }, 100);

                          }}
                          style={{...styles.btn, backgroundColor: blue}}
                      >
                        <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                          Télécharger
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                </Modal>
              </View>
            }

            {isLoading2 && toLoad}

            {infos && infosComponent}

          </NavigationContainer>
    </AuthContext.Provider>
  );
};



export default Navigation;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: 'white',
    width: '94%',
    borderRadius: 10,
    marginHorizontal: '3%',
    paddingHorizontal: '2%',
    borderWidth: 1,
  },
  btn:{
    height: 40,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
    paddingHorizontal: 5
  },
   btnText:{
    fontSize: 18,
    color: 'black'
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
