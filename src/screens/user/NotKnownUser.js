import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { blue } from "../../../assets/constants";

const NotKnownUser = ({navigation}) => {
    return (
              <SafeAreaView>
                <Text> Ce statut d'utilisateur n'est pas encore prise en compte! </Text> 
                <Button
                onPress={()=>{navigation.navigate('logout')}}
                title="Se déconnecter"
                color={blue}/>
              </SafeAreaView>
    );
}

export default NotKnownUser;