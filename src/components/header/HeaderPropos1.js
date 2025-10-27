import { AntDesign } from "@expo/vector-icons";
import {
  StyleSheet, Text, TouchableOpacity, View
} from "react-native";
import { blue } from "../../../assets/constants";

const HeaderPropos1 = ({ isLivre, navigation }) => {
  return (
    <View style={styles.bande}>
      <View>
        <TouchableOpacity
          style={styles.left}
          onPress={() => navigation.goBack()}
        >
          <AntDesign name="left" size={40} color="black" />
        </TouchableOpacity>
      </View>
      <View>
        <Text style={{ fontSize: 30, fontFamily: "OpenSansMedium" }}>Ecolux</Text>
      </View>
      <View style={{ flex: 1 }}>
        <TouchableOpacity
          style={styles.btnQuit}
          onPress={() => {
            if (isLivre) {
              navigation.navigate("rechercher");
            }else{
              navigation.navigate("challenge_welcome");
            }
          }}
        >
          <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
            Quitter
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bande: {
    flexDirection: "row",
    backgroundColor: blue,
    height: 80,
    alignItems: "center",
    position: 'relative'
  },
  right: {
    fontSize: 15,
  },
  left: {
    alignSelf: "center",
    justifyContent: "center",
  },
  btnQuit:{
    height: 35,
    width: 100,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    backgroundColor: 'black',
    marginRight: 20
  },
   btnText:{
    fontSize: 18,
    color: blue
  }
});

export default HeaderPropos1;
