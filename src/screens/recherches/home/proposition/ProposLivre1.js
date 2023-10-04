import { Picker } from "@react-native-picker/picker";
import React, { useState, useEffect } from "react";
import {
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import CheckBox from "expo-checkbox";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";
import Step from "../../../../components/other/Step";
import { API_SERVER, blue, gray, green } from "../../../../../assets/constants";

const ProposLivre1 = ({ navigation }) => {
  const [form1, setForm1] = useState({
    nom: "",
    nbPage: 0,
    nbChapitre: 0,
    est_corrige: null,
    selectedMatiere: null,
    selectedClasse: null,
    selectedBranches: [],
    classeBranches: [],
    classeBranchesSelection: [],
    branchesToRender: [],
  });

  const [itemsMatiere, setItemsMatiere] = useState([]);
  const [itemsClasse, setItemsClasse] = useState([]);

  const [form1Error, setForm1Error] = useState({
    nomError: false,
    matiereError: false,
    classeError: false,
    nbPageError: false,
    nbChapitreError: false,
    correctedError: false,
  });
  const [form1ErrorMessage, setForm1ErrorMessage] = useState({
    nomErrorMessage: "",
    matiereErrorMessage: "",
    classeErrorMessage: "",
    nbPageErrorMessage: "",
    nbChapitreErrorMessage: "",
    correctedErrorMessage: "",
  });

  const [data, setData] = useState({});

  useEffect(() => {
    if(!data.matieres) {
      requestData();
      console.log('Data requested!');
    }else if(itemsMatiere.length == 0){
      defineItemsMatiere();
      defineItemsClasse();
      console.log('Items defined!');
    }

  }, [data, itemsMatiere]
  );

  const requestData = async () => {
    fetch(API_SERVER + '/api/classes-matieres/')
    .then((response) => response.json())
    .then((objectResponse) => {
      console.log(objectResponse); 
      setData(objectResponse);
    })
    .catch((error) => console.log(error));
  }


const defineItemsMatiere = () => {
  let toAdd = [<Picker.Item label="---" value={null} key='0'/>];
  for (let i = 0; i < data.matieres.length; i++) {
    toAdd.push(<Picker.Item label={data.matieres[i].nom} value={data.matieres[i]} key={data.matieres[i].id}/>);
  }
  setItemsMatiere(toAdd);
}

const defineItemsClasse = () => {
  let toAdd = [<Picker.Item label="---" value={null} key='0'/>];
  for (let i = 0; i < data.classes.length; i++) {
    toAdd.push(<Picker.Item label={data.classes[i].nom} value={data.classes[i]} key={data.classes[i].id}/>);
  }
  setItemsClasse(toAdd);
}

//Permet de recuperer les branches associees a la classe 
const getClasseBranches = () => {
    setForm1((f)=>{
      if((!f.selectedClasse.branches) || (f.selectedClasse.branches.length == 0)){
        return {...f, classeBranches:[]};
      }else{
        let branches = [];
        for(let i=0; i<f.selectedClasse.branches.length; i++){
          for(let j=0; j<data.branches.length; j++){
            if(f.selectedClasse.branches[i] == data.branches[j].id){
              branches.push(data.branches[j]);
              break;
            }
          }
      }
      return {...f, classeBranches:[...branches]}
    }
  });
}

const defineItemsBranche = () => {
  getClasseBranches();

  //initializing branches selection
  setForm1((f) => {
  let set=[];
  for (let i=0; i<f.classeBranches.length; i++){
    set[i]=false;
  }
  if (set.length == 0) {
    return {...f, classeBranchesSelection:[]};
  } else {
    return {...f, classeBranchesSelection:[...set]};
  }
  });

  //define branches rendering
  setForm1((f) => {
  let set=[];
  for (let i=0; i<f.classeBranches.length; i++){
    set[i]=(
      <View style={styles.box}>
        <CheckBox key={f.classeBranchesSelection[i].id} value={f.classeBranchesSelection[i]} onValueChange={(newValue)=>updateBrancheSelection(newValue, i)} color={blue}/>
        <Text style={styles.textBox}> {f.classeBranches[i].nom}</Text>
      </View>
    );
  }
  if (set.length == 0) {
    return {...f, branchesToRender:[]};
  } else {
    return {...f, branchesToRender:[...set]};
  }
  });
}

const updateBrancheSelection = (selection, key) => {
  setForm1((f)=>{
    let set1 = [], set2 = [];
    for (let i = 0; i < key; i++) {
      set1[i] = f.classeBranchesSelection[i];
      set2[i] = f.branchesToRender[i];
    }
    set1[key] = selection;
    set2[key] = (
      <View style={styles.box}>
        <CheckBox key={f.classeBranchesSelection[key].id} value={selection} onValueChange={(newValue)=>updateBrancheSelection(newValue, key)} color={blue}/>
        <Text style={styles.textBox}> {f.classeBranches[key].nom}</Text>
      </View>
    );
    for (let i = key+1; i < f.classeBranchesSelection.length; i++) {
      set1[i] = f.classeBranchesSelection[i];
      set2[i] = f.branchesToRender[i];
    }
    return {...f, classeBranchesSelection: [...set1], branchesToRender:[...set2]};
  });

  getSelectedBranches();

  if(form1Error.classeError) {
    setForm1Error((f) => {let obj = {...f, classeError: false}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, classeErrorMessage: ""}; return obj;});
  }
}

  const updateMatiere = (matiere) => {
    setForm1((f) => {
      return {...f, selectedMatiere: matiere}
    });

    if(form1Error.matiereError) {
      setForm1Error((f) => {let obj = {...f, matiereError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, matiereErrorMessage: ""}; return obj;});
    }
  }

  const updateClasse = (classe) => {
    setForm1((f) => {
      return {...f, selectedClasse: classe};
    });
    defineItemsBranche();

    if(form1Error.classeError) {
      setForm1Error((f) => {let obj = {...f, classeError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, classeErrorMessage: ""}; return obj;});
    }
  }

  const updateNom = (value) => {
    setForm1((f) => {
      return {...f, nom: value};
    });

    if(form1Error.nomError) {
      setForm1Error((f) => {let obj = {...f, nomError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, nomErrorMessage: ""}; return obj;});
    }
  }

  const updateNbPage = (value) => {
    setForm1((f) => {
      return {...f, nbPage: value};
    });

    if(form1Error.nbPageError) {
      setForm1Error((f) => {let obj = {...f, nbPageError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, nbPageErrorMessage: ""}; return obj;});
    }
  }

  const updateNbChapitre = (value) => {
    setForm1((f) => {
      return {...f, nbChapitre: value};
    });

    if(form1Error.nbChapitreError) {
      setForm1Error((f) => {let obj = {...f, nbChapitreError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, nbChapitreErrorMessage: ""}; return obj;});
    }
  }

  const updateCorrected = (value) => {
    setForm1((f) => {
      return {...f, est_corrige: value};
    });

    if(form1Error.correctedError) {
      setForm1Error((f) => {let obj = {...f, correctedError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, correctedErrorMessage: ""}; return obj;});
    }
  }

  const handlePart1Propos = () => {
    if(validateFormBeforeSendingIt()){
      console.log('Correct Form!');
      console.log(form1);
      navigation.navigate('prop_livre2', {form1: form1});
    }else{
      console.log('Wait! Incorrect Form!');
    }
  }

  const validateFormBeforeSendingIt = () => {
    let nomErr, nomMess;
    if(form1.nom){
      if(form1.nom.trim().length == 0){
        nomErr = true;
        nomMess = "Veuillez renseigner le nom du livre!"; 
      }else{
        nomErr = false;
        nomMess = "";
      }
    }else{
      nomErr = true;
      nomMess = "Veuillez renseigner le nom du livre!";
    }
    setForm1Error((f) => {let obj = {...f, nomError: nomErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, nomErrorMessage: nomMess}; return obj;});


    let matiereErr, matiereMess;
    if(form1.selectedMatiere){
        if(form1.selectedMatiere.id == 0){
          matiereErr = true;
          matiereMess = "Quelle est la discipline traitée?";
        }else{
          matiereErr = false;
          matiereMess = "";
        }
    }else{
        matiereErr = true;
        matiereMess = "Quelle est la discipline traitée?";
    }
    setForm1Error((f) => {let obj = {...f, matiereError: matiereErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, matiereErrorMessage: matiereMess}; return obj;});


    let classeErr, classeMess;
    if(form1.selectedClasse){
        if(form1.selectedClasse.id == 0){
          classeErr = true;
          classeMess = "A quelles classes est destiné le livre?";
        }else{
          if(form1.classeBranches && (form1.classeBranches.length > 0)){
            if(form1.classeBranchesSelection.find((e)=> e==true)){
              classeErr = false;
              classeMess = "";
            }else{
              classeErr = true;
              classeMess = "A quelles classes est destiné le livre?";
            }
          }else{
            if(form1.classeBranches){
              classeErr = false;
              classeMess = "";
            }
          }
        }
    }else{
        classeErr = true;
        classeMess = "A quelles classes est destiné le livre?";
    }
    setForm1Error((f) => {let obj = {...f, classeError: classeErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, classeErrorMessage: classeMess}; return obj;});

 
    let nbPageErr, nbPageMess;
    if(form1.nbPage){
      if((isNaN(Number(form1.nbPage.trim()))) || (Number(form1.nbPage.trim()) <= 0)){
        nbPageErr = true;
        nbPageMess = "Veuillez renseigner un nombre!"; 
      }else{
        nbPageErr = false;
        nbPageMess = "";
      }
    }else{
      nbPageErr = true;
      nbPageMess = "Veuillez renseigner un nombre!";
    }
    setForm1Error((f) => {let obj = {...f, nbPageError: nbPageErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, nbPageErrorMessage: nbPageMess}; return obj;});


    let nbChapitreErr, nbChapitreMess;
    if(form1.nbChapitre){
      if((isNaN(Number(form1.nbChapitre.trim()))) || (Number(form1.nbChapitre.trim()) <= 0)){
        nbChapitreErr = true;
        nbChapitreMess = "Veuillez renseigner un nombre!"; 
      }else{
        nbChapitreErr = false;
        nbChapitreMess = "";
      }
    }else{
      nbChapitreErr = true;
      nbChapitreMess = "Veuillez renseigner un nombre!";
    }
    setForm1Error((f) => {let obj = {...f, nbChapitreError: nbChapitreErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, nbChapitreErrorMessage: nbChapitreMess}; return obj;});

    let correctedErr, correctedMess;
    if((form1.est_corrige == true) || (form1.est_corrige == false)){
        correctedErr = false;
        correctedMess = "";
    }else{
        correctedErr = true;
        correctedMess = "Veuillez indiquer si le livre est corrigé!";          
    }
    setForm1Error((f) => {let obj = {...f, correctedError: correctedErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, correctedErrorMessage: correctedMess}; return obj;});

    if(!(nomErr || classeErr || matiereErr || nbPageErr || nbChapitreErr || correctedErr)){
      return true;
    }else{
      return false;
    }
  }

  const getSelectedBranches = () => {
    setForm1((f) => {
      let set = [];
      for (let i = 0; i < f.classeBranchesSelection.length; i++) {
        if (f.classeBranchesSelection[i] == true) {
          set.push(f.classeBranches[i]);
        }
      }
      return {...f, selectedBranches: [...set]}
    });
  }
  


  return (
      <View>
        <HeaderPropos1 navigation={navigation} />
        <ScrollView>
        <View>
          <Text style={styles.header}>
            Nouvelle proposition de livre:
          </Text>
        </View>
        <Step title={"Etape 1"} backward={()=>navigation.goBack()} forward={() => handlePart1Propos()}/>
        <View style={styles.container}>
            <Text style={styles.header2}>
              Caractéristiques du livre
            </Text>
            <Text style={styles.texte}>
              Merci de répertorier les infos sur le livre que vous tenez en main. 
            </Text>

            <View style={styles.section}>
              <Text style={styles.sectionHeader}>Nom du livre</Text>
              <TextInput style={styles.sectionField} onChangeText={updateNom} value={form1.nom}/>
              {form1Error.nomError?(<Text style={styles.error}>{form1ErrorMessage.nomErrorMessage}</Text>):''}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionHeader}>Matière</Text>
              <Picker style={styles.sectionFieldChoice}
                        selectedValue={form1.selectedMatiere}
                        onValueChange={(itemValue, itemIndex) => updateMatiere(itemValue)}>
                    {itemsMatiere}
              </Picker>
              {form1Error.matiereError?(<Text style={styles.error}>{form1ErrorMessage.matiereErrorMessage}</Text>):''}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionHeader}>Classes</Text>
              <Picker style={styles.sectionFieldChoice}
                        selectedValue={form1.selectedClasse}
                        onValueChange={(itemValue, itemIndex) => updateClasse(itemValue)}>
                    {itemsClasse}
              </Picker>
            </View>

            <View style={styles.listBox}>
              {form1.branchesToRender}
            </View>
            {form1Error.classeError?(<Text style={styles.error}>{form1ErrorMessage.classeErrorMessage}</Text>):''}
       
            <View style={styles.section}>
              <Text style={styles.sectionHeader}>Nombre de pages du Livre</Text>
              <TextInput style={styles.sectionField} onChangeText={updateNbPage} value={form1.nbPage}/>
              {form1Error.nbPageError?(<Text style={styles.error}>{form1ErrorMessage.nbPageErrorMessage}</Text>):''}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionHeader}>Nombre de chapitres du Livre</Text>
              <TextInput style={styles.sectionField} onChangeText={updateNbChapitre} value={form1.nbChapitre}/>
              {form1Error.nbChapitreError?(<Text style={styles.error}>{form1ErrorMessage.nbChapitreErrorMessage}</Text>):''}
            </View>
      
            <View style={styles.section}>
              <Text style={styles.sectionHeader}>Le livre est-il corrigé?</Text>
              <Picker style={styles.sectionFieldChoice}
                selectedValue={form1.est_corrige}
                onValueChange={(itemValue) => updateCorrected(itemValue)}
              >
                <Picker.Item label="---" value={null} />
                <Picker.Item label="Oui" value={true} />
                <Picker.Item label="Non" value={false} />
              </Picker>
              {form1Error.correctedError?(<Text style={styles.error}>{form1ErrorMessage.correctedErrorMessage}</Text>):''}
            </View>

            <TouchableOpacity style={styles.btn} onPress={() => handlePart1Propos()}>
                <Text style={styles.btnText}>Suivant</Text>
            </TouchableOpacity>

          </View>
          </ScrollView>
        </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: gray,
    width: '94%',
    borderRadius: 10,
    marginHorizontal: '3%',
    marginTop: 30,
    marginBottom: 100,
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
  sectionMultipleChoiceField: {
    width: '80%',
    height: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10,
    marginVertical: 10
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
  sectionShared: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  box:{
    flexDirection:"row", 
    marginHorizontal: 10
  },
  listBox:{
    marginTop: 30,
    flexDirection: 'row',
    flexWrap: "wrap",
    justifyContent: 'center'
  }, 
  textBox:{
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
  },
  error: {
    fontSize: 14,
    color: 'red'
  }
});
export default ProposLivre1;
