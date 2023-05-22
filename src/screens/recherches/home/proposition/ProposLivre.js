import React from "react";
import {
  StyleSheet, Text, View
} from "react-native";
import HeaderPropos from "../../../../components/header/HeaderPropos";
import List2 from "../../../../components/list/List2";

const ProposLivre = ({ route, navigation }) => {
  const { item } = route.params;

  return (
    <View>
      <HeaderPropos navigation={navigation} />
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
          Vos Propositions De Livres:
        </Text>
      </View>
      <List2 data={item} navigation={navigation} label="chapitre" />
    </View>
  );
};
const styles = StyleSheet.create({});
export default ProposLivre;
