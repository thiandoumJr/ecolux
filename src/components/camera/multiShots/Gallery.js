import { AntDesign, Ionicons } from "@expo/vector-icons";
import * as MediaLibrary from 'expo-media-library';
import { useState } from "react";
import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { blue } from "../../../../assets/constants";
import Loading from "../../loading/loading";

const Gallery = ({ images, setImages, setShowGallery, titreGallery, titreButton, titreLoading, consigne, confirmationQuestion, userData, finalAction, isLoadingCamera, setIsLoadingCamera}) => {

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();


  const handleDelete = (id) => {
    const newImages = images.filter((image) => image.id != id);
    //update ids 
    for(let i=0; i < newImages.length; i++){
      newImages[i].id = i+1;
    }
    setImages([...newImages]);
    if(newImages.length == 0){
      setShowGallery(false);
    }
  };

  

  const randomIntFromInterval = (min, max) => { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min);
  }




  const __savePictures = async () => {

    if(images.length > 0) {
      try{
        //await MediaLibrary.requestPermissionsAsync(false);

        if (permissionResponse && permissionResponse.status !== 'granted') {
          await requestPermission();
        }

        const albums = await Promise.all(
          images.map((image) => MediaLibrary.createAssetAsync(image.uri))
        );

        if(albums.length == images.length){
          if (Platform.OS == "android"){
            finalAction(albums);
          }else{
            finalAction(images);
          }
        }else{
          Alert.alert('Echec', 'Oups, requête non traitée. Veuillez appuyer à nouveau sur le bouton partager.', [
            {text: 'Ok', onPress: () => {}},
          ]);
          setIsLoadingCamera(false);
        }
    
      }catch (error) {
        console.log(error);
        Alert.alert('Echec', 'Oups, requête non traitée. Veuillez appuyer à nouveau sur le bouton partager.', [
          {text: 'Ok', onPress: () => {}},
        ]);
        setIsLoadingCamera(false);
      }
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
          width: (parseInt(Dimensions.get("window").width / 3) >= 150) ? parseInt(Dimensions.get("window").width / 3) : 150,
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
            justifyContent: 'center',
            alignItems: 'center',
            height: 45,
            width: 45,
            borderRadius: 55,
            backgroundColor: "white",
            opacity: 0.5
          }}
        >
          <Text style={{ fontSize: 20, fontFamily: "OpenSansRegular"}}>{item.id}</Text>
        </View>
        
        <TouchableOpacity onPress={() => handleDelete(item.id)} 
        style={{
            position: "absolute",
            bottom: 5,
            left: 5,
            flex: 1,
            justifyContent: "center",
            backgroundColor: "white",
            borderRadius: 55,
            padding: 10}}>
          <AntDesign name="close" size={15} color="red" />
        </TouchableOpacity>
      </View>
    );
  };

  const askConfirmation = () => {
    Alert.alert('Confirmation', confirmationQuestion, [
      {text: 'Oui', onPress: () => {setIsLoadingCamera(true)}},
      {text: 'Non', onPress: () => {}},
    ]);
  }

  return (
    <View
      style={{
        position: "absolute",
        flex: 1,
        backgroundColor: "white",
        width: Dimensions.get("window").width, 
        height: Dimensions.get("window").height, 
        borderWidth: 0,
        elevation: 2000,
        zIndex: 2000,
      }}
    >
      {isLoadingCamera && <Loading callback={__savePictures} infos={titreLoading}/>}
        
      <View
        style={{
          flexDirection: "row",
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: blue,
          width: "100%",
          top: 0,
          paddingVertical: 10,
          paddingHorizontal: 5
        }}
      >
      <Text
        style={{
          fontSize: 18, 
          fontFamily: "OpenSansBold",
          paddingHorizontal: 10,
          paddingVertical: 5,
          width: "90%"
        }}
      >
        {titreGallery}:
      </Text>

      <TouchableOpacity
        style={{
        }}
        onPress={() => {setShowGallery(false); console.log('okay');}}
      >
        <Ionicons name="close" size={40} color="red" />
      </TouchableOpacity>
    </View>
      <ScrollView>
        <View style={{ marginTop: 20, marginBottom: 20, justifyContent: "space-between" }}>
          {images && images.length> 0 &&
          <Text style={{ fontSize: 18, paddingHorizontal: 10, marginBottom: 10, fontFamily: "OpenSansRegular"}}>
            {consigne}
          </Text>
          }
          
          <FlatList
            data={images}
            numColumns={2}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
          />
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignSelf: 'center',
              borderRadius: 10,
              borderColor: 'black',
              borderWidth: 1,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: blue,
              paddingHorizontal: 10,
              paddingVertical: 5,
              marginTop: 20,
            }}
            onPress={askConfirmation}
          >
            <Ionicons name="share-social" size={35} color="black" />          
            <Text style={{ fontSize: 18, fontFamily: "OpenSansRegular"}}>{titreButton}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <Modal
        visible={isModalVisible}
        onRequestClose={() => setIsModalVisible(false)}
        backdropColor={"black"}
      >
        <View
          style={{
                  flex: 1,
                  backgroundColor: "black"
          }}
        >
          {selectedImage && (
            <Image
            source={{uri: selectedImage.uri}}
            style={{
              flex: 1,
            }}
            resizeMode = "contain"
          />
          )}

          <View style={{bottom: 50, flexDirection:"row", justifyContent: "center"}}>
                <TouchableOpacity onPress={() => setIsModalVisible(false)} style={{paddingVertical: 10}}>
                    <Text style={{...styles.normalText, color: "white", fontFamily: "OpenSansRegular"}}>
                        <Ionicons name="arrow-undo-outline" color="white" size={20}/>
                        {" retour"}
                    </Text>
                </TouchableOpacity>
          </View>
        </View>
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
  normalText: {
    
    fontSize: 18,
    color: 'black'
  },
});

export default Gallery;
