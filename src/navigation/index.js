import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChapitreScreen from '../screens/recherches/home/ChapitreScreen';
import ExoScreen from '../screens/recherches/home/ExoScreen';
import SearchScreen from '../screens/recherches/home/SearchSreen';

const Stack = createNativeStackNavigator();

const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="rechercher" component={SearchScreen}/>
        <Stack.Screen name="chapitre" component={ChapitreScreen}/>
        <Stack.Screen name="exo" component={ExoScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
