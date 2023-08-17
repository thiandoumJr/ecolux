import { StyleSheet, TextInput } from "react-native";

const CustomInput = ({ value='', onChange, placeholder, secureTextEntry }) => {
  return (
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChange}
        secureTextEntry={secureTextEntry}
        style={styles.input}
      />
  );
};
const styles = StyleSheet.create({
  input: {
    width: "72%",
    backgroundColor: "white",

    borderColor: "black",
    borderWidth: 1,
    borderRadius: 6,

    padding: 5,

    marginVertical: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 20,
    },
    shadowOpacity: 0.76,
    shadowRadius: 11.14,
    elevation: 17,
    fontSize: 20,
    
  },
});
export default CustomInput;
