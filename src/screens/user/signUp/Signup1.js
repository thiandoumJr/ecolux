import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  Image,
  View,
  ScrollView,
  TouchableOpacity
} from "react-native";
import {Picker} from '@react-native-picker/picker';
import { API_SERVER, gray, green } from "../../../../assets/constants";


/* <> </> */
const SignUp1Screen = ({navigation}) => {

  //Rule: Don't use Hooks or Call set inside another block level than function component block level  
  const [form1, setForm1] = useState({
    prenom: "",
    nom: "",
    phoneNumber: "",
    selectedStatus: null,
    selectedNiveau: null,
    selectedClasse: null,
    selectedBranche: null
  });
  const [allData, setAllData] = useState({
    statuses: [],
    niveaux: [],
    classes: [],
    branches: [],
    dataGot: false
  });
  const [rendered, setRendered] = useState({
    renderedNiveaux: [<Picker.Item label="niveau" value="" key='0'/>],
    renderedClasses: [<Picker.Item label="classe" value="" key='0'/>],
    renderedBranches: [<Picker.Item label="branche" value="" key='0'/>]
  });
  const [hasRelated, setHasRelated] = useState({
    hasRelatedNiveau: false,
    hasRelatedClasse: false,
    hasRelatedBranche: false
  });
  const [form1Error, setForm1Error] = useState({
    prenomError: false,
    nomError: false,
    phoneNumberError: false,
    statusError: false,
    niveauError: false,
    classeError: false,
    brancheError: false
  });
  const [form1ErrorMessage, setForm1ErrorMessage] = useState({
    prenomErrorMessage: "",
    nomErrorMessage: "",
    phoneNumberErrorMessage: "",
    statusErrorMessage: "",
    niveauErrorMessage: "",
    classeErrorMessage: "",
    brancheErrorMessage: ""
  });


  useEffect(() => {
    if(!allData.dataGot){
      getAllStatus();
    }
  }, []
  );

  const getAllStatus = async () => {
    fetch(API_SERVER + '/api/statuts/tout')
    .then((response) => response.json())
    .then((objectResponse) => {
      console.log(objectResponse); 

      setAllData({
        statuses: objectResponse.statuts,
        niveaux: objectResponse.niveaux,
        classes: objectResponse.classes,
        branches: objectResponse.branches,
        dataGot: true
      });
    })
    .catch((error) => console.log(error));
  }

  const checkPhoneNumberExistence = async (tel) => {
    fetch(API_SERVER + '/api/utilisateurs/exists/'+tel)
    .then((response) => response.json())
    .then((response) => {
      response = JSON.parse(response);
      console.log(response); 
      if(response){
        if(response["userExists"] == true){
          setForm1Error((f) => {let obj = {...f, phoneNumberError: true}; return obj;});
          setForm1ErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: 'Un compte est déjà associé à ce numéro!'}; return obj;});
          console.log('Phone number already exists!');
        }else{
          setForm1Error((f) => {let obj = {...f, phoneNumberError: false}; return obj;});
          setForm1ErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: ''}; return obj;});
          console.log('Total Success!');
          navigation.navigate('sign_up_2',{form1: form1});
        }
      }
    })
    .catch((error) => console.log(error));
  }

  const updatePrenom = (text) => {
    setForm1({...form1, prenom: text});

    if(form1Error.prenomError) {
      setForm1Error((f) => {let obj = {...f, prenomError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, prenomErrorMessage: ""}; return obj;});
    }
  }

  const updateNom = (text) => {
    setForm1({...form1, nom: text});

    if(form1Error.nomError) {
      setForm1Error((f) => {let obj = {...f, nomError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, nomErrorMessage: ""}; return obj;});
    }
  }

  const updatePhoneNumber = (text) => {
    setForm1({...form1, phoneNumber: text});

    if(form1Error.phoneNumberError) {
      setForm1Error((f) => {let obj = {...f, phoneNumberError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: ""}; return obj;});
    }
  }

  const printAllStatus = () => {
    let toRender = [<Picker.Item label='---' value='' key='0' />];
    for(let i=0; i<allData.statuses.length; i++){
        toRender.push(<Picker.Item label={allData.statuses[i].nom} value={allData.statuses[i]} key={allData.statuses[i].id} />);
    }

    return toRender;
  }


  const updateStatus = (statusToSet) => {
    setForm1({...form1, selectedStatus: statusToSet, selectedNiveau: null, selectedClasse: null, selectedBranche: null});
    chooseRelatedNiveaux(statusToSet);

    if(form1Error.statusError){
      setForm1Error((f) => {let obj = {...f, statusError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, statusErrorMessage: ""}; return obj;});
    }
  }

  const chooseRelatedNiveaux = (status) => {
    let toRender = [<Picker.Item label="---" value="" key='0'/>];
    if(status) {
      for(let i=0; i<allData.niveaux.length; i++){
        if(status.niveaux.includes(allData.niveaux[i].id)){
          toRender.push(<Picker.Item label={allData.niveaux[i].nom} value={allData.niveaux[i]} key={allData.niveaux[i].id} />);
        }
      }
    }

    if(toRender.length > 1){
      setHasRelated({hasRelatedNiveau: true, hasRelatedClasse: false, hasRelatedBranche: false});
    }else{
      setHasRelated({hasRelatedNiveau: false, hasRelatedClasse: false, hasRelatedBranche: false});
    }

    setRendered({
      renderedNiveaux: toRender, 
      renderedClasses: [<Picker.Item label="---" value="" key='0'/>],
      renderedBranches: [<Picker.Item label="---" value="" key='0'/>]  
    });
  }

  const updateNiveau = (niveauToSet) => {
    setForm1({...form1, selectedNiveau: niveauToSet, selectedClasse: null, selectedBranche: null});
    chooseRelatedClasses(niveauToSet);

    if(form1Error.niveauError) {
      setForm1Error((f) => {let obj = {...f, niveauError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, niveauErrorMessage: ""}; return obj;});
    }
  }

  const chooseRelatedClasses = (niveau) => {
    let toRender = [<Picker.Item label="---" value="" key='0'/>];
    if(form1.selectedStatus && form1.selectedStatus.id != 3) { //Different de professeur
      if(niveau) {
        for(let i=0; i<allData.classes.length; i++){
          if(allData.classes[i].niveau == niveau.id){
            toRender.push(<Picker.Item label={allData.classes[i].nom} value={allData.classes[i]} key={allData.classes[i].id} />);
          }
        } 
      }
    }

    if(toRender.length > 1){
      setHasRelated({...hasRelated, hasRelatedClasse: true, hasRelatedBranche: false});
    }else{
      setHasRelated({...hasRelated, hasRelatedClasse: false, hasRelatedBranche: false});
    }

    setRendered({
      ...rendered, 
      renderedClasses: toRender,
      renderedBranches: [<Picker.Item label="---" value="" key='0'/>]  
    });
  }


  const updateClasse = (classeToSet) => {
    setForm1({...form1, selectedClasse: classeToSet, selectedBranche: null});
    chooseRelatedBranches(classeToSet);

    if(form1Error.classeError) {
      setForm1Error((f) => {let obj = {...f, classeError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, classeErrorMessage: ""}; return obj;});
    }
  }


  const chooseRelatedBranches = (classe) => {
    let toRender = [<Picker.Item label="---" value="" key='0'/>];
    if(form1.selectedStatus && form1.selectedStatus.id != 3) { //Different de professeur
      if(classe) {
        for(let i=0; i<allData.branches.length; i++){
          if(allData.branches[i].classe == classe.id){
            toRender.push(<Picker.Item label={allData.branches[i].nom} value={allData.branches[i]} key={allData.branches[i].id} />);
          }
        }
      }
    }

    if(toRender.length > 1){
      setHasRelated({...hasRelated, hasRelatedBranche: true});
    }else{
      setHasRelated({...hasRelated, hasRelatedBranche: false});
    }

    setRendered({
      ...rendered,
      renderedBranches: toRender
    });
  }

  const updateBranche = (brancheToSet) => {
    setForm1({...form1, selectedBranche: brancheToSet});

    if(form1Error.brancheError) {
      setForm1Error((f) => {let obj = {...f, brancheError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, brancheErrorMessage: ""}; return obj;});
    }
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
    setForm1Error((f) => {let obj = {...f, phoneNumberError: phoneNumberErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, phoneNumberErrorMessage: phoneNumberMess}; return obj;});


    let phone = form1.phoneNumber.replace(/\s/g,"");
    if(!phoneNumberErr){
      if((phone.length != 9) || (!phone.startsWith("7")) || (!phone.match(/[0-9]{9}/))){
        phoneNumberErr = true;
        phoneNumberMess = "Veuillez revoir votre numéro!"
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

    if(!(nomErr || prenomErr || phoneNumberErr || statusErr || niveauErr || classeErr || brancheErr)){
      setForm1((f)=>{return {...f, prenom: f.prenom.trim(), nom: f.nom.trim(), phoneNumber: f.phoneNumber.trim()}});
      return true;
    }else{
      return false;
    }
  }


  const handlePart1Signup = () => {
    if(validateFormBeforeSendingIt()){
      console.log('Correct Form!');
      checkPhoneNumberExistence(form1.phoneNumber.replace(/\s/g,""));
    }else{
      console.log('Wait! Incorrect Form!');
    }
  }
   


  return (
    <ScrollView>
    <View style={styles.container}>
      <View style={{width: '100%'}}>
      <Text style={styles.header}>Inscription</Text>
      <Text style={styles.texte}>Les infos que vous soumettez à l'inscription ne seront pas modifiables pendant <Text style={{fontWeight: 'bold'}}>3 mois</Text>. Veuillez bien vérifier avant de soumettre.
      </Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Prénom</Text>
        <TextInput style={styles.sectionField} onChangeText={updatePrenom} value={form1.prenom}/>
        {form1Error.prenomError?(<Text style={styles.error}>{form1ErrorMessage.prenomErrorMessage}</Text>):''}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Nom</Text>
        <TextInput style={styles.sectionField} onChangeText={updateNom} value={form1.nom}/>
        {form1Error.nomError?(<Text style={styles.error}>{form1ErrorMessage.nomErrorMessage}</Text>):''}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Téléphone</Text>
        <View style={{flexDirection: "row", justifyContent: 'space-between'}}>
          <View style={{width: '24%', flexDirection: "row", backgroundColor: "white", borderColor: 'black', borderWidth: 1, alignItems: 'center', paddingHorizontal: 3}}>
            <Image style={{width: 28, height: 20}} source={require('../../../../assets/snflag.png')}/>
            <Text style={{fontSize: 18}}> +221</Text>
          </View>
          <View style={{width: '74%'}}>
            <TextInput style={styles.sectionField} onChangeText={updatePhoneNumber} value={form1.phoneNumber}/>
          </View>
        </View>
        {form1Error.phoneNumberError?(<Text style={styles.error}>{form1ErrorMessage.phoneNumberErrorMessage}</Text>):''}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Statut</Text>
        <Picker style={styles.sectionField} 
                selectedValue={form1.selectedStatus} 
                onValueChange={(itemValue, itemIndefx) => updateStatus(itemValue)}
        >
          {printAllStatus()}
        </Picker>
        {form1Error.statusError?(<Text style={styles.error}>{form1ErrorMessage.statusErrorMessage}</Text>):''}
      </View>
      {hasRelated.hasRelatedNiveau ?
      (<View style={styles.section2}>
        <Text style={styles.sectionHeader}>Niveau</Text>
        <Picker style={styles.sectionField}
                selectedValue={form1.selectedNiveau} 
                onValueChange={(itemValue, itemIndex) => updateNiveau(itemValue)}>
          {rendered.renderedNiveaux}
        </Picker>
        {form1Error.niveauError?(<Text style={styles.error}>{form1ErrorMessage.niveauErrorMessage}</Text>):''}
      </View>) : ''}

      {hasRelated.hasRelatedNiveau && hasRelated.hasRelatedClasse ?
      (<View style={styles.section2}>
        <Text style={styles.sectionHeader}>Classe</Text>
        <Picker style={styles.sectionField}
                selectedValue={form1.selectedClasse} 
                onValueChange={(itemValue, itemIndex) => updateClasse(itemValue)}>
          {rendered.renderedClasses}
        </Picker>
        {form1Error.classeError?(<Text style={styles.error}>{form1ErrorMessage.classeErrorMessage}</Text>):''}
      </View>) : ''}

      {hasRelated.hasRelatedNiveau && hasRelated.hasRelatedClasse && hasRelated.hasRelatedBranche ?
      (<View style={styles.section2}>
        <Text style={styles.sectionHeader}>Branche</Text>
        <Picker style={styles.sectionField}
                selectedValue={form1.selectedBranche} 
                onValueChange={(itemValue, itemIndex) => updateBranche(itemValue)}>
          {rendered.renderedBranches}
        </Picker>
        {form1Error.brancheError?(<Text style={styles.error}>{form1ErrorMessage.brancheErrorMessage}</Text>):''}
      </View>) : ''}

      <TouchableOpacity style={styles.btn} onPress={() => handlePart1Signup()}>
          <Text style={styles.btnText}>m'inscrire</Text>
      </TouchableOpacity>
    </View>
    </ScrollView>
  )
}

export default SignUp1Screen;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: gray,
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
    fontWeight: 'bold',
    fontSize: 25,
    alignSelf: 'center'
  },
  texte: {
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
  sectionFieldChoice: {
    width: '100%',
    height: 40,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10
  },
  sectionSharedField: {
    width: '45%',
    height: 40,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10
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
  },
  error: {
    fontSize: 14,
    color: 'red'
  }

});