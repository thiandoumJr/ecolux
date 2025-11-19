import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import * as Speech from 'expo-speech';
import { useContext, useEffect, useRef, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  ImageBackground,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import {
  API_SERVER, blue, bonusTimeInHoursForChancetoUpdatePrincipalesInfos, delayBetweenTwoPrincipalesInfosUpdates,
  green, lightBlue, pays,
  profSpeeches,
  statusRank, studentSpeeches
} from "../../../assets/constants";
import ConfirmFormInscription from "../../components/form/ConfirmFormInscription";
import EmailValidation from "../../components/form/EmailValidation";
import FormInscription from "../../components/form/FormInscription";
import MatieresSelection from "../../components/form/MatieresSelection";
import PasswordCheck from "../../components/form/PasswordCheck";
import SettingNewPassword from "../../components/form/SettingNewPassword";
import Loading from "../../components/loading/loading";
import {
  chooseRandomlyFromTextList,
  getIdsFromObjs, isTab1IncludedInTab2, printMatieresSelected, printNiveau,
  printNiveaux, selectTrailingNiveauxObjs
} from "../../navigation/algos";
import { AuthContext } from "../../navigation/index";
import { saveUser, saveUserData } from "../../navigation/UserData";



const ProfileScreen = ({ navigation }) => {
  const {userData, setUserData, updateUserData, globalData, setGlobalData} = useContext(AuthContext);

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

  const [isLoading2, setIsLoading2] = useState(false);
  const [toLoad, setToLoad] = useState();
  const [image, setImage] = useState(null);
  const [scoring, setScoring] = useState(null);
  const [authorizations, setAuthorizations] = useState(null);
  const [modeDiscret, setModeDiscret] = useState((userData.user && userData.user.eleve) ? userData.user.eleve.mode_discret : false);
  const [disponibilite, setDisponibilite] = useState((userData.user && userData.user.professeur) ? userData.user.professeur.est_disponible : true);
  const [isScoreModalVisible, setIsScoreModalVisible] = useState(false);
  const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false);
  const [isPhotoModalVisible, setIsPhotoModalVisible] = useState(false);
  const [isPrincipalesInfosModalVisible, setIsPrincipalesInfosModalVisible] = useState(false);
  const [isForgottenPasswordModalVisible, setIsForgottenPasswordModalVisible] = useState(false);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();
  const [userPays, setUserPays] = useState(null);
  const form1SavedState = useRef({});

  const [isLoadingPwd, setIsLoadingPwd] = useState(false);

  const [formPwd, setFormPwd] = useState({
    lastPwd: "",
    newPwd: "",
    confirmation: "",
    error: false,
    errorMessage: ""
  });



  const getUserPays = (indicatif) => {
    let userPays = null;
    for (let i=0; i<pays.length; i++){
      if(pays[i].indicatif == indicatif){
        userPays = pays[i];
      }
    }
     
    return userPays;
  }

  const [form1, setForm1] = useState({
    prenom: userData.user.first_name,
    nom: userData.user.last_name,
    email: userData.user.email,
    pays: {...getUserPays(userData.user.indicatif)},
    phoneNumber: (userData.user.tel.indexOf(userData.user.indicatif) != -1 ? userData.user.tel.substring(userData.user.indicatif.length) : userData.user.tel),
    ...(userData && userData.user && userData.user.statut && 
      ((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT)) ? 
          (userData.user.eleve && userData.user.eleve.niveau ?
              { selectedNiveauObj : userData.user.eleve.niveau, 
                trailingNiveauxObjsSelected: null,
                isStaticStatus: true, 
                staticStatus: printNiveau(userData.user.eleve.niveau)
              } : 
              { selectedNiveauObj: null,
                trailingNiveauxObjsSelected: null,
                isStaticStatus: true,
                staticStatus: "Inconnue"
              }
          )
    : (userData.user.statut.rang == statusRank.PROFESSEUR ? 
        (userData.user.professeur && userData.user.professeur.niveaux_enseignes ? 
          { trailingNiveauxObjsSelected: selectTrailingNiveauxObjs(userData.user.professeur.niveaux_enseignes), 
            selectedNiveauObj: null, 
            isStaticStatus: true, 
            staticStatus: printNiveaux(selectTrailingNiveauxObjs(userData.user.professeur.niveaux_enseignes)),
          } : 
          { trailingNiveauxObjsSelected: null,
            selectedNiveauObj: null 
            , isStaticStatus: true
            , staticStatus: "Inconnue"
          }
        ) : 
        {}
      )),
      ...(userData && userData.user && userData.user.statut && 
          (userData.user.statut.rang == statusRank.PROFESSEUR ? 
            (userData.user.professeur && userData.user.professeur.matieres_enseignees && 
              (userData.user.professeur.matieres_enseignees.length > 0) ? 
              {
                matieresObjsSelected: userData.user.professeur.matieres_enseignees,
                isStaticMatieres: true, 
                staticMatieres: printMatieresSelected(userData.user.professeur.matieres_enseignees)
              } :
              {
                matieresObjsSelected: null
                , isStaticMatieres: true 
                , staticMatieres: "Aucune Matière"
              }
            ) 
            : {}
          )),
          ...(userData && userData.user && userData.user.statut && 
            (userData.user.statut.rang == statusRank.PROFESSEUR) && 
              userData.user.professeur && userData.user.professeur.prenom && userData.user.professeur.nom
              && userData.user.professeur.prenom.trim() && userData.user.professeur.nom.trim() 
              && userData.user.professeur.est_identifie ?
                {
                  prenom: userData.user.professeur.prenom,
                  nom: userData.user.professeur.nom
                } :
                {}
              ),

    selectedStatus: (userData && userData.user && userData.user.statut) || null,
    matieresToRender: [],
    selectedMatieres: [],
    niveauxToRender: [],
    selectedNiveaux: [],
    typeEnseignementToRender: [],
    selectedTypeEnseignement: 0,
    boxIds: [],
    boxTabsToRender: [],
    allTouchedObjs: [],
    codeForEmailCheck: "",
    step: 0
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


  const [formForgottenPwd, setFormForgottenPwd] = useState({
    step: 0,
    motDePasse: '',
    motDePasse2: '',
    errorMatching: false,
    errorMatchingMessage: '',  
  });

  useEffect(() => {
    setScoring([...getScoring()]);
    setAuthorizations(renderAuthorizations());
    setUserPays({...getUserPays(userData.user.indicatif)});

  }, [userData]);


  useEffect(() => {
    try {
        if (userData?.user?.statut?.rang == statusRank.PROFESSEUR) {
          let text = chooseRandomlyFromTextList(profSpeeches["welcome"])?.trim();
          console.log(text);
          if (text) {
            Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
          }
        }  
    } catch (error) {
        console.log(error);
    }

  }, []);


  const getScoring = () => {
    let historique = null;
    let data = [];
    if(userData.user.eleve && userData.user.eleve.retributions){
      historique = userData.user.eleve.retributions.split(';')
    }

    if(historique && historique.length>0){
       historique = historique.reverse();
       for(let i=0; i<historique.length; i++){
        data[i] = {id: i+1, value: historique[i]};
       }
    }

    return data;
  }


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
      if(response){
        if(response["userExists"] == true){
          setForm1Error((f) => {let obj = {...f, emailError: true}; return obj;});
          setForm1ErrorMessage((f) => {let obj = {...f, emailErrorMessage: 'Un compte est déjà associé à ce email!'}; return obj;});
          console.log('Email already exists!');
        }else{
          setForm1Error((f) => {let obj = {...f, emailError: false}; return obj;});
          setForm1ErrorMessage((f) => {let obj = {...f, emailErrorMessage: ''}; return obj;});
          console.log('Total Success!');
          form1SavedState.current = {...form1};
          setForm1({...form1, email: email, prenom: form1.prenom.trim(), nom: form1.nom.trim(), phoneNumber: form1.pays.indicatif.trim() + form1.phoneNumber.replace(/\s/g,""), step: 2, confirmationEmail: true}); 
        }
      }
      setIsLoading2(false);
      setToLoad("");
    })
    .catch((error) => {
      console.log(error);
      setIsLoading2(false);
      setToLoad(""); 
    });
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


  const checkMailUpdate = () => {
    if(form1.email.trim().toLowerCase() != userData.user.email) {
      return true;
    }else{
      return false;
    }
  }


  

  const checkAnythingElseThanMailUpdate = () => {
    if((form1.prenom.trim() != userData.user.first_name) 
      || (form1.nom.trim() != userData.user.last_name)
      || (form1.pays.indicatif.trim() != userData.user.indicatif)
      || ((form1.pays.indicatif.trim() + form1.phoneNumber.replace(/\s/g, "")) != userData.user.tel)) {
      return true;
    }

    console.log(1);
    if(
      (form1.selectedStatus || userData.user.statut) && 
      ((form1.selectedStatus && (!userData.user.statut)) || ((!form1.selectedStatus) && userData.user.statut) || (form1.selectedStatus.id != userData.user.statut.id))
    ){
      return true;
    }

    console.log(2);

    let initialNiveauObj = (userData.user.eleve && userData.user.eleve.niveau) || null;
    let selectedNiveauObj = ((form1.selectedNiveaux && form1.selectedNiveaux.length > 0) ? form1.selectedNiveaux[form1.selectedNiveaux.length - 1] : null);
    console.log(initialNiveauObj);
    console.log(selectedNiveauObj);
    if(
      (selectedNiveauObj || initialNiveauObj) && 
      ((selectedNiveauObj && (!initialNiveauObj)) || ((!selectedNiveauObj) && initialNiveauObj) || (selectedNiveauObj.id != initialNiveauObj.id))
    ){
      return true;
    }

    console.log(3);


    let initialTrailingNiveauxObjs = selectTrailingNiveauxObjs(userData.user.professeur && userData.user.professeur && userData.user.professeur.niveaux_enseignes);
    let selectedTrailingNiveauxObjs = getTrailingNiveauxObjsSelected(form1.allTouchedObjs);
    

    if (((selectedTrailingNiveauxObjs && (selectedTrailingNiveauxObjs.length > 0)) || (initialTrailingNiveauxObjs && (initialTrailingNiveauxObjs.length > 0))) 
      && ((selectedTrailingNiveauxObjs && (selectedTrailingNiveauxObjs.length > 0) && (!(initialTrailingNiveauxObjs && (initialTrailingNiveauxObjs.length > 0)))) 
          || ((!(selectedTrailingNiveauxObjs && (selectedTrailingNiveauxObjs.length > 0))) && (initialTrailingNiveauxObjs && (initialTrailingNiveauxObjs.length > 0))) 
          || (!isTab1IncludedInTab2(selectedTrailingNiveauxObjs, initialTrailingNiveauxObjs))
        )
    ){
      return true;
    }

    console.log(4);
    return false;
  }

  const handleStep1InfosUpdate = () => {
    if(!checkRightToUpdate(userData.user.infos_basic_updated_at)){
      Alert.alert("Délai d'attente", "Le délai de " + delayBetweenTwoPrincipalesInfosUpdates + " jours entre deux modifications n'est pas encore écoulé!", [{text: 'Ok', onPress: () => {}}]);
    }else{
      if(validateFormBeforeSendingIt()){
        console.log('Correct Form!');
        if(checkMailUpdate()){
          setIsLoading2(true);
          setToLoad(<Loading callback={() => checkEmailExistence(form1.email.trim().toLowerCase())} />);
        }else{
          if(checkAnythingElseThanMailUpdate()){
            form1SavedState.current = {...form1};
            //console.log(form1SavedState.current)
            setForm1({...form1, email: userData.user.email, prenom: form1.prenom.trim(), nom: form1.nom.trim(), 
              phoneNumber: form1.pays.indicatif.trim() + form1.phoneNumber.replace(/\s/g, ""),
              ... (form1.selectedStatus && 
                (((form1.selectedStatus.rang == statusRank.ELEVE) || (form1.selectedStatus.rang == statusRank.ETUDIANT)) ? 
                    { 
                      trailingNiveauxObjsSelected: null,
                      ...(form1.isStaticStatus ? 
                          {
                            selectedNiveauObj: userData.user.eleve.niveau
                          } 
                            :
                          {
                            selectedNiveauObj: form1.selectedNiveaux[form1.selectedNiveaux.length - 1]
                          }
                        ),
                      step: 3
                    } 
              : (form1.selectedStatus.rang == statusRank.PROFESSEUR ? 
                  { 
                    selectedNiveauObj: null,
                    ...(form1.isStaticStatus ? 
                      {
                        trailingNiveauxObjsSelected: selectTrailingNiveauxObjs(userData.user.professeur.niveaux_enseignes)
                      } 
                        :
                      {
                        trailingNiveauxObjsSelected: getTrailingNiveauxObjsSelected(form1.allTouchedObjs)
                      }
                    ),
                    step: 2
                  }
                    : 
                  {}
                )))
            });
          }else{
            cancelInfosPrincipalesUpdate();
            Alert.alert('Aucune modification notée', "Vous n'avez effectué aucune modification de vos infos principales!", [{text: 'OK', onPress: () => {}}]);
          }
        }
      }else{
        console.log('Wait! Incorrect Form!');
      }
    }
  }

  const handleConfirmation = () => {
    if(form1.confirmationEmail){
      setForm1({...form1, step: 4});
    }else{
      setToLoad(<Loading callback={requestPrincipalesInfosUpdate}/>); 
      setIsLoading2(true);
    }
  }



  const pickNewProfil = async () => {
     // No permissions request is necessary for launching the image library
     let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaType,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  }

  
  const uploadImage = async (uri) => {
    try {
      setIsLoading2(true);
      
      // Create FormData
      const formData = new FormData();
      
      const fileInfo = new FileSystem.File(uri);
      console.log(fileInfo);
      
      // Add the image to FormData
      formData.append('photo', {
        uri: uri,
        name: uri.split('/').pop() || 'photo.jpg', // Extract filename from URI
        type: 'image/jpeg', // Adjust based on your image type (image/png, image/jpg, etc.)
      });

      // Make the fetch request
      const response = await fetch(API_SERVER + '/api/profil/change/', {
        method: 'POST',
        headers: {
          'Authorization': 'Token ' + userData.token,
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });

      if (response.status === 200) {
        const resp = await response.json();
        
        Alert.alert(
          'Success',
          'Votre photo de profil a été mise à jour avec succés!',
          [{ text: 'Ok', onPress: () => {} }]
        );
        
        setIsLoading2(false);
        setToLoad('');
        
        if (resp) {
          if (!saveUser(resp.user)) {
            navigation.navigate('logout');
          } else {
            updateUserData((u) => ({ ...u, user: resp.user }));
            setImage(null);
          }
        } else {
          navigation.navigate('logout');
        }
      } else {
        Alert.alert(
          'Echec',
          'Echec de mise à jour de votre photo de profil!',
          [{ text: 'Ok', onPress: () => {} }]
        );
        setIsLoading2(false);
        setToLoad('');
      }
    } catch (err) {
      Alert.alert('Echec', 'Oups, requête non traitée!', [
        { text: 'Ok', onPress: () => {} }
      ]);
      console.log(err);
      setIsLoading2(false);
      setToLoad('');
    }
  };

  /*
  const uploadImage = (uri) => {
      FileSystem.uploadAsync(API_SERVER + '/api/profil/change/', uri, {
        fieldName: 'photo',
        httpMethod: 'POST',
        uploadType: FileSystem.FileSystemUploadType.MULTIPART,
        headers: {
          "Authorization": "Token " + userData.token
        }
      })
      .then((result) => {
          if(result.status == 200){
              Alert.alert('Success', 'Votre photo de profil a été mise à jour avec succés!'
              , [{text: 'Ok', onPress: () => {}}]);
              setIsLoading2(false);
              setToLoad('');
              resp = JSON.parse(result.body);
              if (resp) {
                  if (!saveUser(resp.user)){
                      navigation.navigate('logout');
                  }else{
                      updateUserData((u) => {return {...u, user: resp.user}});
                      setImage(null);
                  }
              }else{ navigation.navigate('logout'); }
          }else{
              Alert.alert('Echec', 'Echec de mise à jour de votre photo de profil!'
              , [{text: 'Ok', onPress: () => {}}]);
              setIsLoading2(false);
              setToLoad('');
          }
      })
      .catch((err) => {
          Alert.alert('Echec', 'Oups, requête non traitée!', [{text:'Ok', onPress: () => {}}]);
          console.log(err);
          setIsLoading2(false);
          setToLoad('');
      });

  } */


  /*const requestPhotoProfilChange = async () => {
      if (image){
  
        try{

          if (permissionResponse.status !== 'granted') {
            await requestPermission();
          }

          const album = await MediaLibrary.createAssetAsync(image);
          console.log('photo profil saved' + album);
  
          console.log(album);
          console.log(image);
  
          if (Platform.OS == "android"){
            uploadImage(album.uri);
          }else{
            uploadImage(image);
          }
  
        }catch (err) {
          Alert.alert('Echec', 'Oups, requête non traitée!', [{text: 'Ok', onPress: () => {}}]);
          console.log(err);
          setIsLoading2(false);
          setToLoad('');
        }
          
      }
    }*/
  

  const requestPhotoProfilChange = async () => {
    if (image){

      try{
      
        if (permissionResponse && permissionResponse.status !== 'granted') {
          await requestPermission();
        }

        const album = await MediaLibrary.createAssetAsync(image);
        console.log('photo profil saved' + album);

        console.log(album);
        console.log(image);

        if (Platform.OS == "android"){
          uploadImage(album.uri);
        }else{
          uploadImage(image);
        }

      }catch (err) {
        Alert.alert('Echec', 'Oups, requête non traitée!', [{text: 'Ok', onPress: () => {}}]);
        console.log(err);
        setIsLoading2(false);
        setToLoad('');
      }
        
    }
  }

  const requestPhotoProfilDelete = () => {
    fetch(API_SERVER + '/api/profil/change/?deletePhotoProfil=true', {
      method: "GET",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Token ' + userData.token
      }
    })
    .then((response) => {
        if(response.status == 200){
          Alert.alert('Success', 'Votre photo de profil a été supprimé avec succés!'
                        , [{text: 'Ok', onPress: () => {}}]);
          setIsLoading2(false);
          setToLoad('');
          response.json()
          .then((resp) => {
            if (resp) {
              if (!saveUser(resp.user)){
                  navigation.navigate('logout');
              }else{
                  updateUserData((u) => {return {...u, user: resp.user}});
                  setImage(null);
              }
            }else{ navigation.navigate('logout'); }
          })
          .catch((err) => {
            navigation.navigate('logout');
        });
          
        }else{
            Alert.alert('Echec', 'Echec de suppression de votre photo de profil!'
                        , [{text: 'Ok', onPress: () => {}}]);
            setIsLoading2(false);
            setToLoad('');
        }
    })
    .catch((err) => {
        Alert.alert('Echec', 'Oups, requête non traitée!', [{text:'Ok', onPress: () => {}}]);
        console.log(err);
        setIsLoading2(false);
        setToLoad('');
    });
  }


  const checkRightToUpdate = (lastUpdate) => {
    if (!lastUpdate) {
      return true; 
    }
    
    let now = new Date().getTime();
    lastUpdate = new Date(lastUpdate).getTime();
    let diff = now - lastUpdate;
    let jours = diff/(24*60*60*1000);
    let heures = diff / (1000*60*60);
    if ((jours >  delayBetweenTwoPrincipalesInfosUpdates) || (heures < bonusTimeInHoursForChancetoUpdatePrincipalesInfos)) {
        return true;
    } else {
        return false;
    }
  } 


  const cancelInfosPrincipalesUpdate = () => {
    setIsPrincipalesInfosModalVisible(false);


    setForm1({
      prenom: userData.user.first_name,
      nom: userData.user.last_name,
      email: userData.user.email,
      pays: {...getUserPays(userData.user.indicatif)},
      phoneNumber: (userData.user.tel.indexOf(userData.user.indicatif) != -1 ? userData.user.tel.substring(userData.user.indicatif.length) : userData.user.tel),
      ...(userData && userData.user && userData.user.statut && 
        ((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT)) ? 
            (userData.user.eleve && userData.user.eleve.niveau ?
                { selectedNiveauObj : userData.user.eleve.niveau, 
                  trailingNiveauxObjsSelected: null,
                  isStaticStatus: true, 
                  staticStatus: printNiveau(userData.user.eleve.niveau)
                } : 
                { selectedNiveauObj: null,
                  trailingNiveauxObjsSelected: null
                  , isStaticStatus: true
                  , staticStatus: "Inconnue"
                }
            )
      : (userData.user.statut.rang == statusRank.PROFESSEUR ? 
          (userData.user.professeur && userData.user.professeur.niveaux_enseignes ? 
            { trailingNiveauxObjsSelected: selectTrailingNiveauxObjs(userData.user.professeur.niveaux_enseignes), 
              selectedNiveauObj: null, 
              isStaticStatus: true, 
              staticStatus: printNiveaux(selectTrailingNiveauxObjs(userData.user.professeur.niveaux_enseignes))
            } : 
            { trailingNiveauxObjsSelected: null,
              selectedNiveauObj: null,  
              isStaticStatus: true
              , staticStatus: "Inconnue"
            }
          ) : 
          {}
        )),
      ...(userData && userData.user && userData.user.statut && 
            (userData.user.statut.rang == statusRank.PROFESSEUR ? 
              (userData.user.professeur && userData.user.professeur.matieres_enseignees && 
                (userData.user.professeur.matieres_enseignees.length > 0) ? 
                {
                  matieresObjsSelected: userData.user.professeur.matieres_enseignees,
                  isStaticMatieres: true, 
                  staticMatieres: printMatieresSelected(userData.user.professeur.matieres_enseignees)
                } :
                {
                  matieresObjsSelected: null
                  , isStaticMatieres: true 
                  , staticMatieres: "Aucune Matière"
                }
              ) 
              : {}
        )),
        ...(userData && userData.user && userData.user.statut && 
              (userData.user.statut.rang == statusRank.PROFESSEUR) && 
                userData.user.professeur && userData.user.professeur.prenom && userData.user.professeur.nom
                && userData.user.professeur.prenom.trim() && userData.user.professeur.nom.trim() 
                && userData.user.professeur.est_identifie ?
                  {
                    prenom: userData.user.professeur.prenom,
                    nom: userData.user.professeur.nom
                  } :
                  {}
        ),

        selectedStatus: (userData && userData.user && userData.user.statut) || null,
        matieresToRender: [],
        selectedMatieres: [],
        niveauxToRender: [],
        selectedNiveaux: [],
        boxIds: [],
        boxTabsToRender: [],
        typeEnseignementToRender: [],
        selectedTypeEnseignement: 0,
        allTouchedObjs: [],
        step: 1
      
    });
  
  
    setForm1Error({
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
  
    setForm1ErrorMessage({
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
  }


  const goBackToStep1 = () => {
    setForm1({...(form1SavedState.current)});
  }


  const checkFormPwd = () => {
    if((!formPwd.newPwd) || (!formPwd.lastPwd) || (!formPwd.confirmation)){
      setFormPwd((f) => {return {...f, error: true, errorMessage: "Veuillez renseigner tous les champs!"}});
      return false;
    }

    if(formPwd.newPwd != formPwd.confirmation){
      setFormPwd((f) => {return {...f, error: true, errorMessage: "La confirmation du nouveau mot de passe a échoué!"}});
      return false;
    }

    return true;
  }

  const cancelPwdChange = () => {
    setIsPasswordModalVisible(false);

    setFormPwd(
      {
        lastPwd: "",
        newPwd: "",
        confirmation: "",
        error: false,
        errorMessage: ""
      }
    );

  }

  const requestPwdChange = (newPwd, lastPwd) => {
    fetch(API_SERVER + '/api/profil/change/', {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Token ' + userData.token
      },
      body: JSON.stringify({
        email: userData.user.email,
        newPwd: newPwd,
        lastPwd: lastPwd
      })
    })
    .then((response) => {
      if (response.status == 200){
        Alert.alert('Success', 'Votre mot de passe a été modifié avec succés!', [
          {text: 'Ok', onPress: () => {}},
        ]);
        setIsLoading2(false);
        setToLoad('');
        response.json()
        .then((resp) => {
          if (!saveUserData(resp.user, resp.token)){
            navigation.navigate('logout');
          }else{
            updateUserData((u) => {return {...u, user: resp.user, token: resp.token}});
          }
        })
        .catch((err) => navigation.navigate('logout'))
      }else if(response.status == 401){
        Alert.alert('Echec', 'Oups, requête non traitée!', [
          {text: 'Ok', onPress: () => navigation.navigate('logout')},
        ]);
        setIsLoading2(false);
        setToLoad('');
      }else if(response.status == 404){
        setIsLoading2(false);
        setToLoad('');
        setFormPwd((f) => {return {...f, error: true, errorMessage: "Ceci n'est pas votre mot de passe actuel!"}});
        setIsPasswordModalVisible(true);
      }else{
        setIsLoading2(false);
        setToLoad('');
        setFormPwd((f) => {return {...f, error: true, errorMessage: "Oups, requête non traitée!"}});
        setIsPasswordModalVisible(true);
      }
    })
    .catch((err) => {
      setIsLoading2(false);
      setToLoad('');
      setFormPwd((f) => {return {...f, error: true, errorMessage: "Oups, requête non traitée!"}});
      setIsPasswordModalVisible(true);
      console.log(err);
    })
  }

  const requestResetPwdForgotten = (resetPwd) => {
    fetch(API_SERVER + '/api/profil/change/', {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Token ' + userData.token
      },
      body: JSON.stringify({
        email: userData.user.email,
        resetPwd: resetPwd,
      })
    })
    .then((response) => {
      if (response.status == 200){
        Alert.alert('Success', 'Votre mot de passe a été modifié avec succés!', [
          {text: 'Ok', onPress: () => {}},
        ]);
        setIsLoading2(false);
        setToLoad('');
        response.json()
        .then((resp) => {
          if (!saveUserData(resp.user, resp.token)){
            navigation.navigate('logout');
          }else{
            updateUserData((u) => {return {...u, user: resp.user, token: resp.token}});
          }
        })
        .catch((err) => navigation.navigate('logout'))
      }else if(response.status == 401){
        Alert.alert('Echec', 'Oups, requête non traitée!', [
          {text: 'Ok', onPress: () => navigation.navigate('logout')},
        ]);
        setIsLoading2(false);
        setToLoad('');
      }else {
        setIsLoading2(false);
        setToLoad('');
        Alert.alert('Echec', 'Oups, requête non traitée!', [
          {text: 'Ok', onPress: () => {}},
        ]);
      }
    })
    .catch((err) => {
      setIsLoading2(false);
      setToLoad('');
      Alert.alert('Echec', 'Oups, requête non traitée!', [
        {text: 'Ok', onPress: () => {}},
      ]);
      console.log(err);
    })
  }



  const requestPrincipalesInfosUpdate = () => {
    fetch(API_SERVER + '/api/profil/change/', {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Token ' + userData.token
      },
      body: JSON.stringify({
        principalesInfosUpdate: true,
        first_name: form1.prenom && form1.prenom.trim(),
        last_name: form1.nom && form1.nom.trim(),
        email: form1.email && form1.email.trim(),
        tel: form1.phoneNumber && form1.phoneNumber.trim(),
        indicatif: form1.pays.indicatif,
        statut: form1.selectedStatus.id,
        ...(form1.selectedNiveauObj ?
              {niveau: form1.selectedNiveauObj.id} 
            : (form1.trailingNiveauxObjsSelected ?
                {
                  niveaux_enseignes: getIdsFromObjs(form1.trailingNiveauxObjsSelected),
                  matieres_enseignees: (form1.matieresObjsSelected ? getIdsFromObjs(form1.matieresObjsSelected) : undefined)
                }
                : {}
              )
            )
      })
    })
    .then((response) => {
      if (response.status == 200){
        Alert.alert('Success', 'Vos infos principales ont été modifié avec succés!', [
          {text: 'Ok', onPress: () => {}},
        ]);
        setIsLoading2(false);
        setToLoad('');
        setIsPrincipalesInfosModalVisible(false);
        response.json()
        .then((resp) => {
          if (!saveUser(resp.user)){
            navigation.navigate('logout');
          }else{
            updateUserData((u) => {return {...u, user: resp.user}});
            setUserData((u) => { 
              setForm1({
                prenom: u.user.first_name,
                nom: u.user.last_name,
                email: u.user.email,
                pays: {...getUserPays(u.user.indicatif)},
                phoneNumber: (u.user.tel.indexOf(u.user.indicatif) != -1 ? u.user.tel.substring(u.user.indicatif.length) : u.user.tel),
                ... (u && u.user && u.user.statut && 
                  ((u.user.statut.rang == statusRank.ELEVE) || (u.user.statut.rang == statusRank.ETUDIANT)) ? 
                      (u.user.eleve && u.user.eleve.niveau ?
                          { selectedNiveauObj : u.user.eleve.niveau, 
                            trailingNiveauxObjsSelected: null,
                            isStaticStatus: true, 
                            staticStatus: printNiveau(u.user.eleve.niveau)
                          } : 
                          { selectedNiveauObj: null,
                            trailingNiveauxObjsSelected: null,
                            isStaticStatus: true,
                            staticStatus: "Inconnue"
                          }
                      )
                : (u.user.statut.rang == statusRank.PROFESSEUR ? 
                    (u.user.professeur && u.user.professeur.niveaux_enseignes ? 
                      { trailingNiveauxObjsSelected: selectTrailingNiveauxObjs(u.user.professeur.niveaux_enseignes), 
                        selectedNiveauObj: null, 
                        isStaticStatus: true, 
                        staticStatus: printNiveaux(selectTrailingNiveauxObjs(u.user.professeur.niveaux_enseignes))
                      } : 
                      { trailingNiveauxObjsSelected: null,
                        selectedNiveauObj: null, 
                          isStaticStatus: true
                        , staticStatus: "Inconnue"
                      }
                    ) : 
                    {}
                  )),
                  ...(u && u.user && u.user.statut && 
                    (u.user.statut.rang == statusRank.PROFESSEUR ? 
                      (u.user.professeur && u.user.professeur.matieres_enseignees && 
                        (u.user.professeur.matieres_enseignees.length > 0) ? 
                        {
                          matieresObjsSelected: u.user.professeur.matieres_enseignees,
                          isStaticMatieres: true, 
                          staticMatieres: printMatieresSelected(u.user.professeur.matieres_enseignees)
                        } :
                        {
                          matieresObjsSelected: null
                          , isStaticMatieres: true 
                          , staticMatieres: "Aucune Matière"
                        }
                      ) 
                      : {}
                    )),

                  ...(u && u.user && u.user.statut && 
                      (u.user.statut.rang == statusRank.PROFESSEUR) && 
                        u.user.professeur && u.user.professeur.prenom && u.user.professeur.nom
                        && u.user.professeur.prenom.trim() && u.user.professeur.nom.trim() 
                        && u.user.professeur.est_identifie ?
                          {
                            prenom: u.user.professeur.prenom,
                            nom: u.user.professeur.nom
                          } :
                          {}
                      ),
                
                  step: 1
                
              });
              return {...u};
            });
          }
        })
        .catch((err) => navigation.navigate('logout'))
      }else if(response.status == 401){
        Alert.alert('Echec', 'Oups, requête non traitée!', [
          {text: 'Ok', onPress: () => navigation.navigate('logout')},
        ]);
        setIsLoading2(false);
        setToLoad('');
      }
      else{
        Alert.alert('Echec', 'Oups, requête non traitée!', [
          {text: 'Ok', onPress: () => {}},
        ]);
        setIsLoading2(false);
        setToLoad('');
        cancelInfosPrincipalesUpdate();
      }
    })
    .catch((err) => {
      Alert.alert('Echec', 'Oups, requête non traitée!', [
      {text: 'Ok', onPress: () => {}},
      ]);
      setIsLoading2(false);
      setToLoad('');
      cancelInfosPrincipalesUpdate();
      console.log(err);
    })
  }

  const updateModeDiscret = (value) => {
    setModeDiscret(value);
    setIsLoading2(true);
    setToLoad(<Loading callback={() => requestModeDiscretChange(value)} />);
  }


  const  requestModeDiscretChange = (value) => {
    fetch(API_SERVER + '/api/profil/change/',
    {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Token ' + userData.token
        },
        body: JSON.stringify({
            mode: value
        })
    })
    .then((response) => {
        if(response.status == 200){
            Alert.alert('Success', value? 'Le mode discret a été activé avec succés!' : 'Le mode discret a été désactivé avec succés!', [{text: 'Ok', onPress: () => {}}]);
            setIsLoading2(false);
            setToLoad('');
            response.json()
            .then((resp) => {
                if(!saveUser(resp.user)){
                    navigation.navigate('logout');
                }else{
                    updateUserData((u) => {return {...u, user: resp.user}});
                }
            })
            .catch((err) => navigation.navigate('logout'));
        } else if(response.status == 401){
          Alert.alert('Echec', 'Oups, requête non traitée!', [
            {text: 'Ok', onPress: () => navigation.navigate('logout')},
          ]);
          setIsLoading2(false);
          setToLoad('');
        }
        else{
            Alert.alert('Echec', value ? "Echec d'activation du mode discret" : "Echec de désactivation du mode discret!", [{text: 'Ok', onPress: () => {}}]);
            setIsLoading2(false);
            setToLoad('');
        }
    })
    .catch((err) => {
        Alert.alert('Echec', 'Oups, requête non traitée!', [{text: 'Ok', onPress: () => {}}]);
        console.log(err);
        setIsLoading2(false);
        setToLoad('');
    });
}


const updateDisponibilite = (value) => {
  setDisponibilite(value);
  setIsLoading2(true);
  setToLoad(<Loading callback={() => requestDisponibiliteChange(value)} />);
}




const  requestDisponibiliteChange = (value) => {
  fetch(API_SERVER + '/api/profil/change/',
  {
      method: 'POST',
      headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Token ' + userData.token
      },
      body: JSON.stringify({
          est_disponible: value
      })
  })
  .then((response) => {
      if(response.status == 200){
          Alert.alert((value ? 'Disponible' : 'Indisponible'), value? 'Vous êtes désormais disponible pour les cours particuliers, si votre dossier de candidature est valide.' : 'Vous êtes actuellement indisponible pour les cours particuliers', [{text: 'Ok', onPress: () => {}}]);
          setIsLoading2(false);
          setToLoad('');
          response.json()
          .then((resp) => {
              if(!saveUser(resp.user)){
                  navigation.navigate('logout');
              }else{
                  updateUserData((u) => {return {...u, user: resp.user}});
              }
          })
          .catch((err) => navigation.navigate('logout'));
      } else if(response.status == 401){
        Alert.alert('Echec', 'Oups, requête non traitée!', [
          {text: 'Ok', onPress: () => navigation.navigate('logout')},
        ]);
        setIsLoading2(false);
        setToLoad('');
      } else{
          Alert.alert('Echec', value ? "Echec de mise à jour de votre disponibilité pour les cours particuliers" : "Echec de mise à jour de votre disponibilité pour les cours particuliers", [{text: 'Ok', onPress: () => {}}]);
          setIsLoading2(false);
          setToLoad('');
      }
  })
  .catch((err) => {
      Alert.alert('Echec', 'Oups, requête non traitée!', [{text: 'Ok', onPress: () => {}}]);
      console.log(err);
      setIsLoading2(false);
      setToLoad('');
  });
}


  const updateLastPwd = (text) => {
    setFormPwd((f) => {return {...f, lastPwd: text, error: false, errorMessage: ""}});
  }

  const updateNewPwd = (text) => {
    setFormPwd((f) => {return {...f, newPwd: text, error: false, errorMessage: ""}});
  }

  const updateConfPwd = (text) => {
    setFormPwd((f) => {return {...f, confirmation: text, error: false, errorMessage: ""}});
  }

  const ItemScore = ({ item }) => {
    if (item.value && item.value.trim()){
        return (
          <View key={"scoreView" + item.id} style={[{padding: 5, borderColor: "white", borderWidth: 1}, item.value.startsWith('-') && {backgroundColor: "rgba(255,0,0,0.7)"}, item.value.startsWith('+') && {backgroundColor: "rgb(60, 179, 113)"}, (!item.value.startsWith('-') && !item.value.startsWith('+')) && {backgroundColor: blue}]}>
            {item.value.indexOf('points')>0?
            <Text>
              <Text style={{fontFamily: "OpenSansBold", fontSize: 18, color: "white", }}>
                {item.value.substring(0, item.value.indexOf('points') + 'points'.length)}
              </Text>
              <Text style={{fontFamily: "OpenSansRegular", fontSize: 18, color: "white"}}>
                {item.value.substring(item.value.indexOf('points') + 'points'.length)}
              </Text>
            </Text> 
            : (item.value.indexOf('point')>0?
                <Text>
                  <Text style={{fontFamily: "OpenSansBold", fontSize: 18, color: "white", }}>
                    {item.value.substring(0, item.value.indexOf('point') + 'point'.length)}
                  </Text>
                  <Text style={{fontFamily: "OpenSansRegular", fontSize: 18, color: "white"}}>
                    {item.value.substring(item.value.indexOf('point') + 'point'.length)}
                  </Text>
                </Text>
              :
            
                <Text style={{fontFamily: "OpenSansRegular", fontSize: 18, color: "white"}}>
                    {item.value}
                </Text>
            )
            }
          </View>
        );
    }
  };

  const renderScore = ({ item }) => {
    return <ItemScore  key={"scoreItem" + item.id} item={item}/>;
  };


  const renderAuthorizations = () => {
    let toRender = [];
    let authorizations = userData.user && userData.user.eleve && userData.user.eleve.authorizations;
    if (!authorizations){
      return null;
    }

    for (let i=0; i < authorizations.length; i++) {
      toRender.push(
          <Text key={"auth"+i} style={{...styles.bullText, backgroundColor: backgroundColorOnBackgroundImage || blue
            , color: fontColorOnBackgroundColor, fontFamily: "OpenSansRegular"}}>
            {authorizations[i].nom}
          </Text>
      );
    }

    return (<View style={styles.bullTextsContainer}>{toRender}</View>);
  };

  console.log("####################");
  console.log(globalData && globalData.globalDataObject 
          && globalData.globalDataObject.app_background_image);
  

  return (

  <ImageBackground source={{uri: globalData && globalData.globalDataObject 
          && globalData.globalDataObject.app_background_image}} 
          style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
          resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
  <KeyboardAwareScrollView
      enableOnAndroid={true}
      extraScrollHeight={200}
      keyboardShouldPersistTaps="handled"
      style={{ flex: 1 }}
    >
    <ScrollView>
      {userData && userData.user && userData.user.statut &&
          <View style={styles.container}>
            <View style={{flexDirection: "row", justifyContent: "space-between"}}>
              <View style = {{flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                <TouchableOpacity onPress={() => setIsPhotoModalVisible(true)} style={styles.photoProfilContainer}>
                  {image?
                  <Image source={{uri: image}} style={styles.photoProfil} resizeMode="cover"/>
                  : ((!userData.user.photo)?
                      <Image source={require("../../../assets/default-profile.jpg")} style={styles.photoProfil} resizeMode="cover"/>
                      : 
                        <Image source={{uri: userData.user.photo}} style={styles.photoProfil} resizeMode="cover"/>
                    )
                  }
                </TouchableOpacity>

              </View>

              {((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT))
              ? 

                (userData.user.eleve && userData.user.eleve.mode_discret?
                  <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                    <Ionicons name='body-outline' color={fontColorOnBackgroundImage} size={20}/>
                    <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>privée</Text>
                  </View> :
                  <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                    <Ionicons name='earth' color={fontColorOnBackgroundImage} size={20}/>
                    <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>publique</Text>
                  </View>     
                ) : ((userData.user.statut.rang == statusRank.PROFESSEUR) ? 

                  <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                    <Ionicons name='earth' color={fontColorOnBackgroundImage} size={20}/>
                    <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>publique</Text>
                  </View> 

                  : '')
              }
                  
            </View>



            {(userData.user.statut.rang == statusRank.PROFESSEUR)
            &&
            <View style={{...styles.pack, backgroundColor: backgroundColorOnBackgroundImage, marginTop: 50}}>
              <View style={{...styles.infoSection, marginTop: 15}}>
                <View style={{flexDirection: "column", alignItems: "flex-start"}}>
                  <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                    <Ionicons name="alarm" color={fontColorOnBackgroundColor} size={30}/>
                    <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>{" Cours particuliers"}</Text>
                  </View> 
                  
                  <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                    <Switch trackColor={{false: "gray", true: "green"}} 
                            onValueChange={updateDisponibilite}
                            value={disponibilite}
                            style={{fontFamily: "OpenSansRegular", fontSize: 18}}
                    />
                    <Text style={{...styles.info, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}> {disponibilite ? "Disponible" : "Indisponible"} </Text> 
                  </View> 

                </View>
                <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                    <Ionicons name='earth' color={fontColorOnBackgroundColor} size={20}/>
                    <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>publique</Text>
                </View> 
              </View>
              <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>
                  Si vous êtes disponible et que votre candidature est validée, Ecolux pourrait vous aider à trouver plus d’élèves à enseigner
              </Text>
            </View>
            }
              
          
            


            {((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT))
              &&
            <View style={{...styles.pack, backgroundColor: backgroundColorOnBackgroundImage, marginTop: 50}}>
                  <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                    <Ionicons name="star" color={fontColorOnBackgroundColor} size={30} />
                    <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>{" Score"}</Text>
                  </View>

                  <TouchableOpacity onPress={() => {
                        try {
                            if (userData?.user?.statut?.rang == statusRank.ELEVE || userData?.user?.statut?.rang == statusRank.ETUDIANT) {
                                let text = "";

                                if (userData && userData.user && userData.user.first_name && userData.user.first_name.trim()) {
                                  text = userData.user.first_name.trim() + ", " + text;
                                } 

                                if(userData?.user?.eleve?.reputation == 0) {
                                  text = text + " " + chooseRandomlyFromTextList(studentSpeeches["profile_score_zero"])?.trim();
                                }else{
                                  text = text + " " + chooseRandomlyFromTextList(studentSpeeches["profile_score_plus"])?.trim();
                                }
                            
                                console.log(text);
                                if (text) {
                                  Speech.speak(text, {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});
                                }
                            }  
                        } catch (error) {
                            console.log(error);
                        }

                        setIsScoreModalVisible(true);
                      }} 
                      style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "nowrap"}}>
                    {userData.user.eleve
                    ?
                      (((userData.user.eleve.reputation > -1000) && (userData.user.eleve.reputation < 10000))? 
                      <Text>
                        <Text style={{fontFamily: "OpenSansBold", fontSize: 100, color: fontColorOnBackgroundColor }}>
                          {userData.user.eleve.reputation}
                        </Text>
                        <Text style={{fontFamily: "OpenSansBold", fontSize: 18, color: fontColorOnBackgroundColor }}>points</Text>
                      </Text>
                      : (((userData.user.eleve.reputation <= -1000) || (userData.user.eleve.reputation >= 10000)) ?
                        <Text>
                          <Text style={{fontFamily: "OpenSansBold", fontSize: 80, color: fontColorOnBackgroundColor }}>
                            {userData.user.eleve.reputation}
                          </Text>
                          <Text style={{fontFamily: "OpenSansBold", fontSize: 15, color: fontColorOnBackgroundColor }}>points</Text>
                        </Text>
                        : <Text style={{fontFamily: "OpenSansBold", fontSize: 15, color: fontColorOnBackgroundColor }}>.......</Text>
                        )) 
                      : <Text style={{fontFamily: "OpenSansBold", fontSize: 15, color: fontColorOnBackgroundColor }}>.......</Text>
                    }
                    <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                        <Ionicons name='earth' color={fontColorOnBackgroundColor} size={20}/>
                        <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>publique</Text>
                    </View> 
                  </TouchableOpacity>
            </View>
            }

          
            <View style={{...styles.pack, backgroundColor: backgroundColorOnBackgroundImage || lightBlue}}>
              <View style={{flexDirection: "row", alignItems: "center"}}>
                <Text style={{...styles.packHeader, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Infos principales  </Text>
                <TouchableOpacity onPress={() => setIsPrincipalesInfosModalVisible(true)}>
                  <Ionicons name="pencil-sharp" color={fontColorOnBackgroundColor} size={30}/>
                </TouchableOpacity>
              </View>
              
              <View style={styles.infoSection}>
                  <View style={styles.infoSectionContent}>
                    <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                      <Ionicons name='person-circle-outline' color={fontColorOnBackgroundColor} size={30}/>
                      <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>{" Nom"}</Text>
                    </View>
          
                    <Text style={{...styles.info, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>
                      {userData.user.first_name + " " + userData.user.last_name}
                    </Text>
                  </View>


                  {((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT))
                    ? 

                      (userData.user.eleve && userData.user.eleve.mode_discret?
                        <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                          <Ionicons name='body-outline' color={fontColorOnBackgroundColor} size={20}/>
                          <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>privée</Text>
                        </View> :
                        <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                          <Ionicons name='earth' color={fontColorOnBackgroundColor} size={20}/>
                          <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>publique</Text>
                        </View> 
                      ) : ((userData.user.statut.rang == statusRank.PROFESSEUR) ? 

                        <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                          <Ionicons name='earth' color={fontColorOnBackgroundColor} size={20}/>
                          <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>publique</Text>
                        </View> 

                        : '')
                    }
              </View>
              
              
              <View style={styles.infoSection}>
                  <View style={styles.infoSectionContent}>
                    <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                      <Ionicons name='mail' color={fontColorOnBackgroundColor} size={30}/>
                      <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>{" Email"}</Text>
                    </View>

                    <Text style={{...styles.info, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>
                      {userData.user.email}
                    </Text>
                  </View>


                  {((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT))
                    ? 

                    <View style={{flexDirection: "column", alignItems: "center"}}>
                      <Ionicons name='body-outline' color={fontColorOnBackgroundColor} size={20}/>
                      <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>privée</Text>
                    </View>
                    
                  : ((userData.user.statut.rang == statusRank.PROFESSEUR) ? 

                        <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                          <Ionicons name='earth' color={fontColorOnBackgroundColor} size={20}/>
                          <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>publique</Text>
                        </View> 

                        : '')
                  }

                  
              </View>


              <View style={styles.infoSection}>
                  <View style={styles.infoSectionContent}>
                    <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                      <Ionicons name='call' color={fontColorOnBackgroundColor} size={30}/>
                      <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>{" Téléphone"}</Text>
                    </View>

                    <Text style={{...styles.info, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>
                      {userData.user.tel}
                    </Text>
                  </View>

                  {((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT))
                    ? 

                    <View style={{flexDirection: "column", alignItems: "center"}}>
                      <Ionicons name='body-outline' color={fontColorOnBackgroundColor} size={20}/>
                      <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>privée</Text>
                    </View>
                    
                  : ((userData.user.statut.rang == statusRank.PROFESSEUR) ? 

                        <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                          <Ionicons name='earth' color={fontColorOnBackgroundColor} size={20}/>
                          <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>publique</Text>
                        </View> 

                        : '')
                  }
              </View>
        
        
              <View style={styles.infoSection}>
                  <View style={styles.infoSectionContent}>
                    <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                      <Ionicons name='ribbon' color={fontColorOnBackgroundColor} size={30}/>
                      <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>{" Statut"}</Text>
                    </View>
                
                    <Text style={{...styles.info, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>
                      {userData.user.statut.nom}
                    </Text>
                  </View>

                  {((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT))
                    ? 

                    <View style={{flexDirection: "column", alignItems: "center"}}>
                      <Ionicons name='earth' color={fontColorOnBackgroundColor} size={20}/>
                      <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>publique</Text>
                    </View>
                    
                  : ((userData.user.statut.rang == statusRank.PROFESSEUR) ? 

                        <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                          <Ionicons name='earth' color={fontColorOnBackgroundColor} size={20}/>
                          <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>publique</Text>
                        </View> 

                        : '')
                  }            
                
              </View>
              
              {((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT))
              &&
                <View style={styles.infoSection}>
                    <View style={styles.infoSectionContent}>
                      <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                        <Ionicons name='home' color={fontColorOnBackgroundColor} size={30}/>
                        <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>{" Classe"}</Text>
                      </View>
                    
                      <Text style={{...styles.info, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>
                        {printNiveau(userData.user.eleve.niveau)}
                      </Text>
                    </View>
                    <View style={{flexDirection: "column", alignItems: "center"}}>
                        <Ionicons name='earth' color={fontColorOnBackgroundColor} size={20}/>
                        <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>publique</Text>
                    </View>
                  
                </View>
              }


              {(userData.user.statut.rang == statusRank.PROFESSEUR)
              &&
                <View style={styles.infoSection}>
                    <View style={styles.infoSectionContent}>
                      <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                        <Ionicons name='home' color={fontColorOnBackgroundColor} size={30}/>
                        <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>{" Niveaux enseignés"}</Text>
                      </View>
                    
                      <Text style={{...styles.info, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>
                        {printNiveaux(selectTrailingNiveauxObjs((userData.user.professeur && userData.user.professeur.niveaux_enseignes) || null)) || "---"}
                      </Text>
                    </View>
                    <View style={{flexDirection: "column", alignItems: "center"}}>
                        <Ionicons name='earth' color={fontColorOnBackgroundColor} size={20}/>
                        <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>publique</Text>
                    </View>
                  
                </View>
              }


              {(userData.user.statut.rang == statusRank.PROFESSEUR)
              &&
                <View style={styles.infoSection}>
                    <View style={styles.infoSectionContent}>
                      <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                        <Ionicons name='library' color={fontColorOnBackgroundColor} size={30}/>
                        <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>{" Matières enseignées"}</Text>
                      </View>
                      
                      <Text style={{...styles.info, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>
                        {printMatieresSelected((userData.user.professeur && userData.user.professeur.matieres_enseignees)) || "Aucune Matière"}
                      </Text>
                    </View>
                    <View style={{flexDirection: "column", alignItems: "center"}}>
                        <Ionicons name='earth' color={fontColorOnBackgroundColor} size={20}/>
                        <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>publique</Text>
                    </View>
                  
                </View>
              }
            </View>


            <View style={styles.miniContainer}>    

            <View style={{...styles.infoSection, marginTop: 15}}>
                <View style={styles.infoSectionContent}>
                  <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                    <Ionicons name="disc-outline" color={fontColorOnBackgroundImage} size={30} />
                    <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>{" Identifiant  "}</Text>
                  </View>

                  <Text style={{...styles.info, fontFamily: "OpenSansBold", color: fontColorOnBackgroundImage}}>
                    @{userData.user.username ? userData.user.username : "student"+userData.user.id}
                  </Text>
                </View>
                <View style={{flexDirection: "column", alignItems: "center"}}>
                    <Ionicons name='earth' color={fontColorOnBackgroundImage} size={20}/>
                    <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>publique</Text>
                </View>
            </View>


            <View style={{...styles.infoSection, marginTop: 15}}>
                <View style={styles.infoSectionContent}>
                  <View style={{flexDirection: "row"}}>
                    <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                      <Ionicons name="key" color={fontColorOnBackgroundImage} size={30} />
                      <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>{" Mot de passe  "}</Text>
                    </View>

                    <TouchableOpacity onPress={() => setIsPasswordModalVisible(true)}>
                      <Ionicons name="pencil-sharp" color={fontColorOnBackgroundImage} size={30}/>
                    </TouchableOpacity>
                  </View>
                  <Text style={{...styles.info, fontFamily: "OpenSansBold", color: fontColorOnBackgroundImage}}>{"..........................."}</Text>
                </View>
                <View style={{flexDirection: "column", alignItems: "center"}}>
                  <Ionicons name='body-outline' color={fontColorOnBackgroundImage} size={20}/>
                  <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>privée</Text>
                </View>
            </View>

            {((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT))
            &&
            (userData.user.eleve && userData.user.eleve.authorizations && (userData.user.eleve.authorizations.length > 0)) &&
              <View style={{flexDirection: "column", marginTop: 15}}>

                    <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                      <Ionicons name="flag" color={fontColorOnBackgroundImage} size={30} />
                      <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>{" Autorisations de votes"}</Text>
                    </View>
      
                    <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "nowrap"}}>
                      {authorizations}

                      <View style={{flexDirection: "column", alignItems: "center"}}>
                        <Ionicons name='body-outline' color={fontColorOnBackgroundImage} size={20}/>
                        <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>privée</Text>
                      </View>
                    </View>
              </View>
            }
            
            {((userData.user.statut.rang == statusRank.ELEVE) || (userData.user.statut.rang == statusRank.ETUDIANT))
            &&
            <View style={{flexDirection: "column"}}>
              <View style={{...styles.infoSection, marginTop: 15}}>
                <View style={{flexDirection: "column", alignItems: "flex-start"}}>
                  <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                    <Ionicons name="eye-off" color={fontColorOnBackgroundImage} size={30}/>
                    <Text style={{...styles.infosHeader, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>{" mode discret"}</Text>
                  </View>

                  <Switch trackColor={{false: "gray", true: "green"}} 
                          onValueChange={updateModeDiscret}
                          value={modeDiscret}
                          style={{fontFamily: "OpenSansRegular", fontSize: 18}}
                  />

                </View>
                <View style={{flexDirection: "column", alignItems: "center"}}>
                  <Ionicons name='body-outline' color={fontColorOnBackgroundImage} size={20}/>
                  <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>privée</Text>
                </View>
              </View>
              <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>
                Lorsque vous activez ce mode, {"\n"}
                vos publications seront anonymisées et certaines infos de votre profil deviennent privées.
              </Text>
            </View>
            }

            </View>

            <View style={{margin: 15}}>
            </View>

            {isLoading2 && toLoad}


            {isScoreModalVisible && 
            
            <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <Modal 
                    visible={isScoreModalVisible} 
                    onRequestClose = {() => setIsScoreModalVisible(false)}
                    animationType="slide"
                    transparent={true}
                >
                    <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                      <View style={styles.containerPwd}>
                        <ScrollView>
                        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                          <View style={{flexDirection: "row", alignItems: "center"}}>
                            <Ionicons name='star' color='black' size={30} />
                            <Text style={{fontFamily: "OpenSansBold", fontSize: 18,}}>
                              {" Scoring"}
                            </Text>
                          </View>
                          <TouchableOpacity onPress={() => setIsScoreModalVisible(false)}
                              style={{
                                    justifyContent: "center",
                                    alignItems: "center",
                                    padding: 10}}>
                            <Ionicons name='close-outline' color='red' size={40} />
                          </TouchableOpacity>
                        </View>
                        <View style={{minHeight: 350, marginBottom: 50}}>
                          {(scoring && (scoring.length > 0) && (scoring[0].value))?
                            <FlatList 
                            data={scoring}
                            renderItem={renderScore}
                            keyExtractor={(item) =>  item.id}
                            />
                          :
                          <View style={{flexDirection: "column", justifyContent: "center", alignItems: "center", alignSelf: "center"}}>
                            <Image source={require("../../../assets/high-score.png")} style={{width:100, height:100}} resizeMode="contain"/>
                            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", marginTop: 10}}>
                              Partages des solutions et gagnes des points. Avec un peu de chance, tu peux gagner des cadeaux et récompenses. 
                            </Text>
                          </View>
                          
                          } 
                        </View>
                                      
                        </ScrollView>
                      </View>
                    </View>
                </Modal>
              </View>
            }


          {isForgottenPasswordModalVisible && 
            
            <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <Modal 
                    visible={isForgottenPasswordModalVisible} 
                    onRequestClose = {() => {}}
                    animationType="slide"
                    transparent={true}
                >
                    <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                      <View style={styles.containerPwd}>
                        <ScrollView>
                          <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                            <View style={{flexDirection: "row", alignItems: "center"}}>
                              <Ionicons name='key' color='black' size={30} />
                              <Text style={{fontFamily: "OpenSansBold", fontSize: 18,}}>
                                {" Mot de passe oublié ?"}
                              </Text>
                            </View>
                            <TouchableOpacity onPress={() => {setIsForgottenPasswordModalVisible(false)}}
                                style={{
                                      justifyContent: "center",
                                      alignItems: "center",
                                      padding: 10}}>
                              <Ionicons name='close-outline' color='red' size={40} />
                            </TouchableOpacity>
                          </View>

                          {formForgottenPwd.step == 0 &&
                            <EmailValidation email={userData.user.email} 
                              actionInSuccess={() => {
                                setFormForgottenPwd({...formForgottenPwd, step: 1});
                              }} 
                              actionInFailure={() => {}}
                            />
                          }

                          {formForgottenPwd.step == 1 &&
                          <View style={{width: '100%'}}> 
                            <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>Veuillez définir votre mot de passe.</Text>  
                            
                            <SettingNewPassword  form={formForgottenPwd} setForm={setFormForgottenPwd} 
                            isLoadingPwd={isLoadingPwd} setIsLoadingPwd={setIsLoadingPwd}
                            actionInSuccess={() => {
                              setToLoad(<Loading callback={() => requestResetPwdForgotten(formForgottenPwd.motDePasse)}/>); 
                              setIsLoading2(true);
                              setFormForgottenPwd({
                                step: 0,
                                motDePasse: '',
                                motDePasse2: '',
                                errorMatching: false,
                                errorMatchingMessage: '',
                              });
                              setIsForgottenPasswordModalVisible(false);
                            }}/>
                          </View>
                          }
                      
                        
                          
                        </ScrollView>
                      </View>
                    </View>
                </Modal>
              </View>
            }

            {isPasswordModalVisible && 
            
            <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <Modal 
                    visible={isPasswordModalVisible} 
                    onRequestClose = {() => setIsPasswordModalVisible(false)}
                    animationType="slide"
                    transparent={true}
                >
                    <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                      <View style={styles.containerPwd}>
                        <ScrollView>
                        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                          <View style={{flexDirection: "row", alignItems: "center"}}>
                            <Ionicons name='key' color='black' size={30} />
                            <Text style={{fontFamily: "OpenSansBold", fontSize: 18}}>
                              {" Changement mot de passe"}
                            </Text>
                          </View>
                          <TouchableOpacity onPress={() => cancelPwdChange()}
                              style={{
                                    justifyContent: "center",
                                    alignItems: "center",
                                    padding: 10}}>
                            <Ionicons name='close-outline' color='red' size={40} />
                          </TouchableOpacity>
                        </View>
                      
                        <View style={{ flexDirection: "column"}}>
                          <View style={styles.section}>
                              <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Actuel mot de passe</Text>
                              <TextInput 
                                style={{...styles.sectionField, fontFamily: "OpenSansRegular"}}
                                onChangeText={updateLastPwd}
                                value={formPwd.lastPwd}
                                secureTextEntry={true}
                              />
                          </View>
                          <View style={styles.section}>
                              <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Nouveau mot de passe</Text>
                              <TextInput 
                                style={{...styles.sectionField, fontFamily: "OpenSansRegular"}}
                                onChangeText={updateNewPwd}
                                value={formPwd.newPwd}
                                secureTextEntry={true}
                              />
                          </View>
                          <View style={styles.section}>
                              <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Confirmer le nouveau</Text>
                              <TextInput 
                                style={{...styles.sectionField, fontFamily: "OpenSansRegular"}}
                                onChangeText={updateConfPwd}
                                value={formPwd.confirmation}
                                secureTextEntry={true}
                              />
                          </View>
                          {formPwd.error? <Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{formPwd.errorMessage}</Text>: ''}
                          
                          <View style={{flexDirection: "row", justifyContent: "space-around"}}>
                                <TouchableOpacity
                                  onPress={() => {
                                    if(checkFormPwd()){
                                      setIsPasswordModalVisible(false);
                                      setToLoad(<Loading callback={() => requestPwdChange(formPwd.newPwd, formPwd.lastPwd)}/>); 
                                      setIsLoading2(true); 
                                    }                       
                                  }}
                                    style={{...styles.btn, backgroundColor: green}}
                                >
                                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                                    Changer
                                  </Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => cancelPwdChange()} style={{...styles.btn, backgroundColor: 'red'}}>
                                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                                    Annuler
                                  </Text>
                                </TouchableOpacity>
                            </View>
                          </View>
                          </ScrollView>
                        </View>
                    </View>
                </Modal>
              </View>
            }

          {isPhotoModalVisible &&
          <View style={{position: "absolute", flex: 1, elevation: 1000, zIndex: 1000}}>
              <Modal 
                  visible={isPhotoModalVisible}
                  onRequestClose={() => setIsPhotoModalVisible(false)}
                  transparent={false}
                  animationType="fade"
                  backdropColor={"black"}
              >
                  <View style={{flex:1, backgroundColor: "black"}}>
                      {image?
                      <Image source={{uri: image}} style={{flex:1}} resizeMode="contain"/>
                      : ((!userData.user.photo)?
                        <Image source={require("../../../assets/default-profile.jpg")} style={{width:"100%"}} resizeMode="contain"/>
                        :
                        <Image source={{uri: userData.user.photo}} style={{flex:1}} resizeMode="contain"/>
                        )
                      }

                      {image ?
                        <View style={{flexDirection: 'row', justifyContent: 'center', alignItes: 'center', bottom: 50}}>
                          <TouchableOpacity 
                            onPress = {() => {
                                        setIsLoading2(true);
                                        setToLoad(<Loading callback={() => requestPhotoProfilChange()}/>);
                                      }} 
                            style={{padding: 2, marginRight: 20}}>
                            <Ionicons name='checkmark-circle-outline' color='green' size={50}/>
                          </TouchableOpacity> 

                          <TouchableOpacity 
                            onPress = {() => {setImage(null);}} 
                            style={{padding: 2}}>
                            <Ionicons name='close-circle-outline' color='red' size={50}/>
                          </TouchableOpacity> 
                        </View>
                      :
                      <View style={{bottom: 30, flexDirection:"row", justifyContent: "space-around"}}>
                          <TouchableOpacity onPress={() => setIsPhotoModalVisible(false)} style={{paddingVertical: 10}}>
                              <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", color: "white"}}>
                                  <Ionicons name="arrow-undo-outline" color="white" size={20}/>
                                  {" retour"}
                              </Text>
                          </TouchableOpacity>
                          <TouchableOpacity onPress={() => pickNewProfil()} style={{paddingVertical: 10}}>
                              <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", color: "white"}}>
                                  <Ionicons name="pencil-sharp" color="white" size={20}/>
                                  {" modifier"}
                              </Text>
                          </TouchableOpacity>
                          {userData.user.photo &&
                            <TouchableOpacity onPress={() => requestPhotoProfilDelete()} style={{paddingVertical: 10}}>
                                <Text style={{...styles.normalText, fontFamily: "OpenSansRegular", color: "white"}}>
                                    <Ionicons name="trash" color="white" size={20}/>
                                    {" supprimer"}
                                </Text>
                            </TouchableOpacity>
                          }
                      </View>
                      }
                  </View>
              </Modal>
          </View>
          }

        {isPrincipalesInfosModalVisible && 
            
            <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <Modal 
                    visible={isPrincipalesInfosModalVisible} 
                    onRequestClose = {() => {}}
                    animationType="slide"
                    transparent={true}
                >
                    <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                      <View style={styles.containerPwd}>
                      
                      {form1.step == 0 &&
                      <ScrollView>
                        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                          <View style={{flexDirection: "row", alignItems: "center"}}>
                            <Ionicons name='key' color='black' size={30} />
                            <Text style={{fontFamily: "OpenSansBold", fontSize: 18}}>
                              {" Mon mot de passe"}
                            </Text>
                          </View>
                          <TouchableOpacity onPress={() => setIsPrincipalesInfosModalVisible(false)}
                              style={{
                                    justifyContent: "center",
                                    alignItems: "center",
                                    padding: 10}}>
                            <Ionicons name='close-outline' color='red' size={40} />
                          </TouchableOpacity>
                        </View>

                        <PasswordCheck identifier={userData.user.email}  
                            actionInSuccess={() => {
                              setForm1({...form1, step: 1}); 
                            }} 
                            actionInFailure={() => {}}
                            actionPwdForgotten={() => {
                              setIsPrincipalesInfosModalVisible(false);
                              setIsForgottenPasswordModalVisible(true);
                            }}
                        />

                      </ScrollView>
                      }

                      {form1.step == 1 && 
                      <ScrollView>
                          <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                              <Text style={{fontFamily: "OpenSansBold", fontSize: 18}}>
                                {" Infos Principales"}
                              </Text>
                              <TouchableOpacity onPress={() => cancelInfosPrincipalesUpdate()}
                                  style={{
                                        justifyContent: "center",
                                        alignItems: "center",
                                        padding: 10}}>
                                <Ionicons name='close-outline' color='red' size={40} />
                              </TouchableOpacity>
                          </View>

                          <Text style={styles.consigne}>Les infos que vous soumettez ne seront pas modifiables pendant <Text style={{...styles.normalText, fontFamily: "OpenSansBold"}}>{delayBetweenTwoPrincipalesInfosUpdates} jours</Text>. Veuillez bien vérifier avant de soumettre.</Text>
                          
                          <FormInscription navigation={navigation} form1={form1} setForm1={setForm1} 
                                        form1Error={form1Error} setForm1Error={setForm1Error}
                                        form1ErrorMessage={form1ErrorMessage} setForm1ErrorMessage={setForm1ErrorMessage}
                          />
                          <View style={{flexDirection: "row", justifyContent: "space-around"}}>
                                <TouchableOpacity
                                  onPress={() => handleStep1InfosUpdate()}
                                    style={{...styles.btn, backgroundColor: green}}
                                >
                                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                                    Modifier
                                  </Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => cancelInfosPrincipalesUpdate()} style={{...styles.btn, backgroundColor: 'red'}}>
                                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                                    Annuler
                                  </Text>
                                </TouchableOpacity>
                          </View>
                      </ScrollView>
                      }

                      {form1.step === 2 && (
                          <ScrollView>
                              <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                                  <Text style={{fontFamily: "OpenSansBold", fontSize: 18}}>
                                    {" Matières enseignées"}
                                  </Text>
                                  <TouchableOpacity onPress={() => goBackToStep1()}
                                      style={{
                                            justifyContent: "center",
                                            alignItems: "center",
                                            padding: 10}}>
                                    <Ionicons name='close-outline' color='red' size={40} />
                                  </TouchableOpacity>
                              </View>
                              <Text style={styles.consigne}>Les infos que vous soumettez ne seront pas modifiables pendant <Text style={{...styles.normalText, fontFamily: "OpenSansBold"}}>{delayBetweenTwoPrincipalesInfosUpdates} jours</Text>. Veuillez bien vérifier avant de soumettre.</Text>

                              <Text style={{...styles.normalText, marginTop: 10, fontFamily: "OpenSansBold"}}>
                                  Quelles matières ou disciplines enseignez-vous ?
                              </Text>
                              <MatieresSelection form={form1} setForm={setForm1} formError={form1Error} setFormError={setForm1Error} formErrorMessage={foFFFFrm1ErrorMessage} setFormErrorMessage={setForm1ErrorMessage} 
                                finalAction={() => {
                                  setForm1((f) => ({
                                      ...f,
                                      step: 3
                                  }));
                                }} 
                                
                                cancelAction={() => {
                                  goBackToStep1();
                                }}
                              />
                          </ScrollView>
                      )}

                      {form1.step == 3 && 
                      <ScrollView>
                          <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                              <Text style={{fontFamily: "OpenSansBold", fontSize: 18}}>
                                {" Confirmation"}
                              </Text>
                              <TouchableOpacity onPress={() => goBackToStep1()}
                                  style={{
                                        justifyContent: "center",
                                        alignItems: "center",
                                        padding: 10}}>
                                <Ionicons name='close-outline' color='red' size={40} />
                              </TouchableOpacity>
                          </View>

                          <Text style={styles.consigne}>Veuillez confirmer les infos que vous avez soumises. Elles ne seront pas modifiables pendant <Text style={{fontFamily: "OpenSansBold"}}>{delayBetweenTwoPrincipalesInfosUpdates} jours</Text>.</Text>                    
                          
                          <ConfirmFormInscription form1={form1}/>
                          
                          <View style={{flexDirection: "row", justifyContent: "space-around"}}>
                                <TouchableOpacity
                                  onPress={() => handleConfirmation()}
                                    style={{...styles.btn, backgroundColor: green}}
                                >
                                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                                    Confirmer
                                  </Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => goBackToStep1()} style={{...styles.btn, backgroundColor: 'red'}}>
                                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>
                                    Corriger
                                  </Text>
                                </TouchableOpacity>
                          </View>
                      </ScrollView>
                      }

                      {form1.step == 4 &&
                      <ScrollView>
                          <EmailValidation email={form1.email} 
                            actionInSuccess={() => {
                              setToLoad(<Loading callback={() => requestPrincipalesInfosUpdate()}/>); 
                              setIsLoading2(true);
                            }} 
                            actionInFailure={() => setForm1({...form1, step: 3})}
                          />
                      </ScrollView> 
                      }
                        </View>
                    </View>
                </Modal>
              </View>
            }

          </View>
      }
    </ScrollView>
  </KeyboardAwareScrollView>
  </ImageBackground>
  );

};


const styles = StyleSheet.create({
      container: {
        marginTop: 20,
        marginHorizontal: 10,
      },
      miniContainer: {
        marginHorizontal: 5,
        marginVertical: 10,
      },
      photoProfilContainer: {
        height: 100,
        width: 100,
        borderRadius: 50
      },
      photoProfil: {
        height: 100,
        width: 100,
        borderRadius: 50
      },
      pack: {
        flexDirection: "column",
        paddingHorizontal: 5,
        paddingVertical: 10,
        marginTop: 10,
        borderRadius: 10,
        borderWidth: 1,
        backgroundColor: lightBlue
      },
      packHeader: {
        //fontWeight: "700",
        fontSize: 18,
      },
      infosHeader: {
        fontSize: 18,
      },
      info: {
        //fontWeight: "700",
        fontSize: 18,
      },
      infoSection: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 10,
      },
      infoSectionContent: {
        flexDirection: "column", 
        flex: 1,
        marginRight: 5
      },
      smallText: {
        fontSize: 11,
      },
      normalText: {
        fontSize: 18
      },
      section: {
        marginTop: 20,
        width: '100%'
      },
      section2: {
        marginTop: 30,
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
      centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      containerPwd: {
        flexDirection: 'column',
        backgroundColor: 'white',
        width: '94%',
        borderRadius: 10,
        marginHorizontal: '3%',
        paddingHorizontal: '2%',
        borderWidth: 1,
      },
      btn:{
        height: 40,
        borderRadius: 10,
        borderColor: 'black',
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 40,
        marginBottom: 20,
        paddingHorizontal: 5
      },
      btnText:{
        fontSize: 18,
        color: 'black'
      },
      smallBtn:{
        borderRadius: 10,
        borderColor: 'black',
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 5,
        paddingVertical: 2,
      },
      error: {
        marginTop: 5,
        color: "red",
      },
      bullTextsContainer: {
        flexDirection: "row", 
        flexWrap: "wrap",
        maxWidth: "85%"
      },
      bullText: {
        fontSize: 18,
        backgroundColor: blue,
        borderRadius: 5,
        padding: 5,
        margin: 5,
      },
      consigne: {
        fontSize: 16,
        //fontStyle: "italic",
        textAlign: "center",
        color: 'blue',
      }

  });


export default ProfileScreen;
