//import liraries
import React, { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Text,
  View, ScrollView, Alert
} from "react-native";
import HeaderCorr from "../../../../components/header/HeaderCorr";
import Step from "../../../../components/other/Step";
import MyModal from "../../../../components/other/MyModal";
import { API_SERVER, blue, gray, green } from "../../../../../assets/constants";

// create a component
const Solution2 = ({ route, navigation }) => {
  const { livre, chapitre, exo } = route.params;
  const [formQuestions, setFormQuestions] = useState(
    {
      nbQuestions: 3,
      numerosQuestions: [],
      linesToRender: []
    }
  );

  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    defineLinesToRender();
  }, []);

  const defineLinesToRender = () => {
    setFormQuestions((f) => {
      let initialSet = [], toRender = [];
      for(let i=0; i<f.nbQuestions; i++){
        initialSet.push(null);
        toRender.push(
          <View style={styles.line}>
            <Text style={{...styles.firstColumn, ...styles.texte}}>Question n°</Text>
            <View style={{...styles.questionPart, ...styles.secondColumn}}>
              <TextInput style={styles.questionInput} onChangeText={(newValue, index) => {updateNumerosQuestions(newValue, i)}} value={initialSet[i]}/>
            </View>
          </View>
        );
      }
      return {...f, numerosQuestions: [...initialSet], linesToRender: [...toRender]}
    });
  }

  const updateNumerosQuestions = (value, key)  => {
    setFormQuestions((f) => {
      let set1 = [], set2 = [];
      for(let i=0; i<key; i++){
        set1[i] = f.numerosQuestions[i];
        set2[i] = f.linesToRender[i];
      }
      set1[key] = value.replaceAll(" ", "");
      set2[key] = (
          <View style={styles.line}>
            <Text style={{...styles.firstColumn, ...styles.texte}}>Question n°</Text>
            <View style={{...styles.questionPart, ...styles.secondColumn}}>
              <TextInput style={styles.questionInput} onChangeText={(newValue, index) => {updateNumerosQuestions(newValue, key)}} value={value.replaceAll(" ", "")}/>
            </View>
          </View>
      );
      for(let i=key+1; i<f.numerosQuestions.length; i++){
        set1[i] = f.numerosQuestions[i];
        set2[i] = f.linesToRender[i];
      }
      return {...f, numerosQuestions: [...set1], linesToRender: [...set2]}

    });

    if(error) {
      setError(false);
      setErrorMessage("");
    }

  }



  const addLine = () => {
    setFormQuestions((f) => {
      return {...f, nbQuestions: Number(f.nbQuestions) + 1, numerosQuestions: [...(f.numerosQuestions), null]
      , linesToRender: [...(f.linesToRender), (
          <View style={styles.line}>
            <Text style={{...styles.firstColumn, ...styles.texte}}>Question n°</Text>
            <View style={{...styles.questionPart, ...styles.secondColumn}}>
              <TextInput style={styles.questionInput} onChangeText={(newValue, index) => {updateNumerosQuestions(newValue, f.nbQuestions)}} value={null}/>
            </View>
          </View>
      )]}
    });
    if(error) {
      setError(false);
      setErrorMessage("");
    }
  }


  const deleteLine = () => {
    setFormQuestions((f) => {
      if(f.nbQuestions > 0) {
        let set1 = [], set2 = [];
        for(let i=0; i<Number(f.nbQuestions) -1; i++){
          set1[i] = f.numerosQuestions[i];
          set2[i] = f.linesToRender[i];
        }
        return {...f, nbQuestions: Number(f.nbQuestions) - 1, numerosQuestions: [...set1], linesToRender:[...set2]}
      }
      return {...f}
    });
    if(error) {
      setError(false);
      setErrorMessage("");
    }
  }


  const correctFormat = (numeroQuestion) => {
    if(numeroQuestion == null){
      return false;
    }
    const pattern = /^(([0-9]+)|([a-z])|([A-Z]))(\.(([0-9]+)|([a-z])|([A-Z])))*$/
    console.log(numeroQuestion);
    console.log(pattern.exec(numeroQuestion));
    return pattern.test(numeroQuestion);
  }

  const typeSymbol = (symb) => {
    const pattern1 = /^([0-9]*)$/
    if(pattern1.test(symb)){
      return 1;
    }

    const pattern2 = /^([A-Z])$/
    if(pattern2.test(symb)){
      return 2;
    }

    const pattern3 = /^([a-z])$/
    if(pattern3.test(symb)){
      return 3;
    }

    return -1;
  }

  const alphabet = [];
    alphabet[0] = 'A';
    alphabet[1] = 'B';
    alphabet[2] = 'C';
    alphabet[3] = 'D';
    alphabet[4] = 'E';
    alphabet[5] = 'F';
    alphabet[6] = 'G';
    alphabet[7] = 'H';
    alphabet[8] = 'I'; 
    alphabet[9] = 'J';
    alphabet[10] = 'K';
    alphabet[11] = 'L';
    alphabet[12] = 'M';
    alphabet[13] = 'N';
    alphabet[14] = 'O';
    alphabet[15] = 'P';
    alphabet[16] = 'Q';
    alphabet[17] = 'R';
    alphabet[18] = 'S';
    alphabet[19] = 'T';
    alphabet[20] = 'U';
    alphabet[21] = 'V';
    alphabet[22] = 'W';
    alphabet[23] = 'X';
    alphabet[24] = 'Y';
    alphabet[25] = 'Z';

    const MAX_INT_NUM = 27;

  const adjacent = (symb1, symb2) => {
    const categorie1 = typeSymbol(symb1);
    const categorie2 = typeSymbol(symb2);

    if(categorie1 != categorie2){
      return false;
    }

    if (categorie1 == 1){
      if (Number(symb1) && Number(symb2) && ((Number(symb1) +1) == Number(symb2))){
        if (Number(symb2)<=MAX_INT_NUM){
          return true;
        }else{
          return false;
        }
      }
    }else if(categorie1 == 2) {
      let index1 = alphabet.indexOf(symb1.toUpperCase());
      if((index1 != -1) && (alphabet[index1 + 1] == symb2.toUpperCase())){
        return true;
      }else{
        false;
      }
    }else if(categorie1 == 3) {
      let index1 = alphabet.indexOf(symb1.toLowerCase());
      if((index1 != -1) && (alphabet[index1 + 1] == symb2.toLowerCase())){
        return true;
      }else{
        false;
      }
    }else{
      return false;
    }
  }

  const initialized = (tab) => {
    for(let i=0; i<tab.length; i++){
      let categorie = typeSymbol(tab[i].trim());
      if(categorie == 1 && (Number(tab[i].trim())!=1)){
        return false;
      }else if(categorie == 2 && (tab[i].trim()!="A")){
        return false;
      }else if(categorie == 3 && (tab[i].trim()!="a")){
        return false;
      }
    }
    return true;
  }

  const authorized = (symb) => {
      let categorie = typeSymbol(symb.trim());
      if(categorie == 1 && (Number(symb.trim()) > MAX_INT_NUM)){
        return false;
      }else if(categorie == -1){
        return false;
      }
      return true;
  }

  const minSymbol = (symb) => {
    let categorie = typeSymbol(symb.trim());
    if(categorie == 1){
        return '1';
    }else if(categorie == 2){
        return 'A';
    }else if(categorie == 3){
      return 'a';
    }
    return '';
  }

  const maxSymbol = (symb) => {
    let categorie = typeSymbol(symb.trim());
    if(categorie == 1){
        return MAX_INT_NUM.toString();
    }else if(categorie == 2){
        return 'Z';
    }else if(categorie == 3){
      return 'z';
    }
    return '';
  }



  const detectNumerotationError = (numerosQuestions) => {
    if(initialized(numerosQuestions[0].split("."))){
      for(let i=1; i<numerosQuestions.length; i++){
        let courant = numerosQuestions[i].split(".");
        let precedent = numerosQuestions[i-1].split(".");

        for(let j=0; j<courant.length; j++){
          let symbCourant = courant[j].trim();
          if(j < precedent.length - 1){
            let symbPrecedent = precedent[j].trim();
            if(symbCourant == symbPrecedent){
              continue;
            }else{
              if ((typeSymbol(symbCourant) != -1) && (typeSymbol(symbCourant) == typeSymbol(symbPrecedent)) 
              && adjacent(symbPrecedent, symbCourant) && initialized(courant.slice(j+1, courant.length))){
                break;
              }else{
                return i;
              }
            }
          }else if(j == precedent.length -1){
            let symbPrecedent = precedent[j].trim();
            if ((typeSymbol(symbCourant) != -1) && (typeSymbol(symbCourant) == typeSymbol(symbPrecedent)) 
              && adjacent(symbPrecedent, symbCourant) && initialized(courant.slice(j+1, courant.length))){
                break;
            }else{
                return i;
            }
          }else {
                return i;
          }
        }
      }                                                                                                                                                                                           
    }
    else{
      return 0;
    }
    return -1;
  }



  const validateFormBeforeSendingIt = () => {

    let err=false, errMess="";
    if(formQuestions.nbQuestions == 0){
      err = true; 
      errMess = "Veuillez ajouter les numéros de questions!";
    }else{
      setFormQuestions((f) => {
        let set = [], set2 = [];
        for(let i=0; i<f.nbQuestions; i++){
          if(f.numerosQuestions[i] != null){
            let val = f.numerosQuestions[i].trim();
            if((val.length > 1) && (val.charAt(val.length - 1) == '.')){
              val = val.slice(0, val.length -1);
              val = val.trimEnd();
            }
            set[i] = val;
          }else{
            set[i] = null;
          }
          //coloration rouge des champs à erreurs
          if(!correctFormat(set[i])){
            if(set[i]==null){
              err = true; 
              errMess = "Certaines cases sont vides! Enlevez-les ou remplissez-les!";
            }else{
              err = true; 
              errMess = "Format de numérotation incorrect! Inspirez-vous de l'exemple: le point (.) est utilisé comme séparateur.";
            }
            
            set2[i] = (
              <View style={styles.line}>
                <Text style={{...styles.firstColumn, ...styles.texte, color: 'red'}}>Question n°</Text>
                <View style={{...styles.questionPart, ...styles.secondColumn}}>
                  <TextInput style={{...styles.questionInput, color: 'red', borderColor: 'red'}} onChangeText={(newValue, index) => {updateNumerosQuestions(newValue, i)}} value={f.numerosQuestions[i]}/>
                </View>
              </View>
            );
          }else{
            set2[i] = f.linesToRender[i];
          }
        }
        return {...f, linesToRender: [...set2]}
      });
    }

    if(!err){
        setFormQuestions((f) => {
          let indexError = detectNumerotationError(f.numerosQuestions);
          if(indexError != -1){
            let set = [];
            for(let i=0; i<indexError; i++){
                set[i] = f.linesToRender[i];
            }
            set[indexError] = (
              <View style={styles.line}>
                <Text style={{...styles.firstColumn, ...styles.texte, color: 'red'}}>Question n°</Text>
                <View style={{...styles.questionPart, ...styles.secondColumn}}>
                  <TextInput style={{...styles.questionInput, color: 'red', borderColor: 'red'}} onChangeText={(newValue, index) => {updateNumerosQuestions(newValue, indexError)}} value={f.numerosQuestions[indexError]}/>
                </View>
              </View>
            );
            for(let i=indexError+1; i<f.nbQuestions; i++){
              set[i] = f.linesToRender[i];
            }
            if(indexError == 0){
              err = true; 
              errMess = "Numérotation de départ incorrecte.";  
            }else{
              err = true; 
              errMess = "Numérotation pas bien ordonnée par rapport à la précédente.";
            }
            return {...f, linesToRender: [...set]}
          }
          return {...f}
      });
   }
    
    setError(err);
    setErrorMessage(errMess);

    if(!err){
      return true;
    }else{
      return false;
    }
  }

  const askConfirmation = () => {
    Alert.alert('Confirmation', 'Confirmez-vous les numéros de questions?', [
      /*{
        text: 'Annuler',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },*/
      {text: 'Oui', onPress: () => handlePart2Propos()},
      {text: 'Non', onPress: () => {}},
    ]);
  }

  const handlePart2Propos = () => {
    if(validateFormBeforeSendingIt()){
      console.log('Correct Form!');
      navigation.navigate('sol3', {livre: livre, chapitre: chapitre, exo: exo, formQuestions: formQuestions});
    }else{
      console.log('Wait! Incorrect Form!');
    }
  }

  const askConfirmation2 = () => {
    Alert.alert('Confirmation', "Confirmez-vous qu'il n'y a pas de numéro de question pour cet exo?", [
      /*{
        text: 'Annuler',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },*/
      {text: 'Oui', onPress: () => navigation.navigate('sol3', {livre: livre, chapitre: chapitre, exo: exo, formQuestions: null})},
      {text: 'Non', onPress: () => {}},
    ]);
  }


  const MyModalContent =  
    (   <View style={{flexDirection: 'column'}}>
          <Text style={{alignSelf: "center", marginTop: 10, marginBottom: 20}}>Liste de numéros de questions d'exo</Text>
          <View style={{flexDirection: 'row'}}>
                <View style={{flexDirection: 'column', width: '33%', alignItems: "center", borderLeftWidth: 1}}>
                    <Text style={{fontWeight: "bold"}}>Exemple 1</Text>
                    <Text>1</Text>
                    <Text>2.1</Text>
                    <Text>2.2</Text>
                    <Text>2.3</Text>
                    <Text>3</Text>
                    <Text>4.1</Text>
                    <Text>4.2</Text>
                </View>
                <View style={{flexDirection: 'column', width: '33%', alignItems: "center", borderLeftWidth: 1}}>
                    <Text style={{fontWeight: "bold"}}>Exemple 2</Text>
                    <Text>1.a</Text>
                    <Text>1.b</Text>
                    <Text>1.c</Text>
                    <Text>2</Text>
                    <Text>3</Text>
                    <Text>4.a</Text>
                    <Text>4.b</Text>
                </View>
                <View style={{flexDirection: 'column', width: '33%', alignItems: "center", borderLeftWidth: 1, borderRightWidth: 1}}>
                    <Text style={{fontWeight: "bold"}}>Exemple 3</Text>
                    <Text>1.1.1</Text>
                    <Text>1.1.2</Text>
                    <Text>1.2</Text>
                    <Text>1.3</Text>
                    <Text>2.1</Text>
                    <Text>2.2</Text>
                    <Text>3</Text>
                </View>
        </View>
      </View>
    );

  return (
    <View>
        {(!modalVisible) ?
        (
        <View>
          <HeaderCorr livre={livre} navigation={navigation}/>
          <ScrollView>
            <Step title={"Etape 1"} backward={()=>navigation.goBack()} forward={() => askConfirmation()}/> 
            <View style={styles.container}>
              <Text style={styles.header2}>
                Les numéros de questions
              </Text>
              <Text style={styles.texte}>
                Lister exhaustivement les numéros de questions de l’<Text style={{ fontWeight: "700" }}>exo {exo.numero}</Text> du <Text style={{ fontWeight: "700" }}>chapitre {chapitre.numero}</Text> dans l'ordre:
              </Text>
              <TouchableOpacity
                onPress={() => setModalVisible(true)}>
                <Text
                  style={{
                    fontSize: 16,
                    alignSelf: "center",
                    textDecorationLine:  'underline',
                    color: 'blue',
                  }}>
                  Voir exemple
                </Text>
              </TouchableOpacity>

              {formQuestions.linesToRender}
              <View style={{...styles.line, justifyContent: "center"}}>
                  <TouchableOpacity onPress={() => addLine()}>
                    <Ionicons name='add-circle-outline' color='gray' size={35}/> 
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => deleteLine()}>
                    <Ionicons name='remove-circle-outline' color='gray' size={35}/> 
                  </TouchableOpacity>
              </View>
              {error?(<Text style={styles.error}>{errorMessage}</Text>):''}

              <TouchableOpacity style={{...styles.btn, backgroundColor: blue}} onPress={() => askConfirmation()}>
                <Text style={styles.btnText}>Suivant</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => askConfirmation2()}>
                <Text
                  style={{
                    fontSize: 16,
                    alignSelf: "center",
                    textDecorationLine:  'underline',
                    color: 'blue',
                    marginBottom: 50
                  }}>
                  Exo sans n° Question?
                </Text>
              </TouchableOpacity>
              
            </View> 
          </ScrollView>
        </View>
        ):
        (
          <MyModal modalVisible={modalVisible} setModalVisible={setModalVisible} content={MyModalContent}/> 
        )
      }
    </View>
  );
}

