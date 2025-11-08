import {
  StyleSheet, Text, View
} from "react-native";
import { blue } from "../../../assets/constants";

const HeaderProfile = ({ item, navigation }) => {
  return (
    <View style={styles.bande}>
        <Text style={{ fontSize: 36, marginLeft: 30, fontFamily: "OpenSansRegular"
          , paddingHorizontal: 10, paddingVertical: 5 }}>Mon Profil</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bande: {
    flexDirection: "row",
    backgroundColor: blue,
    height: 80,
    marginBottom: 5,
    alignItems: "center",
    elevation: 17,
  },
});

export default HeaderProfile;
