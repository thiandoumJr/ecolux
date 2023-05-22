import { AntDesign } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import CheckBox from "expo-checkbox";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";

const ProposLivre2 = ({navigation}) => {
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
            paddingHorizontal: 10,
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
        </Text>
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
          <AntDesign name="left" size={25} />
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
            Etape 1
          </Text>
        </View>
        <View style={{ marginTop: 5 }}>
          <AntDesign name="right" size={25} />
        </View>
      </View>
    );
  };
  const [isSelected, setSelection] = useState(false);
  const [isSelected1, setSelection1] = useState(false);

  return (
    <ScrollView>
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
          <View>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
              }}
            >
              Caractéristiques du livre
            </Text>
            <Text
              style={{
                fontSize: 18,
                marginBottom: 15,
              }}
            >
              Merci de répertorier les infos sur le livre que vous tenez en
              main.
            </Text>
            <Label text="Nom du livre *" />
            <Input username={username} setUsername={setUsername} />
            <Label text="Alias (nom)" />
            <Input username={username} setUsername={setUsername} />
            <Label text="Matière *" />
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginHorizontal: 5,
              }}
            >
              <Liste />
              <Liste />
            </View>
            <Label text="Classe *" />
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginHorizontal: 5,
              }}
            >
              <Liste />
              <Liste />
            </View>
            <View
              style={{
                flexDirection: "row",
                marginTop: 10,
                marginHorizontal: 5,
              }}
            >
              <CheckBoxe
                text="S1"
                isSelected={isSelected1}
                setSelection={setSelection1}
              />
              <CheckBoxe
                text="S2"
                isSelected={isSelected}
                setSelection={setSelection}
              />
              <CheckBoxe
                text="S3"
                isSelected={isSelected}
                setSelection={setSelection}
              />
              <CheckBoxe
                text="L"
                isSelected={isSelected}
                setSelection={setSelection}
              />
              <CheckBoxe
                text="G"
                isSelected={isSelected}
                setSelection={setSelection}
              />
            </View>
            <Label text="Nombre de page du Livre *" />
            <Input username={username} setUsername={setUsername} />
            <View style={{ marginHorizontal: 5 }}>
              <Label text="Le livre est-il corrigé? *" />
              <Liste />
            </View>
            <Label text="Maisn d édition *" />
            <Input username={username} setUsername={setUsername} />
            <Label text="Auteur (..., ...)" />
            <Input username={username} setUsername={setUsername} />
            <Label text="Date de publication" />
            <Input username={username} setUsername={setUsername} />
          </View>
          <View
            style={{
              backgroundColor: "#40D628",
              alignSelf: "center",
              borderRadius: 5,
              width: 150,
              marginTop: 30,
              marginBottom: 10,
              borderWidth: 1,
              borderColor: "black",
              height: 30,
              justifyContent: "center",
            }}
          >
            <Pressable onPress={() =>
              navigation.navigate("prop_livre3", {
                navigation: navigation,
              })
            }>
              <Text style={{ fontSize: 15, textAlign: "center" }}>Avancer</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
const styles = StyleSheet.create({});
export default ProposLivre2;
