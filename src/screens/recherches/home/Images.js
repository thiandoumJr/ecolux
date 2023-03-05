//import liraries
import React from "react";

import {
  Image,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ImageViewer from "react-native-image-zoom-viewer";
import { AntDesign } from "@expo/vector-icons";  
import { blue } from "../../../../assets/constants";
import HeaderImage from "../../../components/header/HeaderImage";

// create a component
const Images = ({ route, navigation }) => {
  const { item } = route.params;
  const { item2 } = route.params;
  const { item3 } = route.params;
  console.log(route);
  const images = item2;

  return (
    <SafeAreaView>
    <Modal visible={true} transparent={true}>
      <HeaderImage item={item3}/>
      <ImageViewer imageUrls={images} />
    </Modal>
    </SafeAreaView>
  );
};
export default Images;

const styles = StyleSheet.create({});
