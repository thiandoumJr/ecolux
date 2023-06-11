import { AntDesign, Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { API_SERVER, getToken } from "../../../../../assets/constants";
import Loading from "../../../../components/loading/loading";

const Gallery = ({ images, setImages, setShowGallery, navigation }) => {
  // const [images, setImages] = useState([
  //   {
  //     id: 1,
  //     source: { uri: 'https://via.placeholder.com/150/92c952' },
  //     width: 600,
  //     height: 800,
  //   },
  //   {
  //     id: 2,
  //     source: { uri: 'https://via.placeholder.com/150/92c952' },
  //     width: 600,
  //     height: 800,
  //   },
  //   {
  //     id: 3,
  //     source: { uri: 'https://via.placeholder.com/150/92c952' },
  //     width: 600,
  //     height: 800,
  //   },
  //   {
  //     id: 4,
  //     source: { uri: 'https://via.placeholder.com/150/92c952' },
  //     width: 600,
  //     height: 800,
  //   },
  //   {
  //     id: 5,
  //     source: { uri: 'https://via.placeholder.com/150/92c952' },
  //     width: 600,
  //     height: 800,
  //   },
  // ]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = (id) => {
    const newImages = images.filter((image) => image.id != id);
    setImages(newImages);
  };

  const __savePictures = async () => {
    setIsLoading(true);
    const token = await getToken();

    const tab = [];

    images.forEach((image, index) => {
      const formData = new FormData();

      let path = image.uri.split("/");

      formData.append("url", {
        uri: image.uri,
        type: "image/jpeg",
        name: path[path.length - 1],
      });

      formData.append("numero", index + 1);

      tab.push(formData);
    });
    try {
      for (let index = 0; index < tab.length; index++) {
        const response = await fetch(`${API_SERVER}/api/corrections/`, {
          method: "POST",
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: "token " + token,
          },
          body: tab[index],
        });
        const responseBody = await response.json();
        console.log("File uploaded successfully:", responseBody);
      }
      setIsLoading(false);
      alert("upload successfully");
      navigation.goBack();
    } catch (error) {
      alert("impossible de se connecter au serveur");
    }
  };

  const handleImagePress = (image) => {
    setSelectedImage(image);
    setIsModalVisible(true);
  };

  const renderItem = ({ item }) => {
    const aspectRatio = item.width / item.height;

    return (
      <View
        style={{
          marginHorizontal: 20,
          marginBottom: 20,
          width: Dimensions.get("window").width / 3,
        }}
      >
        <View>
          <TouchableOpacity
            onPress={() => handleImagePress(item)}
            style={styles.itemContainer}
          >
            <Image
              style={[styles.image, { aspectRatio }]}
              source={{ ...item, width: 150, height: 200 }}
            />
          </TouchableOpacity>
        </View>
        <View
          style={{
            position: "absolute",
            bottom: 5,
            left: 5,
            flexDirection: "row",
            flex: 1,
            justifyContent: "flex-end",
            backgroundColor: "white",
            borderRadius: 55,
            padding: 5,
          }}
        >
          <TouchableOpacity onPress={() => handleDelete(item.id)}>
            <AntDesign name="close" size={15} color="red" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View
      style={{
        flex: 1,
        position: "absolute",
        elevation: 999,
        zIndex: 999,
        backgroundColor: "white",
        width: "100%",
        height: "100%",
      }}
    >
      <Loading isLoading={isLoading} />
      <TouchableOpacity
        style={{
          position: "absolute",
          right: 5,
          top: 5,
          elevation: 999,
          zIndex: 999,
        }}
        onPress={() => setShowGallery(false)}
      >
        <Ionicons name="close" size={40} color="red" />
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          position: "absolute",
          left: 5,
          top: 5,
          elevation: 999,
          zIndex: 999,
        }}
        onPress={__savePictures}
      >
        <Ionicons name="save-outline" size={40} color="black" />
      </TouchableOpacity>
      <View style={{ marginTop: 70, justifyContent: "space-between" }}>
        <FlatList
          data={images}
          numColumns={2}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
        />
      </View>
      <Modal
        visible={isModalVisible}
        onRequestClose={() => setIsModalVisible(false)}
      >
        {selectedImage && (
          <ImageBackground
            style={{ width: "100%", height: "100%" }}
            source={selectedImage}
          />
        )}
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flex: 1,
  },
  image: {
    borderRadius: 5,
    resizeMode: "cover",
  },
});

export default Gallery;
