import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChapitreScreen from '../screens/recherches/home/ChapitreScreen';
import ProposCorrection from '../screens/recherches/home/ProposCorrection';
import Corrections from '../screens/recherches/home/Corrections';
import SearchScreen from '../screens/recherches/home/SearchSreen';
import Images from '../screens/recherches/home/Images';

const Stack = createNativeStackNavigator();

const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="rechercher" component={SearchScreen}/>
        <Stack.Screen name="chapitre" component={ChapitreScreen}/>
        <Stack.Screen name="propos" component={ProposCorrection}/>
        <Stack.Screen name="correction" component={Corrections}/>
        <Stack.Screen name="img" component={Images}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
