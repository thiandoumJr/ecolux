import {React, useState, useContext, useEffect} from "react";
import { View, FlatList, ActivityIndicator, ScrollView, StyleSheet, Image, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import VARSolutionItem from "../../../components/VAR/VARSolutionItem";
import { API_SERVER } from "../../../../assets/constants";
import { AuthContext } from "../../../navigation";
import HeaderTitle from "../../../components/header/HeaderTitle";

const VARScreen = ({navigation, route}) => {
    const {isLivre} = route.params;
    
    const [isLoading, setIsLoading] = useState(true);
    const [previousPage, setPreviousPage] = useState(null);
    const [nextPage, setNextPage] = useState(null);
    const [solutions, setSolutions] = useState([]);
    const {userData, setUserData} = useContext(AuthContext);

    useEffect(() => {
        requestSolutionsToVAR();
    }, []);


    const requestSolutionsToVAR = () => {
        fetch(API_SERVER + '/api/solutions/VAR/?isLivre=' + (isLivre ? 'True' : 'False')
        , {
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
                console.log(objectResponse.results);
                console.log(objectResponse.results.solutions[0].exo);*/
                setSolutions(objectResponse.results.solutions);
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


    const requestPaginatedVarSolutions = (link) => {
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
                console.log(objectResponse.results);
                console.log(objectResponse.results.solutions[0].exo);*/
                setSolutions(objectResponse.results.solutions);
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

    const renderSolutions = ({item}) => {
        return <VARSolutionItem navigation={navigation} solution={item} key={"var-solution-"+item.id} />;
    }


    return (
        <View>
        <HeaderTitle navigation={navigation} title={"à la une du jour"}/>
        <ScrollView>
            {isLoading ? (
                <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }}/>
            ) : (
                <View style={{marginBottom: 120}}>
                    {(solutions && solutions.length > 0) ? 
                        <View style={{flexDirection: "column", width: "100%", alignItems: "center"}}>
                            <Image source={require("../../../../assets/VAR.png")} style={{width:200, height:200}} resizeMode="contain"/>
                            <Text style={{fontSize: 20, marginBottom: 20}}>Zoom sur quelques solutions d'élèves</Text>
                            <FlatList style={{width: "100%"}}
                                data={solutions}
                                renderItem={renderSolutions}
                                keyExtractor={(item) => item.id}
                            /> 
                            {(previousPage || nextPage) ? (
                                <View style={styles.pagination}>
                                {previousPage ? (
                                <TouchableOpacity onPress={() => {setIsLoading(true); requestPaginatedVarSolutions(previousPage);}} style={styles.btnPagination}>
                                    <Ionicons name='chevron-back-outline' color='gray' size={20}/><Text> Précedent</Text>
                                </TouchableOpacity> ) : <View></View>}
                                {nextPage ? (
                                <TouchableOpacity onPress={() => {setIsLoading(true); requestPaginatedVarSolutions(nextPage);}} style={styles.btnPagination}>
                                    <Text>Suivant </Text><Ionicons name='chevron-forward-outline' color='gray' size={20}/>
                                </TouchableOpacity> ) : <View></View>}
                                </View> ) : ''} 
                        </View>
                    : 
                        <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", alignSelf: "center", marginVertical: 30, marginHorizontal: 5}}>
                            <Image source={require("../../../../assets/noVAR.png")} style={{width:200, height:200}} resizeMode="contain"/>
                            <Text style={{...styles.normalText, marginTop: 10, fontSize: 18}}>
                                Il n'y a pas encore de "à la une" pour l'instant.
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

export default VARScreen;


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