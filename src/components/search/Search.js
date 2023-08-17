import { View, StyleSheet} from "react-native";
import React from "react";
import CustomInput from "../customInput/CustomInput";
import CustomButton from "../customButton/CustomButton";

const Search = ({ onSearch, search, setSearch }) => {
  return (
    <View style={styles.search}>
      <CustomInput
        placeholder="nom du livre"
        value={search}
        onChange={setSearch}
      />
      <CustomButton text="Rechercher" onPress={onSearch} type="PRIMARY" />
    </View>
  );
};

const styles = StyleSheet.create({
  search: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginLeft: 20,
    marginRight: 20,
    shadowColor: "black",
    shadowOpacity: 0.5,
    shadowRadius: 10,
    marginBottom: 5,
    borderRadius: 10,
  },
});

export default Search;
