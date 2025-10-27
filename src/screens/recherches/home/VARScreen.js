import { Ionicons } from "@expo/vector-icons";
import { useContext, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { API_SERVER } from "../../../../assets/constants";
import HeaderTitle from "../../../components/header/HeaderTitle";
import ShowNewSolutionsShortList from "../../../components/VAR/ShowNewSolutionsShortList";
import VARSolutionItem from "../../../components/VAR/VARSolutionItem";
import { AuthContext } from "../../../navigation";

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

                    <ShowNewSolutionsShortList livres={isLivre} epreuves={!isLivre}/>

                    {(solutions && solutions.length > 0) && 
                        <View style={{flexDirection: "column", width: "100%", alignItems: "center"}}>
                            <Text style={{...styles.consigne, fontSize: 18, fontFamily: "OpenSansBoldItalic", alignSelf: "flex-start", marginTop: 40, marginBottom: 10, paddingHorizontal: 10}}>
                                Zoom sur quelques solutions d'élèves :
                            </Text>
                            <Image source={require("../../../../assets/VAR.png")} style={{width:200, height:200}} resizeMode="contain"/>
                            <FlatList style={{width: "100%"}}
                                data={solutions}
                                renderItem={renderSolutions}
                                keyExtractor={(item) => item.id}
                            /> 
                            {(previousPage || nextPage) ? (
                                <View style={styles.pagination}>
                                {previousPage ? (
                                <TouchableOpacity onPress={() => {setIsLoading(true); requestPaginatedVarSolutions(previousPage);}} style={styles.btnPagination}>
                                    <Ionicons name='chevron-back-outline' color='gray' size={20}/><Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}> Précedent</Text>
                                </TouchableOpacity> ) : <View></View>}
                                {nextPage ? (
                                <TouchableOpacity onPress={() => {setIsLoading(true); requestPaginatedVarSolutions(nextPage);}} style={styles.btnPagination}>
                                    <Text style={{fontFamily: "OpenSansRegular", fontSize: 18}}>Suivant </Text><Ionicons name='chevron-forward-outline' color='gray' size={20}/>
                                </TouchableOpacity> ) : <View></View>}
                                </View> ) : ''} 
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
  consigne: {
    fontSize: 16,
    //fontStyle: "italic",
    textAlign: "center",
    color: 'blue',
  }
});