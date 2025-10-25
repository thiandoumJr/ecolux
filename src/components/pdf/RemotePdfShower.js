// App.js
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Button, ActivityIndicator, Platform, TouchableOpacity, Dimensions, Modal, Alert } from 'react-native';
import { WebView } from 'react-native-webview';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';


export default function RemotePdfShower({remoteLink, isDocumentModalVisible, setIsDocumentModalVisible}) {

    const tabBarHeight = useBottomTabBarHeight();
 
    const htmlContent = `
        <html>
          <body style="margin:0;padding:0;">
            <iframe src="https://docs.google.com/gview?embedded=true&url=${remoteLink}" 
                    style="width:100%; height:100%;" frameborder="0"></iframe>
          </body>
        </html>
    `;



    const openModal = () => {
      setIsDocumentModalVisible(true);
    };
    
    const closeModal = () => {
      setIsDocumentModalVisible(false);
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

                  <TouchableOpacity onPress={() => closeModal()} style={{ padding: 10, backgroundColor: "black", borderRadius: 100, opacity: 0.7 }}>
                      <Ionicons name="arrow-undo-outline" color="white" size={24} />
                  </TouchableOpacity>
                </View>
            
            </Modal>
    
        </View>

      </View>
    );
}


const styles = StyleSheet.create({

});