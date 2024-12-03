import React from 'react';
import { Text, TouchableOpacity, Linking, StyleSheet } from 'react-native';


const Link = ({url, label}) => {
  const handlePress = async () => {
    //const url = 'https://www.example.com';
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      console.log(`Don't know how to open this URL: ${url}`);
    }
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <Text style={styles.link}>{label}</Text>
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
});