import React, {useContext,  useState, useRef, useEffect } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  Text, Platform,
  View,
  TextInput,
  ScrollView,
  Image, FlatList,
  Switch, Modal, Alert
} from "react-native";
import {Ionicons} from '@expo/vector-icons';
import { API_SERVER, gray, green, idProf, idStudent, delayBetweenTwoPrincipalesInfosUpdates, blue, lightBlue, pays } from "../../../assets/constants";
import { AuthContext } from "../../navigation/index";
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import { savePaydunyaToken, saveUser, saveUserData } from "../../navigation/UserData";
import Loading from "../../components/loading/loading";
import FormInscription from "../../components/form/FormInscription";
import ConfirmFormInscription from "../../components/form/ConfirmFormInscription";
import EmailValidation from "../../components/form/EmailValidation";
import PasswordCheck from "../../components/form/PasswordCheck";
import SettingNewPassword from "../../components/form/SettingNewPassword";

const ProfileScreen = ({ navigation }) => {
  const {userData, setUserData, updateUserData} = useContext(AuthContext);

  const [isLoading2, setIsLoading2] = useState(false);
  const [toLoad, setToLoad] = useState();
  const [image, setImage] = useState(null);
  const [scoring, setScoring] = useState(null);
  const [authorizations, setAuthorizations] = useState(null);
  const [modeDiscret, setModeDiscret] = useState((userData.user && userData.user.eleve) ? userData.user.eleve.mode_discret : false);
  const [isScoreModalVisible, setIsScoreModalVisible] = useState(false);
  const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false);
  const [isPhotoModalVisible, setIsPhotoModalVisible] = useState(false);
  const [isPrincipalesInfosModalVisible, setIsPrincipalesInfosModalVisible] = useState(false);
  const [isForgottenPasswordModalVisible, setIsForgottenPasswordModalVisible] = useState(false);
  const [userPays, setUserPays] = useState(null);
  const form1SavedState = useRef({});


  const [formPwd, setFormPwd] = useState({
    lastPwd: "",
    newPwd: "",
    confirmation: "",
    error: false,
    errorMessage: ""
  });

  const printClasse = (u) => {
    let classe = ""; 
    if(u.user.eleve && u.user.eleve.classe){
      classe = u.user.eleve.classe.nom;
    }
    
    if (u.user.eleve && u.user.eleve.branche) {
        classe = classe + " " + u.user.eleve.branche.nom;
    }
    
    return classe;
  }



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
    selectedStatus: userData.user.statut,
    selectedNiveau: (userData.user.eleve ? userData.user.eleve.niveau : null),
    selectedClasse: (userData.user.eleve ? userData.user.eleve.classe : null),
    selectedBranche: (userData.user.eleve ? userData.user.eleve.branche : null),
    isStaticStatus: (printClasse(userData)?true:false),
    staticStatus: printClasse(userData),
    step: 0,
  });

  const [hasRelated, setHasRelated] = useState({
    hasRelatedNiveau: false,
    hasRelatedClasse: false,
    hasRelatedBranche: false
  });

  const [form1Error, setForm1Error] = useState({
    prenomError: false,
    nomError: false,
    emailError: false,
    phoneNumberError: false,
    statusError: false,
    niveauError: false,
    classeError: false,
    brancheError: false
  });
  const [form1ErrorMessage, setForm1ErrorMessage] = useState({
    prenomErrorMessage: "",
    nomErrorMessage: "",
    emailErrorMessage: "",
    phoneNumberErrorMessage: "",
    statusErrorMessage: "",
    niveauErrorMessage: "",
    classeErrorMessage: "",
    brancheErrorMessage: ""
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


    let phoneNumberErr, phoneNumberMess;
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


    let niveauErr, niveauMess;
    if(hasRelated.hasRelatedNiveau){
      if(form1.selectedNiveau){
        if(form1.selectedNiveau.id == 0){
          niveauErr = true;
          niveauMess = "Veuillez renseigner votre niveau!";
        }else{
          niveauErr = false;
          niveauMess = "";
        }
      }else{
        niveauErr = true;
        niveauMess = "Veuillez renseigner votre niveau!";
      }
    }else{
      niveauErr = false;
      niveauMess = "";
    }
    setForm1Error((f) => {let obj = {...f, niveauError: niveauErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, niveauErrorMessage: niveauMess}; return obj;});


    let classeErr, classeMess;
    if(hasRelated.hasRelatedClasse){
      if(form1.selectedClasse){
        if(form1.selectedClasse.id == 0){
          classeErr = true;
          classeMess = "Veuillez renseigner votre classe!";
        }else{
          classeErr = false;
          classeMess = "";
        }
      }else{
        classeErr = true;
        classeMess = "Veuillez renseigner votre classe!";
      }
    }else{
      classeErr = false;
      classeMess = "";
    }
    setForm1Error((f) => {let obj = {...f, classeError: classeErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, classeErrorMessage: classeMess}; return obj;});

    let brancheErr, brancheMess;
    if(hasRelated.hasRelatedBranche){
      if(form1.selectedBranche){
        if(form1.selectedBranche.id == 0){
          brancheErr = true;
          brancheMess = "Veuillez renseigner votre branche!";
        }else{
          brancheErr = false; 
          brancheMess = "";
        }
      }else{
        brancheErr = true;
        brancheMess = "Veuillez renseigner votre branche!";
      }
    }else{
      brancheErr = false;
      brancheMess = "";
    }
    setForm1Error((f) => {let obj = {...f, brancheError: brancheErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, brancheErrorMessage: brancheMess}; return obj;});

    if(!(nomErr || prenomErr || emailErr || phoneNumberErr || statusErr || niveauErr || classeErr || brancheErr)){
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

    if(
      (form1.selectedStatus || userData.user.statut) && 
      ((form1.selectedStatus && (!userData.user.statut)) || ((!form1.selectedStatus) && userData.user.statut) || (form1.selectedStatus.id != userData.user.statut.id))
    ){
      return true;
    }

    if(
      (form1.selectedNiveau || userData.user.eleve.niveau) && 
      ((form1.selectedNiveau && (!userData.user.eleve.niveau)) || ((!form1.selectedNiveau) && userData.user.eleve.niveau) || (form1.selectedNiveau.id != userData.user.eleve.niveau.id))
    ){
      return true;
    }


    if(
      (form1.selectedClasse || userData.user.eleve.classe) && 
      ((form1.selectedClasse && (!userData.user.eleve.classe)) || ((!form1.selectedClasse) && userData.user.eleve.classe) || (form1.selectedClasse.id != userData.user.eleve.classe.id))
    ){
      return true;
    }


    if(
      (form1.selectedBranche || userData.user.eleve.branche) && 
      ((form1.selectedBranche && (!userData.user.eleve.branche)) || ((!form1.selectedBranche) && userData.user.eleve.branche) || (form1.selectedBranche.id != userData.user.eleve.branche.id))
    ){
      return true;
    }

    return false;
  }

  const handleStep1InfosUpdate = () => {
    if(!checkRightToUpdate(userData.user.infos_basic_updated_at)){
      Alert.alert("Délai d'attente", "Le délai de " + delayBetweenTwoPrincipalesInfosUpdates + " mois entre deux modifications n'est pas encore écoulé!", [{text: 'Ok', onPress: () => {}}]);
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
              phoneNumber: form1.pays.indicatif.trim() + form1.phoneNumber.replace(/\s/g, ""), step:2});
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
      setForm1({...form1, step: 3});
    }else{
      setToLoad(<Loading callback={requestPrincipalesInfosUpdate}/>); 
      setIsLoading2(true);
    }
  }



  const pickNewProfil = async () => {
     // No permissions request is necessary for launching the image library
     let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  }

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

  }

  const requestPhotoProfilChange = async () => {
    if (image){

      try{
        await MediaLibrary.requestPermissionsAsync(false);
        const album = await MediaLibrary.createAssetAsync(image);
        console.log('photo profil saved' + album);

        /*console.log(album);
        console.log(image);*/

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
    let now = new Date().getTime();
    lastUpdate = new Date(lastUpdate).getTime();
    let diff = now - lastUpdate;
    let jours = diff/(24*60*60*1000);
    if (jours > (delayBetweenTwoPrincipalesInfosUpdates * 30)){
        return true;
    }else{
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
      selectedStatus: userData.user.statut,
      selectedNiveau: (userData.user.eleve ? userData.user.eleve.niveau : null),
      selectedClasse: (userData.user.eleve ? userData.user.eleve.classe : null),
      selectedBranche: (userData.user.eleve ? userData.user.eleve.branche : null),
      isStaticStatus: true,
      staticStatus: printClasse(userData),
      step: 1,
    });

    setForm1Error({
      prenomError: false,
      nomError: false,
      emailError: false,
      phoneNumberError: false,
      statusError: false,
      niveauError: false,
      classeError: false,
      brancheError: false
    });

    setForm1ErrorMessage({
      prenomErrorMessage: "",
      nomErrorMessage: "",
      emailErrorMessage: "",
      phoneNumberErrorMessage: "",
      statusErrorMessage: "",
      niveauErrorMessage: "",
      classeErrorMessage: "",
      brancheErrorMessage: ""
    });

    setHasRelated({
      hasRelatedNiveau: false,
      hasRelatedClasse: false,
      hasRelatedBranche: false
    });
  }

  const printClasseFromForm = () => {
    let classe = "";

    if(form1.selectedClasse){
      classe = form1.selectedClasse.nom;
    }
    
    if (form1.selectedBranche) {
        classe = classe + " " + form1.selectedBranche.nom;
    }
    
    return classe;
  }

  const goBackToStep1 = () => {
    setForm1({...(form1SavedState.current), isStaticStatus: (printClasseFromForm()?true:false), staticStatus: printClasseFromForm()});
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
        first_name: form1.prenom,
        last_name: form1.nom,
        email: form1.email,
        tel: form1.phoneNumber,
        indicatif: form1.pays.indicatif,
        statut: form1.selectedStatus.id,
        niveau: (form1.selectedNiveau? form1.selectedNiveau.id : null),
        classe: (form1.selectedClasse? form1.selectedClasse.id : null),
        branche: (form1.selectedBranche? form1.selectedBranche.id : null),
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
                selectedStatus: u.user.statut,
                selectedNiveau: u.user.eleve.niveau,
                selectedClasse: u.user.eleve.classe,
                selectedBranche: u.user.eleve.branche,
                isStaticStatus: (printClasse(u)?true:false),
                staticStatus: printClasse(u),
                step: 1
              });
              return {...u};
            });
          }
        })
        .catch((err) => navigation.navigate('logout'))
      }else{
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
        }else{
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
              <Text style={{fontWeight: "bold", fontSize: 20, color: "white", }}>
                {item.value.substring(0, item.value.indexOf('points') + 'points'.length)}
              </Text>
              <Text style={{fontSize: 18, color: "white"}}>
                {item.value.substring(item.value.indexOf('points') + 'points'.length)}
              </Text>
            </Text> 
            : 
            <Text style={{fontSize: 18, color: "white"}}>
                {item.value}
            </Text>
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
    let authorizations = userData.user.eleve.authorizations;
    if (!authorizations){
      return null;
    }

    for (let i=0; i < authorizations.length; i++) {
      toRender.push(
          <Text key={"auth"+i} style={styles.bullText}>
            {authorizations[i].nom}
          </Text>
      );
    }

    return (<View style={styles.bullTextsContainer}>{toRender}</View>);
  };
  

  return (

  <ScrollView>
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

          {image?
            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItes: 'center', marginTop: 5}}>
              <TouchableOpacity 
                onPress = {() => {
                            setIsLoading2(true);
                            setToLoad(<Loading callback={() => requestPhotoProfilChange()}/>);
                          }} 
                style={{padding: 2}}>
                <Ionicons name='checkmark-circle-outline' color='green' size={30}/>
              </TouchableOpacity> 

              <TouchableOpacity 
                onPress = {() => {setImage(null);}} 
                style={{padding: 2}}>
                <Ionicons name='close-circle-outline' color='red' size={30}/>
              </TouchableOpacity> 
            </View>
            : ''
          }
        </View>

        {userData.user.eleve && userData.user.eleve.mode_discret?
          <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
            <Ionicons name='body-outline' color='black' size={20}/>
            <Text style={styles.smallText}>privée</Text>
          </View> :
          <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
            <Ionicons name='earth' color='black' size={20}/>
            <Text style={styles.smallText}>publique</Text>
          </View>     
        }
      </View>



      <View style={{...styles.pack, marginTop: 50}}>
            <Text style={styles.infosHeader}>
              <Ionicons name="star" color="black" size={30} />
              {" Score"}
            </Text>
            <TouchableOpacity onPress={() => setIsScoreModalVisible(true)} style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "nowrap"}}>
              {userData.user.eleve
               ?
                (((userData.user.eleve.reputation > -1000) && (userData.user.eleve.reputation < 10000))? 
                <Text>
                  <Text style={{fontWeight: "bold", fontSize: 100, }}>{userData.user.eleve.reputation}</Text>
                  <Text style={{fontWeight: "bold", fontSize: 20, }}>points</Text>
                </Text>
                : (((userData.user.eleve.reputation <= -1000) || (userData.user.eleve.reputation >= 10000)) ?
                  <Text>
                    <Text style={{fontWeight: "bold", fontSize: 80, }}>{userData.user.eleve.reputation}</Text>
                    <Text style={{fontWeight: "bold", fontSize: 15, }}>points</Text>
                  </Text>
                  : <Text>.......</Text>
                  )) 
                : <Text>.......</Text>
              }
              <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                <Ionicons name='body-outline' color='black' size={20}/>
                <Text style={styles.smallText}>privée</Text>
              </View>
            </TouchableOpacity>
      </View>

    
      <View style={styles.pack}>
        <View style={{flexDirection: "row", alignItems: "center"}}>
          <Text style={styles.packHeader}>Infos principales  </Text>
          <TouchableOpacity onPress={() => setIsPrincipalesInfosModalVisible(true)}>
            <Ionicons name="pencil-sharp" color="black" size={30}/>
          </TouchableOpacity>
        </View>
        
        <View style={styles.infoSection}>
            <View style={{flexDirection: "column"}}>
              <Text style={styles.infosHeader}>
                <Ionicons name='person-circle-outline' color='black' size={30}/>
                {" Nom"}
              </Text>
              <Text style={styles.info}>
                {userData.user.first_name + " " + userData.user.last_name}
              </Text>
            </View>

            {userData.user.eleve && userData.user.eleve.mode_discret?
              <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                <Ionicons name='body-outline' color='black' size={20}/>
                <Text style={styles.smallText}>privée</Text>
              </View> :
              <View style={{flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
                <Ionicons name='earth' color='black' size={20}/>
                <Text style={styles.smallText}>publique</Text>
              </View>      
            }
        </View>
        
        
        <View style={styles.infoSection}>
            <View style={{flexDirection: "column"}}>
              <Text style={styles.infosHeader}>
                <Ionicons name='mail' color='black' size={30}/>
                {" Email"}
              </Text>
              <Text style={styles.info}>
                {userData.user.email}
              </Text>
            </View>
            <View style={{flexDirection: "column", alignItems: "center"}}>
                <Ionicons name='body-outline' color='black' size={20}/>
                <Text style={styles.smallText}>privée</Text>
            </View>
        </View>


        <View style={styles.infoSection}>
            <View style={{flexDirection: "column"}}>
              <Text style={styles.infosHeader}>
                <Ionicons name='call' color='black' size={30}/> 
                {" Téléphone"}
              </Text>
              <Text style={styles.info}>
                {userData.user.tel}
              </Text>
            </View>
            <View style={{flexDirection: "column", alignItems: "center"}}>
                <Ionicons name='body-outline' color='black' size={20}/>
                <Text style={styles.smallText}>privée</Text>
            </View>
        </View>
  
  
        <View style={styles.infoSection}>
            <View style={{flexDirection: "column"}}>
              <Text style={styles.infosHeader}>
                <Ionicons name='ribbon' color='black' size={30}/>
                {" Statut"}
              </Text>
              <Text style={styles.info}>
                {userData.user.statut.nom}
              </Text>
            </View>
            <View style={{flexDirection: "column", alignItems: "center"}}>
              <Ionicons name='earth' color='black' size={20}/>
              <Text style={styles.smallText}>publique</Text>
            </View>
           
        </View>
        
        <View style={styles.infoSection}>
            <View style={{flexDirection: "column"}}>
              <Text style={styles.infosHeader}>
                <Ionicons name='home' color='black' size={30}/>
                {" Classe"}
              </Text>
              <Text style={styles.info}>
                {printClasse(userData)}
              </Text>
            </View>
            <View style={{flexDirection: "column", alignItems: "center"}}>
                <Ionicons name='earth' color='black' size={20}/>
                <Text style={styles.smallText}>publique</Text>
            </View>
           
        </View>
      </View>


      <View style={styles.miniContainer}>    

      <View style={{...styles.infoSection, marginTop: 15}}>
          <View style={{flexDirection: "column"}}>
            <Text style={styles.infosHeader}>
                <Ionicons name="disc-outline" color="black" size={30} />
                {" Identifiant  "}
            </Text>
            <Text style={styles.info}>@{userData.user.username ? userData.user.username : "student"+userData.user.id}</Text>
          </View>
          <View style={{flexDirection: "column", alignItems: "center"}}>
              <Ionicons name='earth' color='black' size={20}/>
              <Text style={styles.smallText}>publique</Text>
          </View>
      </View>


      <View style={{...styles.infoSection, marginTop: 15}}>
          <View style={{flexDirection: "column"}}>
            <View style={{flexDirection: "row"}}>
              <Text style={styles.infosHeader}>
                <Ionicons name="key" color="black" size={30} />
                {" Mot de passe  "}
              </Text>
              <TouchableOpacity onPress={() => setIsPasswordModalVisible(true)}>
                <Ionicons name="pencil-sharp" color="black" size={30}/>
              </TouchableOpacity>
            </View>
            <Text style={styles.info}>{"..........................."}</Text>
          </View>
          <View style={{flexDirection: "column", alignItems: "center"}}>
            <Ionicons name='body-outline' color='black' size={20}/>
            <Text style={styles.smallText}>privée</Text>
          </View>
      </View>

      {(userData.user.eleve && userData.user.eleve.authorizations && (userData.user.eleve.authorizations.length > 0)) &&
        <View style={{flexDirection: "column", marginTop: 15}}>
            
              <Text style={styles.infosHeader}>
                  <Ionicons name="flag" color="black" size={30} />
                  {" Autorisations de votes"}
              </Text>
              <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "nowrap"}}>
                {authorizations}

                <View style={{flexDirection: "column", alignItems: "center"}}>
                  <Ionicons name='body-outline' color='black' size={20}/>
                  <Text style={styles.smallText}>privée</Text>
                </View>
              </View>
        </View>
      }
      
      
      <View style={{flexDirection: "column"}}>
        <View style={{...styles.infoSection, marginTop: 15}}>
          <View style={{flexDirection: "column", alignItems: "flex-start"}}>
            <Text style={styles.infosHeader}>
              <Ionicons name="eye-off" color="black" size={30}/>
              {" mode discret"}
            </Text>
            <Switch trackColor={{false: "gray", true: "green"}} 
                    onValueChange={updateModeDiscret}
                    value={modeDiscret}
            />

          </View>
          <View style={{flexDirection: "column", alignItems: "center"}}>
            <Ionicons name='body-outline' color='black' size={20}/>
            <Text style={styles.smallText}>privée</Text>
          </View>
        </View>
        <Text style={styles.smallText}>
          Lorsque vous activez ce mode, {"\n"}
          vos publications seront anonymisées et certaines infos de votre profil deviennent privées.
        </Text>
      </View>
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
                      <Text style={{fontWeight: "bold", fontSize:20,}}>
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
                      <Text style={{...styles.normalText, marginTop: 10}}>
                        Partagez des solutions et gagnez des points. Avec un peu de chance vous pourrez gagner le pass supporter ou d'autres récompenses. 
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
                        <Text style={{fontWeight: "bold", fontSize:20,}}>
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
                      <Text style={styles.normalText}>Veuillez définir votre mot de passe.</Text>  
                      
                      <SettingNewPassword  form={formForgottenPwd} setForm={setFormForgottenPwd} actionInSuccess={() => {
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
                      <Text style={{fontWeight: "bold", fontSize:20,}}>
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
                        <Text style={styles.sectionHeader}>Actuel mot de passe</Text>
                        <TextInput 
                          style={styles.sectionField}
                          onChangeText={updateLastPwd}
                          value={formPwd.lastPwd}
                          secureTextEntry={true}
                        />
                    </View>
                    <View style={styles.section}>
                        <Text style={styles.sectionHeader}>Nouveau mot de passe</Text>
                        <TextInput 
                          style={styles.sectionField}
                          onChangeText={updateNewPwd}
                          value={formPwd.newPwd}
                          secureTextEntry={true}
                        />
                    </View>
                    <View style={styles.section}>
                        <Text style={styles.sectionHeader}>Confirmer le nouveau</Text>
                        <TextInput 
                          style={styles.sectionField}
                          onChangeText={updateConfPwd}
                          value={formPwd.confirmation}
                          secureTextEntry={true}
                        />
                    </View>
                    {formPwd.error? <Text style={styles.error}>{formPwd.errorMessage}</Text>: ''}
                    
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
                            <Text style={styles.btnText}>
                              Changer
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity onPress={() => cancelPwdChange()} style={{...styles.btn, backgroundColor: 'red'}}>
                            <Text style={styles.btnText}>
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
                <View style={{bottom: 30, flexDirection:"row", justifyContent: "space-around"}}>
                    <TouchableOpacity onPress={() => setIsPhotoModalVisible(false)} style={{paddingVertical: 10}}>
                        <Text style={{...styles.normalText, color: "white"}}>
                            <Ionicons name="arrow-undo-outline" color="white" size={20}/>
                            {" retour"}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => pickNewProfil()} style={{paddingVertical: 10}}>
                        <Text style={{...styles.normalText, color: "white"}}>
                            <Ionicons name="pencil-sharp" color="white" size={20}/>
                            {" modifier"}
                        </Text>
                    </TouchableOpacity>
                    {userData.user.photo &&
                      <TouchableOpacity onPress={() => requestPhotoProfilDelete()} style={{paddingVertical: 10}}>
                          <Text style={{...styles.normalText, color: "white"}}>
                              <Ionicons name="trash" color="white" size={20}/>
                              {" supprimer"}
                          </Text>
                      </TouchableOpacity>
                    }
                </View>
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
                      <Text style={{fontWeight: "bold", fontSize:20,}}>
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
                        <Text style={{fontWeight: "bold", fontSize:20,}}>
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

                    <Text style={styles.normalText}>Les infos que vous soumettez ne seront pas modifiables pendant <Text>{delayBetweenTwoPrincipalesInfosUpdates} mois</Text>. Veuillez bien vérifier avant de soumettre.</Text>
                    
                    <FormInscription navigation={navigation} form1={form1} setForm1={setForm1} 
                                  form1Error={form1Error} setForm1Error={setForm1Error}
                                  form1ErrorMessage={form1ErrorMessage} setForm1ErrorMessage={setForm1ErrorMessage}
                                  hasRelated={hasRelated} setHasRelated={setHasRelated}
                    />
                    <View style={{flexDirection: "row", justifyContent: "space-around"}}>
                          <TouchableOpacity
                            onPress={() => handleStep1InfosUpdate()}
                              style={{...styles.btn, backgroundColor: green}}
                          >
                            <Text style={styles.btnText}>
                              Modifier
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity onPress={() => cancelInfosPrincipalesUpdate()} style={{...styles.btn, backgroundColor: 'red'}}>
                            <Text style={styles.btnText}>
                              Annuler
                            </Text>
                          </TouchableOpacity>
                    </View>
                </ScrollView>
                }

                {form1.step == 2 && 
                <ScrollView>
                    <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                        <Text style={{fontWeight: "bold", fontSize:20,}}>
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

                    <Text style={styles.normalText}>Veuillez confirmer les infos que vous avez soumises. Elles ne seront pas modifiables pendant <Text style={{fontWeight: "bold"}}>{delayBetweenTwoPrincipalesInfosUpdates} mois</Text>.</Text>                    
                    
                    <ConfirmFormInscription form1={form1}/>
                    
                    <View style={{flexDirection: "row", justifyContent: "space-around"}}>
                          <TouchableOpacity
                            onPress={() => handleConfirmation()}
                              style={{...styles.btn, backgroundColor: green}}
                          >
                            <Text style={styles.btnText}>
                              Confirmer
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity onPress={() => goBackToStep1()} style={{...styles.btn, backgroundColor: 'red'}}>
                            <Text style={styles.btnText}>
                              Corriger
                            </Text>
                          </TouchableOpacity>
                    </View>
                </ScrollView>
                }

                {form1.step == 3 &&
                <ScrollView>
                    <EmailValidation email={form1.email} 
                      actionInSuccess={() => {
                        setToLoad(<Loading callback={() => requestPrincipalesInfosUpdate()}/>); 
                        setIsLoading2(true);
                      }} 
                      actionInFailure={() => setForm1({...form1, step: 2})}
                    />
                </ScrollView> 
                }
                  </View>
              </View>
          </Modal>
        </View>
      }

    </View>
  </ScrollView>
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
    backgroundColor: lightBlue,
  },
  packHeader: {
    fontWeight: "700",
    fontSize: 18,
  },
  infosHeader: {
    fontSize: 18,
  },
  info: {
    fontWeight: "700",
    fontSize: 18,
  },
  infoSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  smallText: {
    fontSize: 11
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
  }



});
export default ProfileScreen;