export default Solution2;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: gray,
    width: '94%',
    borderRadius: 10,
    marginHorizontal: '3%',
    marginTop: 30,
    marginBottom: 250,
    paddingHorizontal: '2%',
    paddingTop: 10,
    alignItems: 'center',
    borderWidth: 1
  },
  header: {
    fontWeight: 'bold',
    fontSize: 22,
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginVertical: 10,
  },
  header2: {
    fontWeight: 'bold',
    fontSize: 21,
  },
  texte: {
    fontSize: 18
  },
  smallTexte: {
    fontSize: 16
  },
  btn:{
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: green,
    marginTop: 40,
    marginBottom: 20,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
   btnText:{
    fontSize: 18,
    color: 'black'
  },
  section: {
    marginTop: 20,
    width: '100%'
  },
  sectionHeader:{
    fontSize: 20
  },
  sectionField: {
    width: '100%',
    height: 40,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10
  },
  error: {
    fontSize: 14,
    color: 'red'
  },
  line: {
    flexDirection: "row", 
    alignItems: "center",
    marginTop: 10,
  }, 
  firstColumn: {
    width: "49%",
  }, 
  secondColumn: {
    width: "49%",
    marginLeft: "2%"
  },
  questionPart: {
    flexDirection: "row",
    alignItems: "center"
  },
  questionInput: {
    width: 100,
    height: 40,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10,
    marginRight: 10,
  }
});
