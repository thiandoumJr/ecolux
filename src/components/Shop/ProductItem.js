import {React, useState} from "react";
import { TouchableOpacity, Text, View, StyleSheet, Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { blue, gray } from "../../../assets/constants";
import ImageViewer from "react-native-image-zoom-viewer";



const ProductItem = ({navigation, product}) => {
    const [isPhotoModalVisible, setIsPhotoModalVisible] = useState(false);

    return (
        <TouchableOpacity style={styles.product} onPress={() => setIsPhotoModalVisible(true)}> 
            <ImageViewer imageUrls={product.photos} style={{flex: 1}} onClick={() => setIsPhotoModalVisible(true)}
                enableImageZoom={false} saveToLocalByLongPress={false} backgroundColor="white"/> 
            <View style={{flexDirection: "row", justifyContent: "space-between"}}>
                <Text style={styles.productName}>{product.nom}</Text>
                <Text style={styles.productPrice}>{product.prix}</Text>
            </View>

        {isPhotoModalVisible &&           
          <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "black"}}> 
            <Modal 
              visible={isPhotoModalVisible} 
              onRequestClose = {() => setIsPhotoModalVisible(false)}
              animationType="slide"
              transparent={false}
            >
                <ImageViewer imageUrls={product.photos} />

                <View style={{bottom: 50, flexDirection:"row", justifyContent: "center"}}>
                        <TouchableOpacity onPress={() => console.log('Commander')} style={{paddingVertical: 10, backgroundColor: blue}}>
                            <Text style={{...styles.normalText, color: "black"}}>
                                <Ionicons name="hand-left-outline" color="black" size={20}/>
                                {" commander"}
                            </Text>
                        </TouchableOpacity>
                </View>
            </Modal>
          </View>
        }
        </TouchableOpacity>
    );
}


export default ProductItem;

const styles = StyleSheet.create({
    product: {
        width: "100%",
        backgroundColor: "white",
        flexDirection: "column",
        borderTop: 1,
        borderWidth: 1,
        borderColor: blue,
    },
    productLineDescription: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    productName: {
        fontWeight: "bold",
        fontSize: 20,
        color: "black"
    },
    productPrice: {
        fontWeight: "bold",
        fontSize: 20,
        color: blue
    },
    prettySmallText: {
        fontSize: 15,
    },
    normalText: {
      fontSize: 18,
      color: 'black'
    }
});