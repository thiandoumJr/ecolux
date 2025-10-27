import * as Linking from 'expo-linking';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { blue } from '../../../assets/constants';


const Link = ({url, label, styleBtn, customStyle={}}) => {
  const handlePress = async () => {
    try{
      Linking.openURL(url);
    }catch(err){
      console.log(`Don't know how to open this URL: ${url}`);
    }
    
  };

  return (
    <TouchableOpacity style={customStyle?.color ? {...styles.btn, backgroundColor: customStyle?.color} : (styleBtn ? styles.btn : {})} 
        onPress={handlePress}>
      <Text style={customStyle?.color2 ? {...styles.btnText, fontFamily:"OpenSansRegular", color: customStyle?.color2} : (styleBtn ? {...styles.btnText, fontFamily:"OpenSansRegular"} : {...styles.link, fontFamily:"OpenSansRegular"})}>{label}</Text>
    </TouchableOpacity>
  );

};


export default Link;

const styles = StyleSheet.create({
  link: {
    color: 'blue',
    textDecorationLine: 'underline',
    fontSize: 18
  },
  btn:{
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: 'black',
  },
   btnText:{
    fontSize: 18,
    color: blue
  }
});