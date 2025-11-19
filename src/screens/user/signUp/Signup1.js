import { Ionicons } from "@expo/vector-icons";
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { API_SERVER, blue, delayBetweenTwoPrincipalesInfosUpdates, lightBlue, statusRank } from "../../../../assets/constants";
import FormInscription from "../../../components/form/FormInscription";
import { AuthContext } from "../../../navigation";
import { generateCode } from "../../../navigation/algos";


/* <> </> */
const SignUp1Screen = ({navigation}) => {

  const {globalData, setGlobalData} = useContext(AuthContext);

  const similarColorToBackgroundImage = globalData?.globalDataObject?.similar_color_to_background_image || "white";
  const fontColorOnBackgroundColor = globalData?.globalDataObject?.font_color_on_background_color || "black";
  const fontColorOnBackgroundImage = globalData?.globalDataObject?.font_color_on_background_image || "black";
  const backgroundColorOnBackgroundImage = globalData?.globalDataObject?.background_color_on_background_image || lightBlue;
  const fontColorOnBackgroundImage2 = globalData?.globalDataObject?.font_color_on_background_image_2 || fontColorOnBackgroundImage;
  const fontColorOnBackgroundImage3 = globalData?.globalDataObject?.font_color_on_background_image_3 || fontColorOnBackgroundImage2;
  const fontColorOnBackgroundColor2 = globalData?.globalDataObject?.font_color_on_background_color_2 || fontColorOnBackgroundColor;
  const fontColorOnBackgroundColor3 = globalData?.globalDataObject?.font_color_on_background_color_3 || fontColorOnBackgroundColor2;
  const backgroundColorOnBackgroundImage2 = globalData?.globalDataObject?.background_color_on_background_image_2 || backgroundColorOnBackgroundImage;
  const backgroundColorOnBackgroundImage3 = globalData?.globalDataObject?.background_color_on_background_image_3 || backgroundColorOnBackgroundImage2;


  const [isLoading, setIsLoading] = useState(false);

  //Rule: Don't use Hooks or Call set inside another block level than function component block level  
  const [form1, setForm1] = useState({
    prenom: "",
    nom: "",
    email: "",
    pays: null,
    phoneNumber: "",
    selectedStatus: null,
    selectedTypeEnseignement: 0,
    typeEnseignementToRender: [],
    matieresToRender: [],
    selectedMatieres: [],
    niveauxToRender: [],
    selectedNiveaux: [],
    boxIds: [],
    boxTabsToRender: [],
    allTouchedObjs: [],
    codeForEmailCheck: "",
  });

  const [form1Error, setForm1Error] = useState({
    prenomError: false,
    nomError: false,
    emailError: false,
    paysError: false,
    phoneNumberError: false,
    statusError: false,
    typeEnseignementError: false,
    niveauError: false,
    matiereError: false,
  });

  const [form1ErrorMessage, setForm1ErrorMessage] = useState({
    prenomErrorMessage: "",
    nomErrorMessage: "",
    emailErrorMessage: "",
    paysErrorMessage: "",
    phoneNumberErrorMessage: "",
    statusErrorMessage: "",
    typeEnseignementErrorMessage: "",
    niveauErrorMessage: "",
    matiereErrorMessage: "",
  });


  useEffect(() => {
    
        try {
            Speech.speak("Renseignes tes informations pour la création de ton compte.", {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
        } catch (error) {
            console.log(error);
        }
            

  }, []);


  const getNiveauxIdsSelected = () => {
    let selectedIds = [];
  
    if (form1.selectedNiveaux && form1.selectedNiveaux.length > 0 && form1.boxIds && form1.boxIds.length > 0) {
      for (let i = 0; i < form1.selectedNiveaux.length; i++) {
        let selection = form1.selectedNiveaux[i];
        let ids = form1.boxIds[i];
        if (selection && selection.length > 0 && ids && ids.length > 0) {
          for (let j = 0; j < selection.length; j++) {
            let sousSelection = selection[j];
            let sousIds = ids[j];
            if (sousSelection && (sousSelection.length > 0) && sousIds && (sousIds.length > 0) && (sousSelection.length == sousIds.length)) {
              for (let k = 0; k < sousSelection.length; k++) {
                if ((sousSelection[k] === true) && (!selectedIds.includes(sousIds[k]))){
                  selectedIds.push(sousIds[k]);
                }
              }
            }
          }
        }
      }
    }

    return selectedIds;
  };


  const getNiveauxObjsSelected = (niveaux) => {
    let selectedIds = getNiveauxIdsSelected();
    let selectedObjs = [];
    if (niveaux && (niveaux.length > 0)) {
      for (let i = 0; i < selectedIds.length; i++) {
        let obj = niveaux.find((obj) => obj.id == selectedIds[i]);
        if (obj) {
          selectedObjs.push(obj);
        }
      }
    }
    return selectedObjs;
  };


  const getTrailingNiveauxIdsSelected = () => {
    let selectedIds = [];
    let trailingSelectedIds = [];
    let trailingSelectedObjs = [];

    if (form1.selectedNiveaux && form1.selectedNiveaux.length > 0 && form1.boxIds && form1.boxIds.length > 0) {
      console.log("MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM");
      console.log(form1.selectedNiveaux);
      console.log(form1.boxIds);
      for (let i = 0; i < form1.selectedNiveaux.length; i++) {
          let selection = form1.selectedNiveaux[i];
          let ids = form1.boxIds[i];
          if (selection && selection.length > 0 && ids && ids.length > 0) {
            for (let j = 0; j < selection.length; j++) {
              let sousSelection = selection[j];
              let sousIds = ids[j];
              if (sousSelection && (sousSelection.length > 0) && sousIds && (sousIds.length > 0) && (sousSelection.length == sousIds.length)) {
                for (let k = 0; k < sousSelection.length; k++) {
                  if ((sousSelection[k] == true) && (!selectedIds.includes(sousIds[k]))){
                    selectedIds.push(sousIds[k]);
                  }
                }
              }
            }
        }
      }
    }

    if (form1.allTouchedObjs && (form1.allTouchedObjs.length > 0) && selectedIds) {
      for (let i = 0; i < selectedIds.length; i++) {
        let obj = form1.allTouchedObjs.find((obj) => obj.id == selectedIds[i]);
        if (!(obj.sous_niveaux && obj.sous_niveaux.length > 0)) {
          trailingSelectedObjs.push(obj);
          trailingSelectedIds.push(obj.id);
        }
      }
    }

    return trailingSelectedIds;
  }


  const getTrailingNiveauxObjsSelected = () => {
    let selectedIds = [];
    let trailingSelectedIds = [];
    let trailingSelectedObjs = [];

    if (form1.selectedNiveaux && form1.selectedNiveaux.length > 0 && form1.boxIds && form1.boxIds.length > 0) {
      console.log("MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM");
      console.log(form1.selectedNiveaux);
      console.log(form1.boxIds);
      for (let i = 0; i < form1.selectedNiveaux.length; i++) {
          let selection = form1.selectedNiveaux[i];
          let ids = form1.boxIds[i];
          if (selection && selection.length > 0 && ids && ids.length > 0) {
            for (let j = 0; j < selection.length; j++) {
              let sousSelection = selection[j];
              let sousIds = ids[j];
              if (sousSelection && (sousSelection.length > 0) && sousIds && (sousIds.length > 0) && (sousSelection.length == sousIds.length)) {
                for (let k = 0; k < sousSelection.length; k++) {
                  if ((sousSelection[k] == true) && (!selectedIds.includes(sousIds[k]))){
                    selectedIds.push(sousIds[k]);
                  }
                }
              }
            }
        }
      }
    }

    if (form1.allTouchedObjs && (form1.allTouchedObjs.length > 0) && selectedIds) {
      for (let i = 0; i < selectedIds.length; i++) {
        let obj = form1.allTouchedObjs.find((obj) => obj.id == selectedIds[i]);
        if (!(obj.sous_niveaux && obj.sous_niveaux.length > 0)) {
          trailingSelectedObjs.push(obj);
          trailingSelectedIds.push(obj.id);
        }
      }
    }

    return trailingSelectedObjs;
  }
  



  const isFullSelection = (selection) => {
    for (let i = 0; i < selection.length; i++) {
        let sousSelection = selection[i];
        if (sousSelection && sousSelection.length > 0) {
            let found = false;
            for (let j = 0; j < sousSelection.length; j++) {
                if (sousSelection[j] == true) {
                    found = true;
                    break;
                }
            }
            if (!found) {
                return false;
            }
        }
    }
    return true;
  };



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

          if (form1.selectedStatus && ((form1.selectedStatus.rang == statusRank.ELEVE) || (form1.selectedStatus.rang == statusRank.ETUDIANT))) {
            navigation.navigate('sign_up_2', {form1: {...form1, codeForEmailCheck: generateCode(6), email: email, prenom: form1.prenom.trim(), nom: form1.nom.trim(), phoneNumber: form1.pays.indicatif.trim() + form1.phoneNumber.replace(/\s/g,""), selectedNiveauObj: (form1.selectedNiveaux && form1.selectedNiveaux.length>0) ? form1.selectedNiveaux[form1.selectedNiveaux.length - 1] : null}});
          }else if (form1.selectedStatus && (form1.selectedStatus.rang == statusRank.PROFESSEUR)) {             
            navigation.navigate('sign_up_matieres', {form1: {...form1, codeForEmailCheck: generateCode(6), email: email, prenom: form1.prenom.trim(), nom: form1.nom.trim(), phoneNumber: form1.pays.indicatif.trim() + form1.phoneNumber.replace(/\s/g,""), trailingNiveauxObjsSelected: getTrailingNiveauxObjsSelected(), trailingNiveauxIdsSelected: getTrailingNiveauxIdsSelected()}});
          }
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


    let phoneNumberErr, phoneNumberMess;
    if(form1.phoneNumber && form1.phoneNumber.trim()){
      if(form1.phoneNumber.trim().length == 0){
        phoneNumberErr = true;
        phoneNumberMess = "Veuillez bien renseigner votre numéro!"; 
      }else{
        phoneNumberErr = false
        phoneNumberMess = "";
      }
    }else{
      phoneNumberErr = false
      phoneNumberMess = "";
    }

    if(form1.phoneNumber && form1.phoneNumber.trim()){
      if(!(form1.pays && form1.pays.indicatif && form1.pays.indicatif.trim())){
        phoneNumberErr = true;
        phoneNumberMess = "Veuillez bien renseigner l'indicatif de votre téléphone!"; 
      }
    }
    setForm1Error((f) => {let obj = {...f, phoneNumberError: phoneNumberErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: phoneNumberMess}; return obj;});


    
    if(form1.phoneNumber && form1.phoneNumber.trim() && form1.pays && form1.pays.indicatif && form1.pays.indicatif.trim()){
      let phone = form1.phoneNumber.replace(/\s/g,"");
      let regex = new RegExp("[0-9]{" + form1.pays.tel + "}");
      if((phone.length != form1.pays.tel) || (!phone.match(regex))){
        phoneNumberErr = true;
        phoneNumberMess = "Veuillez renseigner un bon numéro!"
        setForm1Error((f) => {let obj = {...f, phoneNumberError: phoneNumberErr}; return obj;});
        setForm1ErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: phoneNumberMess}; return obj;});
      }
    }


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


    let typeEnseignementErr, typeEnseignementMess; 
    if (form1.selectedStatus && (form1.selectedStatus == statusRank.PROFESSEUR) && (!form1.selectedTypeEnseignement)) { 
      typeEnseignementErr = true; 
      typeEnseignementMess = "Veuillez indiquer ce que vous enseignez"; 
    } else {
     typeEnseignementErr = false; 
     typeEnseignementMess = ""; 
    }
    setForm1Error((f) => {let obj = {...f, typeEnseignementError: typeEnseignementErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, typeEnseignementErrorMessage: typeEnseignementMess}; return obj;});



    let niveauErr, niveauMess;
    if (form1.selectedStatus) {
        if ((form1.selectedStatus.rang == statusRank.ELEVE) || (form1.selectedStatus.rang == statusRank.ETUDIANT)) {
          if (form1.selectedNiveaux && form1.selectedNiveaux.length > 0) {
            let lastSelection = form1.selectedNiveaux[form1.selectedNiveaux.length - 1];
            if (!lastSelection || (lastSelection.sous_niveaux && lastSelection.sous_niveaux.length > 0)) {
              niveauErr = true;
              niveauMess = "Veuillez continuer à indiquer votre niveau!";
            } else {
              niveauErr = false;
              niveauMess = "";
            }
          } else if (form1.selectedNiveauObj) {
            niveauErr = false;
            niveauMess = "";
          }
          else {
            niveauErr = true;
            niveauMess = "Veuillez indiquer votre niveau!";
          }
        } else if (form1.selectedStatus.rang == statusRank.PROFESSEUR) {
            if (form1.selectedTypeEnseignement == 1) {
              if (form1.selectedNiveaux && form1.selectedNiveaux.length > 0 && form1.boxIds && form1.boxIds.length > 0) {
                let countFullStartedSelection = 0, everyStartedSelectionIsFull = true;
                for (let i = 0; i < form1.selectedNiveaux.length; i++) {
                      let selection = form1.selectedNiveaux[i];
                      let ids = form1.boxIds[i];
                      if (selection && selection.length > 0 && ids && ids.length > 0) {
                          if (selection[0] && (selection[0].length > 0)) {
                            if(selection[0][0] == true){
                              if (!isFullSelection(selection)) {
                                everyStartedSelectionIsFull = false;
                              } else {
                                  countFullStartedSelection = countFullStartedSelection + 1;
                              }
                            }
                          }
                      }
                }
                    
                if (countFullStartedSelection > 0 && everyStartedSelectionIsFull) {
                    niveauErr = false;
                    niveauMess = "";
                } else {
                    niveauErr = true;
                    niveauMess = "Veuillez préciser jusqu'au bout, de haut en bas, les niveaux où vous enseignez";
                }
              } else if (form1.trailingNiveauxSelectedObjs) {
                niveauErr = false;
                niveauMess = "";
              } 
              else {
                niveauErr = true;
                niveauMess = "Veuillez préciser jusqu'au bout, de haut en bas, les niveaux où vous enseignez";
              }
          } else {
              niveauErr = false;
              niveauMess = "";
          }
        } else {
          niveauErr = false;
          niveauMess = "";
        }

    }
    setForm1Error((f) => {let obj = {...f, niveauError: niveauErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, niveauErrorMessage: niveauMess}; return obj;});


    /*console.log(paysErr);
    console.log(statusErr);
    console.log(typeEnseignementErr);
    console.log(niveauErr);*/

    if(!(nomErr || prenomErr || emailErr || paysErr || phoneNumberErr || statusErr || typeEnseignementErr || niveauErr)){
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
    
    <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                                  style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                                  resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        extraScrollHeight={100}
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1 }}
      >
      <ScrollView>
        <View style={{...styles.container, backgroundColor: backgroundColorOnBackgroundImage}}>
          <View style={{width: '100%'}}>
            <Text style={{...styles.header, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Inscription</Text>
            <Text style={{...styles.consigne, fontFamily: "OpenSansRegularItalic", color: fontColorOnBackgroundColor}}>Les infos que vous soumettez à l'inscription ne seront pas modifiables pendant <Text style={{...styles.normalText, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>{delayBetweenTwoPrincipalesInfosUpdates} jours</Text>. Veuillez bien vérifier avant de soumettre.</Text>
          </View>

          
          <FormInscription navigation={navigation} 
                        form1={form1} setForm1={setForm1} 
                        form1Error={form1Error} setForm1Error={setForm1Error} 
                        form1ErrorMessage={form1ErrorMessage} setForm1ErrorMessage={setForm1ErrorMessage}
                        customStyle={{color: fontColorOnBackgroundColor}}
          />

          {isLoading ? 
                <ActivityIndicator style={{ alignSelf: 'center', marginTop: styles.btn.marginTop, marginBottom: styles.btn.marginBottom}} color={fontColorOnBackgroundColor}/>
            :

            <TouchableOpacity style={{...styles.btn, backgroundColor: fontColorOnBackgroundColor}} onPress={() => {setIsLoading(true); handlePart1Signup()}}>
              <Ionicons name="play-circle-outline" color={backgroundColorOnBackgroundImage} size={30}/>
              <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: backgroundColorOnBackgroundImage}}> M'inscrire</Text>
            </TouchableOpacity>
          }
          
        </View>
      </ScrollView>
      </KeyboardAwareScrollView>
    </ImageBackground>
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
    //fontWeight: "bold",
    fontSize: 25,
    alignSelf: 'center'
  },
  texte: {
    
    fontSize: 18
  },
  btn:{
      flexDirection: "row",
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 10,
      borderColor: 'black',
      borderWidth: 1,
      backgroundColor: 'black',
      marginTop: 40,
      marginBottom: 20
  },
  btnText:{
      fontSize: 18,
      color: blue
  },
  consigne: {
    fontSize: 16,
    //fontStyle: "italic",
    textAlign: "center",
    color: 'blue',
  }

});