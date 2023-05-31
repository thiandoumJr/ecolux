import {React, useState, useEffect} from "react"
import {View, TouchableOpacity, Button, StyleSheet, Text, Alert} from "react-native"
import Ionicons from '@expo/vector-icons/Ionicons';
import {blue, gray, API_SERVER} from "../../../assets/constants"
import * as WebBrowser from 'expo-web-browser';


/* <> </> */
const FinanceScreen = () => {
    const minAmount = 200, maxAmount = 3000000;

    //Rule: Don't use Hooks or Call set inside another block level than function component block level  
    const [money, setMoney] = useState(0);
    const [maxAmountErrorMessage, setMaxAmountErrorMessage] = useState("");

    useEffect(() => {
        if(money > maxAmount) {
            setMaxAmountErrorMessage("limite depassée: 3 000 000 FCFA");
        }else{
            setMaxAmountErrorMessage("")
        }
    }, [money]

    );

    const formatMoney = (mon) => {
        //goal: 1000000 -> 1 000 000
        let currencyFormat = "";
        let sum = mon.toString();
        if (sum.length > 3) {
            let i=0;
            for(i=sum.length -3; i >=0; i=i-3){
                currencyFormat = " " + sum.substr(i,3).concat(currencyFormat);
            }
            if(i!=-3){
                currencyFormat = " " + sum.substr(0,i+3).concat(currencyFormat);
            }
            return currencyFormat.slice(1, currencyFormat.length);
        }else{
            return sum;
        }
    }

    const sendMoney = (action) => {
        if (!isGoodMoney(action)) {
            //Not Good Money
            showAlert('Oups', "Il y a un petit souci avec le montant indiqué !");
        }else{
            // Is a good Money
            console.log(Number(money) +" is Good Money!");
            //call API
            usePaydunya(Number(money));
        }
    }
    
    const isGoodMoney = (action) => {
        if (!((!isNaN(Number(money))) && (action=="pay"?((Number(money) >= minAmount) && (Number(money) <= maxAmount)): (Number(money) >= 0)))) {
            //Not Good Money
            return false;
        }else{
            return true;
        }
    }

    const showAlert = (title, message) => 
     Alert.alert(title, message, [
        /*{
          text: 'Annuler',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },*/
        {text: 'OK', onPress: () => console.log('OK Pressed')},
      ]);

    const usePaydunya = async(sum) => {
        let myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");
        //myHeaders.append("Authorization", "Token " + token);
        fetch(API_SERVER + "/paydunya/PAYviaPAR/", {
            method: "POST",
            headers: myHeaders,
            body: JSON.stringify({
                'total_amount': sum
            })
        })
        .then((response) => { 
            return response.json();})
        .then((result) => {
            console.log(result);
            if(result.response_text && result.response_text.includes("http")){
                return WebBrowser.openBrowserAsync(result.response_text);
            }else{
                console.log("unattempted result");
            }
        })
        .then((res2) => { (res2) ? setTimeout(()=>setMoney(0), 2000) : showAlert('Annulation', "Envoie annulé !");})
        .catch((error)=>{
            console.log(error);
            showAlert('Annulation', "Envoie annulé !");
        });
    }


    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Ionicons name="cash" color="green" size={35}/>
                <Text style={{fontSize: 20, fontWeight: "bold"}}>  Soutenir financièrement</Text>
            </View>
            <View style={styles.panel}>
                <Text style={{fontSize: 16}}>Votre soutien permettra à Ecolux: {"\n"}de payer ses charges de fonctionnement, {"\n"}d’améliorer ses services à la communauté, {"\n"}de soutenir ses créateurs et leurs autres projets.</Text> 
                <View style={styles.panelContent}>
                    <TouchableOpacity onPress={() => {setMoney(0)}}>
                        <Ionicons name="refresh-outline" color="black" size={25}/>
                    </TouchableOpacity> 
                    <Text style={{ fontWeight:"bold", fontSize: 15, borderWidth: 1, backgroundColor: 'white', width: "45%", height: 40, borderRadius: 10, marginHorizontal: 10, paddingVertical: 10, paddingHorizontal: 10}}>{formatMoney(money) + " FCFA"}</Text>
                    <Button
                        onPress={()=>{sendMoney("pay")}}
                        title="Envoyer"
                        color={blue}
                    />
                </View>
                <Text style={{fontSize: 15, color:"red"}}>{maxAmountErrorMessage}</Text>
            </View>
            <View style={styles.buttonGroup}>
                    <Button onPress={()=>{isGoodMoney("add") && setMoney(Number(money) + 200)}} title="200 FCFA" color="gray"/>
                    <Button onPress={()=>{isGoodMoney("add") && setMoney(Number(money) + 500)}} title="500 FCFA" color="gray"/>
                    <Button onPress={()=>{isGoodMoney("add") && setMoney(Number(money) + 1000)}} title="1000 FCFA" color="gray"/>
                    <Button onPress={()=>{isGoodMoney("add") && setMoney(Number(money) + 5000)}} title="5000 FCFA" color="gray"/>
            </View>
            <View style={styles.buttonGroup}>
                    <Button onPress={()=>{isGoodMoney("add") && setMoney(Number(money) + 10000)}} title="10 000 FCFA" color="gray"/>
                    <Button onPress={()=>{isGoodMoney("add") && setMoney(Number(money) + 100000)}} title="100 000 FCFA" color="gray"/>
                    <Button onPress={()=>{isGoodMoney("add") && setMoney(Number(money) + 1000000)}} title="1 000 000 FCFA" color="gray"/>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        alignItems: "center"
    },
    header:{
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
        marginBottom: 20
        
    },
    panel:{
        backgroundColor: gray,
        borderWidth: 1,
        borderRadius: 10,
        alignItems: "center",
        width: "95%",
        paddingVertical: 15,
        paddingHorizontal: 10,
        marginBottom: 10
    },
    panelContent:{
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 10
    },
    buttonGroup:{
        flexDirection: "row",
        marginBottom: 10,
        width: "95%",
        justifyContent: "space-around"
    }
});

export default FinanceScreen;
