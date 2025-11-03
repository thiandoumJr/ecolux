import { AntDesign, Ionicons } from "@expo/vector-icons";
import * as Speech from 'expo-speech';
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet, Text, TouchableOpacity,
  View
} from "react-native";
import { green, lightBlue } from "../../../../../assets/constants";
import CameraOneShot from "../../../../components/camera/oneShot/CameraOneShot";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";
import Step from "../../../../components/other/Step";

const ProposLivre3 = ({ route, navigation }) => {
  const { form1 } = route.params;

  const [photoShot, setPhotoShot] = useState(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  useEffect(() => {
    
      try {
          Speech.speak("Maintenant, il faut prendre une photo claire de la page de couverture du livre."
            , {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
      } catch (error) {
          console.log(error);
      } 
      
  
  }, []);


  return (
    <View>
        <HeaderPropos1 isLivre={true} navigation={navigation} />
        <ScrollView>
        <View>
          <Text style={{...styles.header, fontFamily: "OpenSansBold"}}>
            Nouvelle proposition de livre:
          </Text>
        </View>
        <Step title={"Etape 2"} backward={()=>navigation.goBack()} forward={() => photoShot && navigation.navigate("prop_livre4", {navigation: navigation, form1: form1, couverture: photoShot})}/> 
        <View style={styles.container}>
        <View>
          <Text style={{...styles.header2, fontFamily: "OpenSansBold"}}>
            Page de couverture
          </Text>
          <Text style={{...styles.texte, fontFamily: "OpenSansRegular"}}>
            Continuons en prenant une photo claire de la page de couverture. 
          </Text>
          <TouchableOpacity style={styles.btn} onPress={() => setIsCameraActive(true)}>
            <View style={{flexDirection: 'row'}}>
              <Ionicons name="camera-outline" color="black" size={25}/>
              <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                {" Photographier"}
              </Text>
            </View>
          </TouchableOpacity>
        </View> 
        </View>
        </ScrollView>

        {isCameraActive ? (
          <View style={{position: "absolute", flex:1, width: "100%", height: "100%", elevation: 500, zIndex: 500, backgroundColor: "rgba(0,0,0,0.3)"}}>
            <CameraOneShot photoShot={photoShot} setPhotoShot={setPhotoShot} setIsCameraActive={setIsCameraActive}/>
            
            <TouchableOpacity
              style={{
                position: "absolute",
                right: 5,
                top: 5,
                elevation: 500,
                zIndex: 500,
              }}
              onPress={() => setIsCameraActive(false)}
            >
              <AntDesign name="close" size={40} color="red" />
            </TouchableOpacity> 

          </View>
        ) : (photoShot && navigation.navigate("prop_livre4", {navigation: navigation, form1: form1, couverture: photoShot}))}


    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: lightBlue,
    width: '94%',
    borderRadius: 10,
    marginHorizontal: '3%',
    marginTop: 30,
    marginBottom: 100,
    paddingHorizontal: '2%',
    paddingTop: 10,
    alignItems: 'center',
    borderWidth: 1
  },
  header: {
    //fontWeight: 'bold',
    fontSize: 20,
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginVertical: 10,
  },
  header2: {
    //fontWeight: 'bold',
    fontSize: 21,
  },
  texte: {
    fontSize: 18
  },
  btn:{
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: green,
    marginTop: 40,
    marginBottom: 20,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
   btnText:{
    fontSize: 18,
    color: 'black'
  },
});
export default ProposLivre3;
