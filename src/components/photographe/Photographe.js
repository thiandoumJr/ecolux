import { GestureHandlerRootView } from 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { View, Button, Image, FlatList } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import DraggableFlatList from 'react-native-draggable-flatlist';

const Photographe = () => {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    takePhoto();
    
  }, []);

  const takePhoto = () => {
    ImagePicker.launchCamera({ mediaType: 'photo' }, (response) => {
      if (response.uri) {
        setPhotos([...photos, response]);
      }
    });
  };

  const renderItem = ({ item, drag }) => (
    <Image source={{ uri: item.uri }} style={{ width: 100, height: 100 }} />
  );

  return (
    <GestureHandlerRootView>
      <DraggableFlatList
        data={photos}
        renderItem={renderItem}
        keyExtractor={(item, index) => `draggable-item-${index}`}
        onDragEnd={({ data }) => setPhotos(data)}
      />
    </GestureHandlerRootView>
  );
}

export default Photographe;