// App.js
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Button, ActivityIndicator, Platform, TouchableOpacity, Dimensions, Modal, Alert } from 'react-native';
import { WebView } from 'react-native-webview';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import * as ScreenOrientation from 'expo-screen-orientation';


export default function RemotePdfShower({remoteLink, isDocumentModalVisible, setIsDocumentModalVisible}) {

    const [isLandscape, setIsLandscape] = useState(false);
    const [isDownloableWebViewVisible, setIsDownloableWebViewVisible] = useState(false);

    const tabBarHeight = useBottomTabBarHeight();
 
    const htmlContent = `
        <html>
          <body style="margin:0;padding:0;">
            <iframe src="https://docs.google.com/gview?embedded=true&url=${remoteLink}" 
                    style="width:100%; height:100%;" frameborder="0"></iframe>
          </body>
        </html>
    `;

    
    useEffect(() => {
      // Lock to portrait by default
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
      
      return () => {
        ScreenOrientation.unlockAsync();
      };
    }, []);


    const openModal = () => {
      setIsDocumentModalVisible(true);
    };
    
    const closeModal = () => {
      setIsDocumentModalVisible(false);
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    };
    
    const toggleOrientation = async () => {
      if (isLandscape) {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
        setIsLandscape(false);
      } else {
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
        setIsLandscape(true);
      }
    };



    return (
      <View style={{flex: 1}}>
        <View style={{position: 'absolute', flex: 1, elevation: 1000, zIndex: 1000}}> 
            <Modal
                visible={isDocumentModalVisible}
                onRequestClose={() => { 
                    closeModal(); 
                }}
                animationType="slide"
                transparent={false}
                style={{flex: 1}}
            >
                              
                <WebView
                  originWhitelist={['*']}
                  source={{ html: htmlContent }}
                  style={{flex: 1, width: Dimensions.get("window").width, height: Number(Dimensions.get("window").height - tabBarHeight)}}
                  javaScriptEnabled={true}
                  domStorageEnabled={true}
                  startInLoadingState={true}
                />


                <View style={{ position: 'absolute', bottom: 10, flexDirection: "row", justifyContent: "space-around", width: "100%" }}>
                  <TouchableOpacity onPress={() => toggleOrientation()} style={{ padding: 10, backgroundColor: "black", borderRadius: 100, opacity: 0.7 }}>
                      {isLandscape ? 
                        <Ionicons name="swap-vertical-outline" color="white" size={24} />
                        :
                        <Ionicons name="swap-horizontal-outline" color="white" size={24} />
                      }
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => setIsDownloableWebViewVisible(true)} style={{ padding: 10, backgroundColor: "black", borderRadius: 100, opacity: 0.7 }}>
                      <Ionicons name="cloud-download-outline" color="white" size={24} />
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => closeModal()} style={{ padding: 10, backgroundColor: "black", borderRadius: 100, opacity: 0.7 }}>
                      <Ionicons name="arrow-undo-outline" color="white" size={24} />
                  </TouchableOpacity>
                </View>
            
            </Modal>
    
        </View>

        {isDownloableWebViewVisible && 
         
            <WebView 
              style={{ 
                position: 'absolute', flex: 1, elevation: 2000, zIndex: 2000, width: Dimensions.get("window").width, height: Dimensions.get("window").height
              }}
              source={{uri: remoteLink}}
            />
        }

      </View>
    );
}


const styles = StyleSheet.create({

});