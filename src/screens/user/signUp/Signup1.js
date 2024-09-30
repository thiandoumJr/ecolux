import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity, ActivityIndicator
} from "react-native";
import { API_SERVER, gray, green, delayBetweenTwoPrincipalesInfosUpdates, lightBlue } from "../../../../assets/constants";
import FormInscription from "../../../components/form/FormInscription";
import { generateCode } from "../../../navigation/algos";


/* <> </> */
const SignUp1Screen = ({navigation}) => {

  const [isLoading, setIsLoading] = useState(false);

  //Rule: Don't use Hooks or Call set inside another block level than function component block level  
  const [form1, setForm1] = useState({
    prenom: "",
    nom: "",
    email: "",
    pays: null,
    phoneNumber: "",
    selectedStatus: null,
    selectedNiveaux: null,
    codeForEmailCheck: "",
  });


  const [form1Error, setForm1Error] = useState({
    prenomError: false,
    nomError: false,
    emailError: false,
    paysError: false,
    phoneNumberError: false,
    statusError: false,
    niveauError: false,
  });

  const [form1ErrorMessage, setForm1ErrorMessage] = useState({
    prenomErrorMessage: "",
    nomErrorMessage: "",
    emailErrorMessage: "",
    paysErrorMessage: "",
    phoneNumberErrorMessage: "",
    statusErrorMessage: "",
    niveauErrorMessage: "",
  });


  const [hasRelated, setHasRelated] = useState({
    hasRelatedNiveaux: false,
  });

  const checkEmailExistence = async (email) => {
    fetch(API_SERVER + '/api/utilisateurs/exists/' + email)
    .then((response) => response.json())
    .then((response) => {
      response = JSON.parse(response);
      //console.log(response); 
      if(response){
        if(response["userExists"] == true){
          setForm1Error((f) => {let obj = {...f, emailError: true}; return obj;});
          setForm1ErrorMessage((f) => {let obj = {...f, emailErrorMessage: 'Un compte est déjà associé à ce email!'}; return obj;});
          console.log('Email already exists!');
        }else{
          setForm1Error((f) => {let obj = {...f, emailError: false}; return obj;});
          setForm1ErrorMessage((f) => {let obj = {...f, emailErrorMessage: ''}; return obj;});
          console.log('Total Success!');
          navigation.navigate('sign_up_2',{form1: {...form1, codeForEmailCheck: generateCode(6), email: email, prenom: form1.prenom.trim(), nom: form1.nom.trim(), phoneNumber: form1.pays.indicatif.trim() + form1.phoneNumber.replace(/\s/g,""), selectedNiveau: (form1.selectedNiveaux && form1.selectedNiveaux.length>0) ? form1.selectedNiveaux[form1.selectedNiveaux.length - 1] : null}});
        }
      }
    })
    .catch((error) => console.log(error))
    .finally(() => setIsLoading(false));
  }
  

  const validateFormBeforeSendingIt = () => {
    let prenomErr, prenomMess;
    if(form1.prenom){
      if(form1.prenom.trim().length == 0){
        prenomErr = true;
        prenomMess = "Veuillez bien renseigner votre prénom!";        
      }else{
        prenomErr = false;
        prenomMess = "";  
      }
    }else{
      prenomErr = true;
      prenomMess = "Veuillez bien renseigner votre prénom!";  
    }
    setForm1Error((f) => {let obj = {...f, prenomError: prenomErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, prenomErrorMessage: prenomMess}; return obj;});

    
    let nomErr, nomMess;
    if(form1.nom){
      if(form1.nom.trim().length == 0){
        nomErr = true;
        nomMess = "Veuillez bien renseigner votre nom!"; 
      }else{
        nomErr = false;
        nomMess = "";
      }
    }else{
      nomErr = true;
      nomMess = "Veuillez bien renseigner votre nom!";
    }
    setForm1Error((f) => {let obj = {...f, nomError: nomErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, nomErrorMessage: nomMess}; return obj;});


    let emailErr, emailMess;
    if(form1.email){
      if(form1.email.trim().length == 0){
        emailErr = true;
        emailMess = "Veuillez bien renseigner votre email!"; 
      }else{
        if(!form1.email.trim().match(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/)){
          emailErr = true;
          emailMess = "Veuillez renseigner une bonne adresse email!"; 
        }else{
          emailErr = false;
          emailMess = ""; 
        }
      }
    }else{
      emailErr = true;
      emailMess = "Veuillez bien renseigner votre email!"; 
    }
    setForm1Error((f) => {let obj = {...f, emailError: emailErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, emailErrorMessage: emailMess}; return obj;});

    let paysErr, paysMess;
    if (form1.pays && form1.pays.indicatif) {
      paysErr = false;
      paysMess = "";
    } else {
      paysErr = true;
      paysMess = "Veuillez sélectionner votre pays d'étude!";
    }
    setForm1Error((f) => {let obj = {...f, paysError: paysErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, paysErrorMessage: paysMess}; return obj;});



/*  let phoneNumberErr, phoneNumberMess;
    if(form1.phoneNumber){
      if(form1.phoneNumber.trim().length == 0){
        phoneNumberErr = true;
        phoneNumberMess = "Veuillez bien renseigner votre numéro!"; 
      }else{
        phoneNumberErr = false
        phoneNumberMess = "";
      }
    }else{
      phoneNumberErr = true;
      phoneNumberMess = "Veuillez bien renseigner votre numéro!";
    }

    if(form1.pays && form1.pays.indicatif){
      if(form1.pays.indicatif.trim().length == 0){
        phoneNumberErr = true;
        phoneNumberMess = "Veuillez bien renseigner l'indicatif de votre téléphone!"; 
      }
    }else{
      phoneNumberErr = true;
      phoneNumberMess = "Veuillez bien renseigner l'indicatif de votre téléphone!";
    }
    setForm1Error((f) => {let obj = {...f, phoneNumberError: phoneNumberErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: phoneNumberMess}; return obj;});


    let phone = form1.phoneNumber.replace(/\s/g,"");
    if(!phoneNumberErr){
      let regex = new RegExp("[0-9]{" + form1.pays.tel + "}");
      if((phone.length != form1.pays.tel) || (!phone.match(regex))){
        phoneNumberErr = true;
        phoneNumberMess = "Veuillez renseigner un bon numéro!"
        setForm1Error((f) => {let obj = {...f, phoneNumberError: phoneNumberErr}; return obj;});
        setForm1ErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: phoneNumberMess}; return obj;});
      }
    } */

    let statusErr, statusMess;
    if(form1.selectedStatus){
      if(form1.selectedStatus.id == 0){
        statusErr = true;
        statusMess = "Veuillez renseigner votre statut!";
      }else{
        statusErr = false;
        statusMess = "";
      }
    }else{
      statusErr = true;
      statusMess = "Veuillez renseigner votre statut!"; 
    }
    setForm1Error((f) => {let obj = {...f, statusError: statusErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, statusErrorMessage: statusMess}; return obj;});


    let niveauErr, niveauMess;
    if (hasRelated.hasRelatedNiveaux) {
      if (form1.selectedNiveaux && form1.selectedNiveaux.length > 0) {
        let lastSelection = form1.selectedNiveaux[form1.selectedNiveaux.length - 1];
        if (!lastSelection || (lastSelection.sous_niveaux && lastSelection.sous_niveaux.length > 0)) {
          niveauErr = true;
          niveauMess = "Veuillez continuer à indiquer votre niveau!";
        } else {
          niveauErr = false;
          niveauMess = "";
        }
      } else {
        niveauErr = true;
        niveauMess = "Veuillez indiquer votre niveau!";
      }
    } else {
      niveauErr = false;
      niveauMess = "";
    }
    setForm1Error((f) => {let obj = {...f, niveauError: niveauErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, niveauErrorMessage: niveauMess}; return obj;});


    if(!(nomErr || prenomErr || emailErr || paysErr || statusErr || niveauErr)){
      return true;
    }else{
      return false;
    }
  }   

  const handlePart1Signup = () => {
    if(validateFormBeforeSendingIt()){ 
      console.log('Correct Form!');
      checkEmailExistence(form1.email.trim().toLowerCase());
    }else{
      console.log('Wait! Incorrect Form!');
      setIsLoading(false);
    }
  }
   


  return (
    <ScrollView>
    <View style={styles.container}>
      <View style={{width: '100%'}}>
        <Text style={styles.header}>Inscription</Text>
        <Text style={styles.texte}>Les infos que vous soumettez à l'inscription ne seront pas modifiables pendant <Text style={{fontWeight: "bold",}}>{delayBetweenTwoPrincipalesInfosUpdates} mois</Text>. Veuillez bien vérifier avant de soumettre.
        </Text>
      </View>
      <FormInscription navigation={navigation} 
                    form1={form1} setForm1={setForm1} 
                    form1Error={form1Error} setForm1Error={setForm1Error} 
                    form1ErrorMessage={form1ErrorMessage} setForm1ErrorMessage={setForm1ErrorMessage}
                    hasRelated={hasRelated} setHasRelated={setHasRelated}   
      />

      {isLoading ? 
            <ActivityIndicator style={{ alignSelf: 'center', marginTop: styles.btn.marginTop, marginBottom: styles.btn.marginBottom}} />
        :
        <TouchableOpacity style={{...styles.btn}} onPress={() => {setIsLoading(true); handlePart1Signup()}}>
            <Text style={styles.btnText}>m'inscrire</Text>
        </TouchableOpacity>
      }
      
    </View>
    </ScrollView>
  )
}

export default SignUp1Screen;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: lightBlue,
    width: '94%',
    borderRadius: 10,
    marginHorizontal: '3%',
    marginVertical: 30,
    paddingHorizontal: '2%',
    paddingTop: 20,
    alignItems: 'center',
    borderWidth: 1
  },
  header: {
    fontWeight: "bold",
    fontSize: 25,
    alignSelf: 'center'
  },
  texte: {
    
    fontSize: 18
  },
  btn:{
    width: '30%',
    height: 40,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: green,
    marginTop: 40,
    marginBottom: 20
  },
   btnText:{
    
    fontSize: 18,
    color: 'black'
  }

});