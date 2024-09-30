import { AntDesign, Ionicons } from "@expo/vector-icons";
import React, { useState, useRef } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  Modal,
  StyleSheet,
  TouchableOpacity, Alert,
  View, Text, ScrollView, Platform
} from "react-native";
import { API_SERVER, blue, expoCamera } from "../../../../../assets/constants";
import Loading from "../../../../components/loading/loading";
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';

const Gallery = ({ images, setImages, setShowGallery, livre, chapitre, exo, userData, navigation, setPreviewVisible, propositionCounter, setPropositionCounter, stats, setStats, message, setMessage }) => {

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);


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

  const deleteSolution = (idSolution) =>  {
    fetch(API_SERVER + "/api/solutions/add/"+ idSolution +"/", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      }
    })
    .then((response) => {
      console.log(response);
    })
    .catch((error) => console.log(error));
  }

  const submitAlbum = (albums, i, idSolution) =>  {
    FileSystem.uploadAsync(API_SERVER + "/api/solutions/add/"+ idSolution +"/?numero="+(i+1), albums[i].uri, {
      fieldName: 'photo',
      httpMethod: 'PUT',
      uploadType: FileSystem.FileSystemUploadType.MULTIPART,
      headers: {"Authorization": "Token " + userData.token}
    })
    .then((res) => {
        //console.log(res);
        if(res.status == 201) {
          if(i+1 < albums.length) {
            submitAlbum(albums, i+1, idSolution);
          }else{
            setPropositionCounter(propositionCounter + 1);
            setStats((s) => {
              return {...s, nbPosts: s.nbPosts + 1};
            });
            Alert.alert('Success', "Votre solution a été soumise avec succés!", [{text: 'Ok', onPress: () => navigation.navigate("chapitre", {livre: livre.id})}]);
          } 
        }else{
          deleteSolution(idSolution);
          setIsLoading(false);
        }
    })
    .catch((error) => {
      console.log(error);
      deleteSolution(idSolution);
      setIsLoading(false);
    })
  }

  const submitSolution = (albums) => {

    fetch(API_SERVER + "/api/solutions/add/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Token " + userData.token
      },
      body: JSON.stringify({
        exoId: exo.id,
        camera: expoCamera,
       }),
    })
    .then((res) => res.json())
    .then((result) => {
        if(result.id != null) {
          
          submitAlbum(albums, 0, result.id);
            
        }else{
          //console.log(result);
          Alert.alert('Echec', 'Oups, requête non traitée. Veuillez soumettre à nouveau.', [
            {text: 'Ok', onPress: () => {}},
          ]);
          setIsLoading(false);
        }
    })
    .catch((error) => {console.log(error); setIsLoading(false);})
  }

  const randomIntFromInterval = (min, max) => { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min);
  }




  const __savePictures = async () => {

    if(images.length > 0) {
      try{
        await MediaLibrary.requestPermissionsAsync(false);
        const albums = await Promise.all(
          images.map((image) => MediaLibrary.createAssetAsync(image.uri))
        );

        if(albums.length == images.length){
          if (Platform.OS == "android"){
            submitSolution(albums);
          }else{
            submitSolution(images);
          }
        }else{
          Alert.alert('Echec', 'Oups, requête non traitée. Veuillez appuyer à nouveau sur le bouton partager.', [
            {text: 'Ok', onPress: () => {}},
          ]);
          setIsLoading(false);
        }
    
      }catch (error) {
        console.log(error);
        Alert.alert('Echec', 'Oups, requête non traitée. Veuillez appuyer à nouveau sur le bouton partager.', [
          {text: 'Ok', onPress: () => {}},
        ]);
        setIsLoading(false);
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
          <Text style={{ fontSize: 20}}>{item.id}</Text>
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
    Alert.alert('Confirmation', 'Confirmez-vous la soumission de la proposition de solution?', [
      {text: 'Oui', onPress: () => {setIsLoading(true)}},
      {text: 'Non', onPress: () => {}},
    ]);
  }

  return (
    <View
      style={{
        position: "absolute",
        flex: 1,
        backgroundColor: "white",
        width: "100%",
        height: "100%",
        elevation: 1000,
        zIndex: 1000,
      }}
    >
      {isLoading && <Loading callback={__savePictures} infos={"Votre solution est entrain d'être uploader! Veuillez patienter!"}/>}
        
      <View
        style={{
          flexDirection: "row",
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: blue,
          width: "100%",
          height: 60,
          top: 0,
        }}
      >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          paddingHorizontal: 10,
        }}
      >
        Votre solution pour l'exo {exo.numero}:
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
            <Text style={{ fontSize: 18}}>Partager la solution</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <Modal
        visible={isModalVisible}
        onRequestClose={() => setIsModalVisible(false)}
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
                    <Text style={{...styles.normalText, color: "white"}}>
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
