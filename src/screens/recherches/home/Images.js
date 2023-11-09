//import liraries
import React from "react";

import {
  Modal,
  SafeAreaView,
  StyleSheet
} from "react-native";
import ImageViewer from "react-native-image-zoom-viewer";
import HeaderCorr from "../../../components/header/HeaderCorr";

// create a component
const Images = ({ route, navigation }) => {
  const { item } = route.params;
  const { item2 } = route.params;
  const { livre } = route.params;
  console.log(route);
  const images = item2;

  return (
    <SafeAreaView>
    <Modal visible={true} transparent={true}>
      <HeaderCorr livre={livre} navigation={navigation}/>
      <ImageViewer imageUrls={images} />
    </Modal>
    </SafeAreaView>
  );
};
export default Images;

const styles = StyleSheet.create({});
