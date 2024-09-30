import {React, useState, useContext, useEffect} from "react";
import { View, FlatList, ActivityIndicator, ScrollView, StyleSheet, Image, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import ProductItem from "../../../components/Shop/ProductItem";
import { API_SERVER } from "../../../../assets/constants";
import { AuthContext } from "../../../navigation";


const ShopScreen = ({navigation, route}) => {
    const [isLoading, setIsLoading] = useState(true);
    const [previousPage, setPreviousPage] = useState(null);
    const [nextPage, setNextPage] = useState(null);
    const [products, setProducts] = useState([]);
    const [openingDay, setOpeningDay] = useState("");
    const {userData, setUserData} = useContext(AuthContext);

    useEffect(() => {
        setIsLoading(false);
        //requestProducts();
    }, []);


    const requestProducts = () => {
        fetch(API_SERVER + '/api/products/', {
                method: 'GET',
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Token " + userData.token
                }
        })
        .then((response) => response.json())
        .then((objectResponse) => {
            if (objectResponse && objectResponse.results) {
                /*console.log(JSON.stringify(objectResponse.results));
                console.log(objectResponse.results);*/
                setProducts(objectResponse.results.products);
                setNextPage(objectResponse.next);
                setPreviousPage(objectResponse.previous);
            }else if (objectResponse && objectResponse.openingDay){
                setOpeningDay(objectResponse.openingDay);
            }
            setIsLoading(false);
        })
        .catch((error) => {
            setIsLoading(false); 
            console.log(error);
        });
    }


    const requestPaginatedProducts = (link) => {
        fetch(link, {
                method: 'GET',
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Token " + userData.token
                }
        })
        .then((response) => response.json())
        .then((objectResponse) => {
            if (objectResponse && objectResponse.results) {
                /*console.log(JSON.stringify(objectResponse.results));
                console.log(objectResponse.results);*/
                setProducts(objectResponse.results.products);
                setNextPage(objectResponse.next);
                setPreviousPage(objectResponse.previous);
            }
            setIsLoading(false);
        })
        .catch((error) => {
            setIsLoading(false); 
            console.log(error);
        });
    }

    const renderProducts = ({item}) => {
        return <ProductItem navigation={navigation} product={item} key={"product-"+item.id} />;
    }


    return (
        <View style={{flex: 1, color: "white"}}>
        <ScrollView>
            {isLoading ? (
                <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }}/>
            ) : (
                <View style={{marginBottom: 120}}>
                    {(products && products.length > 0) ? 
                        <View style={{flexDirection: "column", width: "100%", alignItems: "center"}}>
                            <TouchableOpacity>
                                <Text style={{fontSize: 20, marginBottom: 20}}>Voir mes commandes en cours</Text>
                            </TouchableOpacity>
                            <View>
                                <FlatList style={{width: "100%"}}
                                    data={products}
                                    renderItem={renderProducts}
                                    keyExtractor={(item) => item.id}
                                /> 
                                {(previousPage || nextPage) ? (
                                    <View style={styles.pagination}>
                                    {previousPage ? (
                                    <TouchableOpacity onPress={() => {setIsLoading(true); requestPaginatedProducts(previousPage);}} style={styles.btnPagination}>
                                        <Ionicons name='chevron-back-outline' color='gray' size={20}/><Text> Précedent</Text>
                                    </TouchableOpacity> ) : <View></View>}
                                    {nextPage ? (
                                    <TouchableOpacity onPress={() => {setIsLoading(true); requestPaginatedProducts(nextPage);}} style={styles.btnPagination}>
                                        <Text>Suivant </Text><Ionicons name='chevron-forward-outline' color='gray' size={20}/>
                                    </TouchableOpacity> ) : <View></View>}
                                    </View> ) : ''}
                            </View> 
                        </View> 
                    : 
                        <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", alignSelf: "center", marginVertical: 30, marginHorizontal: 5}}>
                            <Image source={require("../../../../assets/boutique.jpg")} style={{width:200, height:200}} resizeMode="contain"/>
                            <Text style={{...styles.normalText, marginTop: 10, marginHorizontal: 5, fontSize: 18}}>
                                Vous pourrez faire de nouvelles commandes {openingDay? 'à partir du ' + openingDay : 'trés bientôt'}.
                            </Text>
                        </View>    
                    }
                </View>
            )
            }
        </ScrollView>
        </View>
    );
}

export default ShopScreen;


const styles = StyleSheet.create({
  pagination: {
    flexDirection: 'row',
    marginTop: 10,
    marginHorizontal: 5,
    justifyContent: 'space-between',
    width: "94%"
  },
  btnPagination: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderColor: 'gray',
    borderRadius: 10,
    borderWidth: 1,
    color: 'gray',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 15,
  },
});