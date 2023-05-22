import { AntDesign, Entypo } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import {
  CheckBox,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";

const ProposLivre5 = ({ route, navigation }) => {
  const [username, setUsername] = useState("");
  const [completude, setCompletude] = useState("completude");
  const Input = ({ username, setUsername }) => {
    return (
      <View>
        <TextInput
          style={{
            height: 40,
            width: 290,
            borderWidth: 1,
            marginTop: 5,
            alignSelf: "center",
          }}
          defaultValue={username}
          onChangeText={setUsername}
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
        <CheckBox
          value={isSelected}
          onValueChange={setSelection}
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

  const Liste = () => {
    return (
      <View style={{ borderWidth: 1, marginTop: 5 }}>
        <Picker
          selectedValue={completude}
          style={{
            height: 35,
            width: 120,
          }}
          mode={"dialog"}
          onValueChange={(itemValue) => setCompletude(itemValue)}
        >
          <Picker.Item label="Votre Réponse" value="" />
          <Picker.Item label="Oui" value="oui" />
          <Picker.Item label="Non" value="non" />
        </Picker>
      </View>
    );
  };

  const Label = ({ text }) => {
    return (
      <View>
        <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 10 }}>
          {text}
        </Text>{" "}
      </View>
    );
  };
  const Item1 = () => {
    return (
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginHorizontal: 20,
        }}
      >
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"left"} size={25} />
        </View>
        <View
          style={{
            alignSelf: "center",
          }}
        >
          <Text
            style={{
              fontWeight: "900",
              alignSelf: "center",
              fontSize: 16,
              marginTop: 5,
            }}
          >
            Etape 3
          </Text>
        </View>
        <View style={{ marginTop: 5 }}>
          <AntDesign name={"right"} size={25} />
        </View>
      </View>
    );
  };
  const [isSelected, setSelection] = useState(false);
  const [isSelected1, setSelection1] = useState(false);

  return (
    <View>
      <HeaderPropos1 navigation={navigation} />
      <View>
        <Text
          style={[
            {
              alignItems: "center",
              alignSelf: "center",
              fontSize: 20,
              marginBottom: 10,
              fontWeight: "bold",
            },
          ]}
        >
          Nouvelle Proposition De Livre:
        </Text>
      </View>
      <Item1 />
      <View
        style={{
          borderRadius: 10,
          borderColor: "#000000",
          borderWidth: 1,
          margin: 20,
          padding: 20,
          backgroundColor: "#E8E8E8",
        }}
      >
        <Text
          style={{
            fontWeight: "900",
            fontSize: 20,
          }}
        >
          Squelette du livre
        </Text>
        <Text
          style={{
            fontSize: 16,
            marginBottom: 20,
          }}
        >
          Maintenant, il ne reste plus qu’à soumettre le squelette du livre. Il
          s’agit de nous aider à déterminer pour chaque chapitre les numéros
          d’exercices qui le composent. Les numéros! Ecolux va vous aider à le
          faire.
        </Text>
        <View
            style={{
              backgroundColor: "#40D628",
              alignSelf: "center",
              borderRadius: 5,
              width: 140,
              marginTop: 20,
              marginBottom: 10,
              borderWidth: 1,
              borderColor: "black",
              height: 30,
              justifyContent: "center",
            }}
          >
            <Pressable onPress={() =>
              navigation.navigate("prop_livre6", {
                navigation: navigation,
              })
            }>
              <Text style={{ fontSize: 15, textAlign: "center" }}>Commençons</Text>
            </Pressable>
          </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({});
export default ProposLivre5;
