import Checkbox from "expo-checkbox";
import React, {useContext,  useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  Image,
} from "react-native";
import StarRating from "../../components/star/StarRating";
import { API_SERVER, idProf, idStudent } from "../../../assets/constants";
import { AuthContext } from "../../navigation/index";

const ProfileScreen = ({ navigation }) => {
  const {userData, setUserData} = useContext(AuthContext);
  return (<Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 5 }}>Mon profil</Text>)

};
 /* const [username, setUsername] = useState("sjjsshjssjsjjjhhhgg");

  const Label = ({ text }) => {
    return (
      <View>
        <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 5 }}>
          {text}
        </Text>
      </View>
    );
  };
  const Input = ({ username, setUsername }) => {
    return (
      <View>
        <TextInput
          style={{
            height: 40,
            width: 290,
            borderWidth: 1,
            marginTop: 5,
            paddingHorizontal: 10,
          }}
          defaultValue={username}
          onChangeText={setUsername}
          secureTextEntry={true}
        />
      </View>
    );
  };
  const CheckBoxe = ({ text, isSelected, setSelection }) => {
    return (
      <View
        style={{
          flexDirection: "row",
        }}
      >
        <Checkbox
          value={isSelected}
          onValueChange={(newValue) => setSelection(newValue)}
          style={{
            alignSelf: "center",
          }}
        />
        <Text
          style={{
            marginHorizontal: 8,
            marginTop: 8,
          }}
        >
          {text}
        </Text>
      </View>
    );
  };


  return (
    <ScrollView>
      <View>
        <View style={styles.imagediv}>
          <Image
            style={styles.image}
            source={require("../../../assets/adaptive-icon.png")}
            resizeMode="cover"
          />
        </View>
        <View
          style={{
            borderRadius: 10,
            borderColor: "#000000",
            borderWidth: 1,
            paddingHorizontal: 20,
            backgroundColor: "#E8E8E8",
            marginHorizontal: 20,
            marginVertical: 10,
            paddingBottom: 10,
          }}
        >
          <View>
            <Label text="Infos Principales" />
            <Text style={{ fontSize: 18 }}>Nom</Text>
            <Label text="Malick NIANG" />
            <Text style={{ fontSize: 18 }}>Téléphone</Text>
            <Label text="+221781707358" />
            <Text style={{ fontSize: 18 }}>Statut</Text>
            <Label text="Eleve" />
            <Text style={{ fontSize: 18 }}>Classe</Text>
            <Label text="Terminal S1" />
          </View>
        </View>
        <View
          style={{
            borderRadius: 10,
            borderColor: "#000000",
            borderWidth: 1,
            paddingHorizontal: 20,
            backgroundColor: "#E8E8E8",
            marginHorizontal: 20,
            marginVertical: 10,
            paddingBottom: 10,
          }}
        >
          <View>
            <Label text="Statistiques globales" />
            <View style={{ flexDirection: "row" }}>
              <Text
                style={{
                  fontSize: 35,
                  fontWeight: "bold",
                  marginHorizontal: 20,
                }}
              >
                35
              </Text>
              <Text style={{ fontSize: 18, marginTop: 10 }}>
                Propositions de solutions
              </Text>
            </View>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 15, marginRight: 20 }}>Note</Text>
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>15/20</Text>
            </View>
            <View style={{ flexDirection: "row" }}>
              <View style={{ marginRight: 5 }}>
                <Text
                  numberOfLines={1}
                  style={{ fontSize: 15, marginBottom: 5 }}
                >
                  Explication
                </Text>
              </View>
              <View style={{ marginTop: 5 }}>
                <StarRating rating={5} />
              </View>
            </View>
            <View style={{ flexDirection: "row" }}>
              <View style={{ marginRight: 5 }}>
                <Text
                  numberOfLines={1}
                  style={{ fontSize: 15, marginBottom: 5, marginRight: 20 }}
                >
                  Lisibilite
                </Text>
              </View>
              <View style={{ marginTop: 5 }}>
                <StarRating rating={3} />
              </View>
            </View>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 15, marginRight: 20 }}>
                Nombre de correcteurs
              </Text>
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>100</Text>
            </View>
            <View>
              <Text style={{ fontSize: 15, marginRight: 20 }}>tendance</Text>
            </View>
          </View>
        </View>
        <View
          style={{
            marginHorizontal: 20,
            marginVertical: 10,
            paddingBottom: 10,
          }}
        >
          <View>
            <Label text="Localisation" />
            <Text style={{ fontSize: 18 }}>Senegal</Text>
            <Label text="ID" />
            <Text style={{ fontSize: 18 }}>12</Text>
            <Label text="Mot de passe" />
            <Input username={username} setUsername={setUsername} />
            <Label text="Mode discret" />
            <CheckBoxe isSelected={username} setSelection={setUsername} />
            <Text>
              Lorsque vous activez ce mode, vos publications seront anonymisées.
            </Text>
          </View>
        </View>
        </View> ) 
        <Text>Mon profil</Text>
    </ScrollView>
  );
};

*/

const styles = StyleSheet.create({
  imagediv: {
    marginLeft: 25,
    marginVertical: 15,
    flex: 1,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 20,
    },
    shadowOpacity: 0.76,
    shadowRadius: 11.14,
    elevation: 17,
  },
  image: {
    width: 100,
    height: 90,
    borderRadius: 80,
  },
});
export default ProfileScreen;
