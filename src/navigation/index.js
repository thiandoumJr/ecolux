import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChapitreScreen from '../screens/recherches/home/ChapitreScreen';
import ProposCorrection from '../screens/recherches/home/ProposCorrection';
import Corrections from '../screens/recherches/home/Corrections';
import SearchScreen from '../screens/recherches/home/SearchSreen';
import Images from '../screens/recherches/home/Images';
import Notation1 from '../screens/recherches/home/Notation1';
import Notation2 from '../screens/recherches/home/Notation2';
import RetourCorrect from '../screens/recherches/home/RetourCorrect';
import Notation3 from '../screens/recherches/home/Notation3';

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
        <Stack.Screen name="note1" component={Notation1}/>
        <Stack.Screen name="note2" component={Notation2}/>
        <Stack.Screen name="note3" component={Notation3}/>

        <Stack.Screen name="retour" component={RetourCorrect}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
