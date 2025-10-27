import { Ionicons } from '@expo/vector-icons';
import { Linking, StyleSheet, Text, TouchableOpacity } from 'react-native';

const WhatsAppButton = ({ phoneNumber, message = '' }) => {
  // Format phone number to remove any non-numeric characters
  const formattedNumber = phoneNumber.replace(/[^\d]/g, '');
  
  const handlePress = async () => {
    
    // Create the WhatsApp URL with your business phone number
    // The URL includes the phone number and an optional pre-filled message
    const url = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`;
    
    // Check if WhatsApp is installed on the device
    const canOpen = await Linking.canOpenURL(url);
    
    if (canOpen) {
      await Linking.openURL(url);
    } else {
      // WhatsApp is not installed, open in browser instead
      const browserUrl = `https://api.whatsapp.com/send?phone=${formattedNumber}&text=${encodeURIComponent(message)}`;
      await Linking.openURL(browserUrl);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={styles.btn}
    >
        <Ionicons name="chatbubble-ellipses-outline" color={'white'} size={25} />
        <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
            WhatsApp
        </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
    btn:{
          paddingHorizontal: 10,
          paddingVertical: 5,
          borderRadius: 10,
          borderColor: 'black',
          borderWidth: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#25D366', // WhatsApp green
          marginTop: 40,
          marginBottom: 20
    },
    btnText:{
          fontSize: 16,
          color: 'white',
    },
    button: {
        backgroundColor: '#25D366', // WhatsApp green
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
        marginVertical: 10,
    },
    text: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    }
});

export default WhatsAppButton;