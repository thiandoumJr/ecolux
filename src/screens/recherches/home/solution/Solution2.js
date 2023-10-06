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
      set1[key] = value;
      set2[key] = (
          <View style={styles.line}>
            <Text style={{...styles.firstColumn, ...styles.texte}}>Question n°</Text>
            <View style={{...styles.questionPart, ...styles.secondColumn}}>
              <TextInput style={styles.questionInput} onChangeText={(newValue, index) => {updateNumerosQuestions(newValue, key)}} value={value}/>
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
    const pattern = /^((([0-9]*)|([a-zA-Z])|([iIvVxX]{1,4}))+)((\.(([0-9]*)|([a-zA-Z])|([iIvVxX]{1,4})))*)$/
    console.log(numeroQuestion);
    console.log(pattern.exec(numeroQuestion));
    return pattern.test(numeroQuestion);
  }

  const validateFormBeforeSendingIt = () => {

    let err=false, errMess="";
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
          err = true; 
          errMess = "Veuillez vous référer à l'exemple par rapport au format de numérotation!";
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
      //submitBook();
    }else{
      console.log('Wait! Incorrect Form!');
    }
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
            <Step title={"Etape 1"} backward={()=>navigation.goBack()} forward={() => console.log('okay')}/> 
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
                <Text style={styles.btnText}>
                  suivant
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
    justifyContent: 'space-around',
    alignItems: 'center',
    alignSelf: 'center',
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
