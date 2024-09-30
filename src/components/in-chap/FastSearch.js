import {
  View,
  Text,
  StyleSheet,
  TouchableHighlight,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";
import { Entypo } from "@expo/vector-icons";

const FastSearch = ({
  onPlusC,
  onMoinsC,
  countC,
  onPlusE,
  onMoinsE,
  countE,
  setIndexChecked,
}) => {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "center",
        borderBottomColor: "black",
        borderBottomWidth: 2,
      }}
    >
      <View>
        <Text style={styles.itemTitle}>Chapitre</Text>
      </View>
      <View>
        <TouchableHighlight onPress={onPlusC}>
          <View>
            <AntDesign
              name="up"
              size={15}
              color="black"
              style={styles.fleche}
            />
          </View>
        </TouchableHighlight>
        <View style={styles.Container}>
          <View style={styles.countContainer}>
            <Text style={styles.countText}>{countC}</Text>
          </View>
        </View>
        <TouchableHighlight onPress={onMoinsC}>
          <View>
            <AntDesign
              name="down"
              size={15}
              color="black"
              style={styles.fleche}
            />
          </View>
        </TouchableHighlight>
      </View>
      <View>
        <Entypo name="dot-single" size={25} color="black" />
      </View>
      <View>
        <Text style={styles.itemTitle}>Exo</Text>
      </View>
      <View>
        <TouchableHighlight onPress={onPlusE}>
          <View>
            <AntDesign
              name="up"
              size={15}
              color="black"
              style={styles.fleche}
            />
          </View>
        </TouchableHighlight>
        <View style={styles.Container}>
          <View style={styles.countContainer}>
            <Text style={styles.countText}>{countE}</Text>
          </View>
        </View>
        <TouchableHighlight onPress={onMoinsE}>
          <View>
            <AntDesign
              name="down"
              size={15}
              color="black"
              style={styles.fleche}
            />
          </View>
        </TouchableHighlight>
      </View>
      <View>
        <TouchableOpacity onPress={setIndexChecked}>
          <AntDesign
            name="search1"
            size={15}
            color="black"
            style={{ marginLeft: 15 }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  countContainer: {
    borderWidth: 1,
    borderColor: "black",
    alignItems: "center",
    paddingLeft: 8,
    paddingRight: 8,
    marginLeft: 10,
    marginRight: 10,
  },
  Container: {
    alignItems: "center",
  },
  countText: {
    fontSize: 15,
  },
  fleche: {
    alignSelf: "center",
    justifyContent: "center",
  },
  itemTitle: {
    fontWeight: "700",
    fontSize: 15,
  },
});

export default FastSearch;
