import { AntDesign } from "@expo/vector-icons";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { blue } from "../../../assets/constants";

const Header = ({ item, navigation }) => {
  return (
    <SafeAreaView style={styles.bande}>
      <TouchableOpacity
        style={styles.left}
        onPress={() => navigation.goBack()}
      >
        <AntDesign name="left" size={30} color="black" />
      </TouchableOpacity>
      <View>
        {item.couverture == null ? (
          <Image
            style={styles.image}
            source={require("../../../assets/favicon.png")}
            resizeMode="contain"
          />
        ) : (
          <Image
            style={styles.image}
            source={{ uri: item.couverture }}
            resizeMode="cover"
          />
        )}
      </View>
      <View style={styles.content}>
        <Text numberOfLines={1} style={{...styles.titleLivre, fontFamily: "OpenSansRegular"}}>
          {item.nom != null ? item.nom : "inconnu"}
        </Text>
        <Text numberOfLines={1} style={[{...styles.normalText, fontFamily: "OpenSansRegular"}]}>
          {item.matieres != null ? item.matieres : "inconnu"}
        </Text>
      </View>
      <View>
        <Text
          numberOfLines={1}
          style={[{...styles.right, fontFamily: "OpenSansRegular"}, { marginTop: 20, marginRight: 30 }]}
        >
          {item.maison_edition != null ? item.maison_edition.nom : "inconnu"}
        </Text>
        <Text
          numberOfLines={1}
          style={[{...styles.right, fontFamily: "OpenSansRegular"}, { marginBottom: 10, marginRight: 30 }]}
        >
          2000
        </Text>
        <Text numberOfLines={1} style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
          {item.classes != null ? item.classes : "inconnu"}
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  bande: {
    flexDirection: "row",
    backgroundColor: blue,
    height: 110,
    marginBottom: 5,
    borderBottomColor: "black",
    borderBottomWidth: 2,
  },
  right: {
    fontSize: 15,
  },
  titleLivre: {
    fontSize: 30,
    marginBottom: 10,
    marginTop: 20,
  },
  image: {
    width: 70,
    height: 80,
    borderRadius: 10,
    margin: 10,
    marginTop: 20,
  },
  normalText: {
    fontSize: 20,
  },
  left: {
    alignSelf: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
  },
});

export default Header;
