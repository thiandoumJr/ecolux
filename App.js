
import * as Updates from 'expo-updates';
import { useEffect, useState } from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { API_SERVER, blue } from './assets/constants';
import Navigation from './src/navigation';
import { getUserData, initDatabase } from './src/navigation/UserData';

import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import 'react-native-reanimated';


function onFetchUpdateAsync() {

    console.log("Testing if it is a new user to avoid Fetch Update!");
    getUserData()
    .then((response) => { 
        if(response && response.user && response.token){
          console.log("Checking for Fetch Update!");
          (async () => {
            try {
              const update = await Updates.checkForUpdateAsync();

              if (update.isAvailable) {
                await Updates.fetchUpdateAsync();
                await Updates.reloadAsync();
              }
            } catch (error) {
              // You can also add an alert() to see the error message in case of an error when fetching updates.
              console.log(`Error fetching latest Ecolux update: ${error}`);
            }
          })();
        }else{
          console.log("Aborting check for Fetch Update, cause it's a new user!");
        }
    })
    .catch((error) => console.log(error));

}




export default function App() {

  const [loaded] = useFonts({
    'OpenSansLight': require('./assets/fonts/Open_Sans/static/OpenSans-Light.ttf'),
    'OpenSansRegular': require('./assets/fonts/Open_Sans/static/OpenSans-Regular.ttf'),
    'OpenSansMedium': require('./assets/fonts/Open_Sans/static/OpenSans-Medium.ttf'),
    'OpenSansBold': require('./assets/fonts/Open_Sans/static/OpenSans-Bold.ttf'),
    'OpenSansLightItalic': require('./assets/fonts/Open_Sans/static/OpenSans-LightItalic.ttf'),
    'OpenSansRegularItalic': require('./assets/fonts/Open_Sans/static/OpenSans-Italic.ttf'),
    'OpenSansMediumItalic': require('./assets/fonts/Open_Sans/static/OpenSans-MediumItalic.ttf'),
    'OpenSansBoldItalic': require('./assets/fonts/Open_Sans/static/OpenSans-BoldItalic.ttf'),
  });

  const [globalData, setGlobalData] = useState(null);
  const [globalDataLoaded, setGlobalDataLoaded] = useState(false);



  const requestGlobalData = () => {
    console.log("zrzerzer98888888888888888777777777777777777777777777777");
    fetch(API_SERVER + '/api/global-data/', {
      method: "GET",
      headers: {
        'Content-Type': 'application/json',
      }
    })
    .then((response) => {
      if (response.status == 200){
        response.json()
        .then((resp) => {
          if (resp) {
            console.log("okkkkkkkkkkaaaaaaaaaaaaaaayyyyyyy");
            console.log(resp);
            setGlobalData(resp);
          }
        })
        .catch((err) => {
          console.log(err);
        });
      }else{
        console.log("kkkkkkkkkkkooooooooooooooooooooooooooooooo");
      }
    })
    .catch((err) => {
      console.log(err);
    })
    .finally(() => {
      setGlobalDataLoaded(true); 
    });
  }
  
  
  useEffect(() => {
      initDatabase()
      .finally(() => {
        requestGlobalData();
      });
  }, []);

  
  useEffect(() => {
    if (loaded && globalDataLoaded) {
      SplashScreen.hideAsync();
      onFetchUpdateAsync();
    }
  }, [loaded, globalDataLoaded]);
  

  if (!(loaded && globalDataLoaded)) {
    SplashScreen.preventAutoHideAsync();
    return (
      <SafeAreaView style={styles.container}>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={blue}/>
        <Navigation globalData={globalData} setGlobalData={setGlobalData}/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
