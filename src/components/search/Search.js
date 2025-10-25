import { View, StyleSheet, TouchableOpacity, Text} from "react-native";
import React from "react";
import CustomInput from "../customInput/CustomInput";
import CustomButton from "../customButton/CustomButton";
import { blue } from "../../../assets/constants";

const Search = ({ onSearch, search, setSearch }) => {
  return (
    <View style={styles.search}>
      <CustomInput
        placeholder="nom du livre"
        value={search}
        onChange={setSearch}
      />

      <TouchableOpacity style={styles.buttonTagFilter}
                        onPress={onSearch}
        >
            <Text style={styles.textTagFilter}>{"Rechercher"}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  search: {
    flexDirection: "row",
    justifyContent: "space-around",
    flexWrap: "nowrap",
    marginLeft: 20,
    marginRight: 20,
    marginBottom: 5,
  },
  buttonTagFilter: {
    backgroundColor: "black",
    borderRadius: 5,
    marginHorizontal: 10,
    marginVertical: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  textTagFilter: {
    fontWeight: "bold",
    color: blue,
    paddingHorizontal: 5,
    paddingVertical: 2
  },
});

export default Search;
