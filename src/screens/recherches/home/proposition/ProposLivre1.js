import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import CheckBox from "expo-checkbox";
import * as Speech from 'expo-speech';
import { useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert, Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { API_SERVER, blue, lightBlue } from "../../../../../assets/constants";
import HeaderPropos1 from "../../../../components/header/HeaderPropos1";
import Step from "../../../../components/other/Step";
import { AuthContext } from "../../../../navigation";

const ProposLivre1 = ({ navigation }) => {
  const {userData, setUserData} = useContext(AuthContext);

  const [activePays, setActivePays] = useState(userData && userData.user && userData.user.pays);
  const [isLoading, setIsloading] = useState(true); 

  const [form1, setForm1] = useState({
    nom: "",
    nbPage: 0,
    nbChapitre: 0,
    est_corrige: null,
    matieresToRender: [],
    selectedMatieres: [],
    niveauxToRender: [],
    selectedNiveaux: [],
    boxIds: [],
    boxTabsToRender: []
  });

  const [form1Error, setForm1Error] = useState({
    nomError: false,
    matiereError: false,
    niveauError: false,
    nbPageError: false,
    nbChapitreError: false,
    correctedError: false,
  });
  
  const [form1ErrorMessage, setForm1ErrorMessage] = useState({
    nomErrorMessage: "",
    matiereErrorMessage: "",
    niveauErrorMessage: "",
    nbPageErrorMessage: "",
    nbChapitreErrorMessage: "",
    correctedErrorMessage: "",
  });

  const [data, setData] = useState({});

  useEffect(() => {
    if(!data.matieres) {
      requestData();
      console.log('Data requested!');
    }else if ((form1.matieresToRender.length == 0) && data.matieres && data.niveau) {
      console.log('add first matiere');
      addMatiere();
      addNiveauPicker();
    }

  }, [data]
  );


   useEffect(() => {

    try {
        Speech.speak("Commençons par définir les caractéristiques du livre", {"language": "fr-FR", rate: 1, pitch: 1, volume: 2});    
    } catch (error) {
        console.log(error);
    } 


  }, []);



  const requestData = async () => {
    fetch(API_SERVER + '/api/niveaux-matieres/?pays=' + activePays.id + '&niveau=' + userData.user.eleve.niveau.id)
    .then((response) => response.json())
    .then((objectResponse) => {
      //console.log(objectResponse); 
      setData(objectResponse);
    })
    .catch((error) => console.log(error))
    .finally(() => setIsloading(false));
  }


  const defineMatierePickerItemsToAdd = (currentMatieresToRender) => {
    let toAdd = [<Picker.Item label="---" value={0} key={"matieres_" + currentMatieresToRender.length + "_" +"0"}/>];
    for (let i = 0; i < data.matieres.length; i++) {
      toAdd.push(<Picker.Item label={data.matieres[i].nom} value={data.matieres[i].id} key={"matieres_" + currentMatieresToRender.length + "_" + data.matieres[i].id}/>);
    }
    return toAdd;
  }

  const addMatiere = () => {
    

    setForm1((f) => ({
      ...f,
      matieresToRender: [
        ...(f.matieresToRender), 
        <Picker
        key={"matieres_" + f.matieresToRender.length}
        style={{...styles.sectionFieldChoice}}
        selectedValue={0}
        onValueChange={(itemValue, itemIndex) => updateMatiere(itemValue, f.matieresToRender.length)}>
          {defineMatierePickerItemsToAdd(f.matieresToRender)}
        </Picker>
      ],
      selectedMatieres: [
        ...(f.selectedMatieres), 0
      ]
    }));

    if(form1Error.matiereError) {
      setForm1Error((f) => {let obj = {...f, matiereError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, matiereErrorMessage: ""}; return obj;});
    }
  };



  const updateMatiere = (idMatiereToSet, indexInPickerTab) => {
    setForm1((f) => {
      let toRender = [];
      let selectedMatieres = [];
      let i = 0;
      for (i = 0; i < indexInPickerTab; i++) {
        toRender[i] = f.matieresToRender[i];
        selectedMatieres[i] = f.selectedMatieres[i];
      }
      selectedMatieres[indexInPickerTab] = idMatiereToSet;

      toRender[indexInPickerTab] = (
        <Picker
          key={"matieres_" + indexInPickerTab + 1}
          style={{...styles.sectionFieldChoice}}
          selectedValue={idMatiereToSet}
          onValueChange={(itemValue, itemIndex) =>
            updateMatiere(itemValue, indexInPickerTab)
          }
        >
          {defineMatierePickerItemsToAdd(f.matieresToRender)}
        </Picker>
      );

      for (i = indexInPickerTab + 1; i < f.matieresToRender.length; i++) {
        toRender[i] = f.matieresToRender[i];
        selectedMatieres[i] = f.selectedMatieres[i];
      }
    
      return {
        ...f,
        matieresToRender: toRender,
        selectedMatieres: selectedMatieres,
      }
    });


  
    setForm1Error((f) => {let obj = {...f, matiereError: false}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, matiereErrorMessage: ""}; return obj;});
  };



  const removeMatiere = () => {
    if (form1.matieresToRender.length > 0) {
      setForm1((f) => ({
        ...f,
        matieresToRender: f.matieresToRender.slice(0, -1),
        selectedMatieres: f.selectedMatieres.slice(0, -1),
      }));
    }


    if(form1Error.matiereError) {
      setForm1Error((f) => {let obj = {...f, matiereError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, matiereErrorMessage: ""}; return obj;});
    }
  };
  
  const defineNiveauPickerItemsToAdd = (currentNiveauxToRender) => {
    let pickerItems = [
      <Picker.Item
        label="---"
        value={0}
        key={"picker-item-" + currentNiveauxToRender.length + "-" + "0"}
      />
    ];
    if (data.niveau.sous_niveaux && data.niveau.sous_niveaux.length > 0) {
      for (let i = 0; i < data.niveau.sous_niveaux.length; i++) {
        pickerItems.push(
          <Picker.Item
            label={data.niveau.sous_niveaux[i].nom}
            value={data.niveau.sous_niveaux[i].id}
            key={"picker-item-" + currentNiveauxToRender.length + "-" + data.niveau.sous_niveaux[i].id}
          />
        );
      }
    } else {
      pickerItems.push(
        <Picker.Item
          label={data.niveau.nom}
          value={data.niveau.id}
          key={"picker-item-" + currentNiveauxToRender.length + "-" + "1"}
        />
      );
    }
    return pickerItems;
  }
   
  const addNiveauPicker = () => {
    
    setForm1((f) => {

      let group = [];
    
      const newIndex = f.niveauxToRender.length; // Capture the index
      group.push(
        <Picker
          key={"niveau-picker-" + newIndex}
          style={{...styles.sectionFieldChoice}}
          selectedValue={0}
          onValueChange={(itemValue, itemIndex) =>{
            console.log(f.niveauxToRender);
            updateNiveauPicker(itemValue, newIndex); // ✅ Use captured index
          }}
        >
          {defineNiveauPickerItemsToAdd(f.niveauxToRender)}
        </Picker>
      );
      
      return {
      ...f,
      niveauxToRender: [...(f.niveauxToRender), group],
      boxTabsToRender: [...(f.boxTabsToRender), []],
      selectedNiveaux: [...(f.selectedNiveaux), [false]],
      boxIds: [...(f.boxIds), [0]]
    }});

    if(form1Error.niveauError) {
      setForm1Error((f) => {let obj = {...f, niveauError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, niveauErrorMessage: ""}; return obj;});
    }
  };


  const updateNiveauPicker = (idNiveauToSet, indexInPickerTab) => {
    
    setForm1((f) => {
      
      let boxIds = [];
      let toRender = [];
      let boxTabsToRender = [];
      let selectedNiveaux = [];
      let i = 0;
      console.log("-------------------------");
      console.log(f.niveauxToRender);
      console.log(f.niveauxToRender.length);
      console.log(indexInPickerTab);
      for (i = 0; i < indexInPickerTab; i++) {
        toRender[i] = f.niveauxToRender[i];
        boxTabsToRender[i] = f.boxTabsToRender[i];
        selectedNiveaux[i] = f.selectedNiveaux[i];
        boxIds[i] = f.boxIds[i];
      }
      console.log("************************");
    
      let group = [];
      group.push(
        <Picker
          key={"niveau-picker-" + f.niveauxToRender.length}
          style={{...styles.sectionFieldChoice}}
          selectedValue={idNiveauToSet}
          onValueChange={(itemValue, itemIndex) =>
            updateNiveauPicker(itemValue, indexInPickerTab)
          }
        >
          {defineNiveauPickerItemsToAdd(f.niveauxToRender)}
        </Picker>
      );

      console.log("+++++++++++++++++++++++++++++");
      let ids = [];
      let checkBoxItems = [];
      let selection = [];
      let niveauOnPicker = searchForNiveau([data.niveau], idNiveauToSet);
      console.log("44444444444444444444444444");
      if (niveauOnPicker && niveauOnPicker.sous_niveaux) {
        for (let i = 0; i < niveauOnPicker.sous_niveaux.length; i++) {
          ids[i] = niveauOnPicker.sous_niveaux[i].id;
          selection[i] = false;
          checkBoxItems[i] = (
            <View style={styles.box}>
              <CheckBox
                key={"box-" + f.niveauxToRender.length + "-" + niveauOnPicker.sous_niveaux[i].id}
                value={false}
                onValueChange={(newValue) => updateBox(newValue, i, indexInPickerTab, 1)}
                color={blue}
              />
              <Text style={{...styles.textBox, fontFamily: "OpenSansRegular"}}>
                {niveauOnPicker.sous_niveaux[i].nom}
              </Text>
            </View>
          );
        }
        console.log("33333333333333333333333333333");
      }else{
        console.log("11111111111111111111111111");
      }
      if (checkBoxItems.length > 0) {
        group.push(
          <View style={styles.listBox}>
            {checkBoxItems}
          </View>
        );
        console.log("222222222222222222222222222222");
      }
    
      console.log(toRender);
      console.log(boxTabsToRender);
      console.log(selectedNiveaux);
      console.log(boxIds);
      toRender[indexInPickerTab] = group;
      console.log("aaaaaaaaaaaaaaaaaaaaaaaaa");
      boxTabsToRender[indexInPickerTab] = [[], checkBoxItems];
      console.log("bbbbbbbbbbbbbbbbbbbbb");
      selectedNiveaux[indexInPickerTab] = [[true], selection];
      console.log("cccccccccccccccccccc");
      boxIds[indexInPickerTab] = [[idNiveauToSet], ids];
      console.log("----------------------------------");
      for (i = indexInPickerTab + 1; i < f.niveauxToRender.length; i++) {
        toRender[i] = f.niveauxToRender[i];
        boxTabsToRender[i] = f.boxTabsToRender[i];
        selectedNiveaux[i] = f.selectedNiveaux[i];
        boxIds[i] = f.boxIds[i];
      }
      console.log("0000000000000000000000000000000");
      
      return {
        ...f,
        niveauxToRender: toRender,
        boxTabsToRender: boxTabsToRender,
        selectedNiveaux: selectedNiveaux,
        boxIds: boxIds,
      }});


      
      setForm1ErrorMessage((f) => {let obj = {...f, niveauErrorMessage: ""}; return obj;});
    
  };


  const updateBox = (value, indexInListBox, indexInPickerTab, levelBox) => {
    setForm1((f) => {
      let toRender = [];
      let boxTabsToRender = [];
      let selectedNiveaux = [];
      let boxIds = [];
      let i = 0;
      for (i = 0; i < indexInPickerTab; i++) {
        toRender[i] = f.niveauxToRender[i];
        boxTabsToRender[i] = f.boxTabsToRender[i];
        selectedNiveaux[i] = f.selectedNiveaux[i];
        boxIds[i] = f.boxIds[i];
      }

      //console.log("&&&&&&&&&&&&&&&&&&&&&&&&&&&");
      
      let group = [];
      let boxTabs = [];
      let j = 0;
      let selection = [];
      let ids = [];
      /*console.log("@@@@@@@@@@@@@@@@@@@@@@@@@@");
      console.log(f.niveauxToRender[indexInPickerTab]);
      console.log(levelBox);*/
      for (j = 0; j < levelBox; j++) {
        group[j] = f.niveauxToRender[indexInPickerTab][j];
        selection[j] = f.selectedNiveaux[indexInPickerTab][j];
        boxTabs[j] = f.boxTabsToRender[indexInPickerTab][j];
        ids[j] = f.boxIds[indexInPickerTab][j];
      }

      let checkBoxItems = [];
      let boxSelection = [];
      let k = 0;
      /*console.log("#######################");
      console.log(f.boxTabsToRender[indexInPickerTab][levelBox]);
      console.log(indexInListBox);*/
      for (k = 0; k < indexInListBox; k++) {
        checkBoxItems[k] = f.boxTabsToRender[indexInPickerTab][levelBox][k];
        boxSelection[k] = f.selectedNiveaux[indexInPickerTab][levelBox][k];
      }
  
      let touchedNiveau = searchForNiveau([data.niveau], f.boxIds[indexInPickerTab][levelBox][indexInListBox]);
      if(touchedNiveau) {
        checkBoxItems[indexInListBox] = (
          <View style={styles.box}>
            <CheckBox
              key={"box-" + indexInPickerTab + "-" + touchedNiveau.id}
              value={value}
              onValueChange={(newValue) => updateBox(newValue, indexInListBox, indexInPickerTab, levelBox)}
              color={blue}
            />
            <Text style={{...styles.textBox, fontFamily: "OpenSansRegular"}}>{touchedNiveau.nom}</Text>
          </View>
        );
        boxSelection[indexInListBox] = value;
      }else{
        checkBoxItems[indexInListBox] = f.boxTabsToRender[indexInPickerTab][levelBox][indexInListBox];      
        boxSelection[indexInListBox] = f.selectedNiveaux[indexInPickerTab][levelBox][indexInListBox];

      }
      for (k = indexInListBox + 1; k < f.boxTabsToRender[indexInPickerTab][levelBox].length; k++) {
        checkBoxItems[k] = f.boxTabsToRender[indexInPickerTab][levelBox][k];
        boxSelection[k] = f.selectedNiveaux[indexInPickerTab][levelBox][k];
      }

      /*console.log("ààààààààààààààààààààààà");
      console.log(checkBoxItems);*/
    
      if(checkBoxItems.length > 0) {
        group[levelBox] = (
          <View style={styles.listBox}>
            {checkBoxItems}
          </View>
        );
        boxTabs[levelBox] = checkBoxItems;
        selection[levelBox] = boxSelection;
        ids[levelBox] = f.boxIds[indexInPickerTab][levelBox];  
      }

      // make next level box selon les checked box
      let checkedNiveauxIds = [];
      for (let l = 0; l < selection[levelBox].length; l++) {
        if (selection[levelBox][l]) {
          checkedNiveauxIds.push(ids[levelBox][l]);
        }
      }
      let checkedNiveaux = checkedNiveauxIds.map((id) => searchForNiveau([data.niveau], id));
      //Re-construct next levelBox
      let nextCheckBoxItems = [];
      let nextSelection = [];
      let nextIds = [];
      let counter = -1;
      for (let l = 0; l < checkedNiveaux.length; l++) {
        if (checkedNiveaux[l].sous_niveaux) {
          for (let m = 0; m < checkedNiveaux[l].sous_niveaux.length; m++) { 
            counter = counter + 1;
            /*console.log("éééééééééééééééééééééé");
            console.log(counter);*/
            nextIds[counter] = checkedNiveaux[l].sous_niveaux[m].id;
            nextSelection[counter] = false;

            let currentCounter = counter;
            nextCheckBoxItems[counter] = (
              <View style={styles.box}>
                <CheckBox
                  key={"box-" + indexInPickerTab + "-" + checkedNiveaux[l].sous_niveaux[m].id}
                  value={false}
                  onValueChange={(newValue) => {
                    updateBox(newValue, currentCounter, indexInPickerTab, levelBox + 1);
                  }}
                  color={blue}
                />
                <Text style={{...styles.textBox, fontFamily: "OpenSansRegular"}}>{checkedNiveaux[l].sous_niveaux[m].nom}</Text>
              </View>
            );
          }
        }
      }


      if(nextCheckBoxItems.length > 0 ){
        group[levelBox + 1] = (
          <View style={styles.listBox}>
            {nextCheckBoxItems}
          </View>
        );
        boxTabs[levelBox + 1] = nextCheckBoxItems;
        selection[levelBox + 1] = nextSelection;
        ids[levelBox + 1] = nextIds;
      }

      
      toRender[indexInPickerTab] = group;
      boxTabsToRender[indexInPickerTab] = boxTabs;
      selectedNiveaux[indexInPickerTab] = selection;
      boxIds[indexInPickerTab] = ids;


      for (i = indexInPickerTab + 1; i < f.niveauxToRender.length; i++) {
        toRender[i] = f.niveauxToRender[i];
        boxTabsToRender[i] = f.boxTabsToRender[i];
        selectedNiveaux[i] = f.selectedNiveaux[i];
        boxIds[i] = f.boxIds[i];
      }
    
      return {
        ...f,
        niveauxToRender: toRender,
        boxTabsToRender: boxTabsToRender,
        selectedNiveaux: selectedNiveaux,
        boxIds: boxIds,
      }
    });



    setForm1Error((f) => {let obj = {...f, niveauError: false}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, niveauErrorMessage: ""}; return obj;});
    
    
  };


  const removeNiveauPicker = () => {
    if (form1.niveauxToRender.length > 0) {
      setForm1((f) => ({
        ...f,
        niveauxToRender: f.niveauxToRender.slice(0, -1),
        boxTabsToRender: f.boxTabsToRender.slice(0, -1),
        selectedNiveaux: f.selectedNiveaux.slice(0, -1),
        boxIds: f.boxIds.slice(0, -1)
      }));
    }


    if(form1Error.niveauError) {
      setForm1Error((f) => {let obj = {...f, niveauError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, niveauErrorMessage: ""}; return obj;});
    }
  };


  const searchForNiveau = (niveaux, id) => {
    if (!niveaux.length) {
      return undefined;
    }
  
    // Efficiently iterate through niveaux using for loop
    for (let i = 0; i < niveaux.length; i++) {
      let niveau = niveaux[i];
  
      if (niveau.id == id) {
        return niveau;
      } else if (niveau.sous_niveaux && niveau.sous_niveaux.length > 0) {
        // Recursively search sub-niveaux if ID not found in current niveau
        let foundNiveau = searchForNiveau(niveau.sous_niveaux, id);
        if (foundNiveau) {
          // Found a match in sub-niveaux, return it
          return foundNiveau;
        }
      }
    }
  
    // No match found in any niveau or sub-niveau, return undefined
    return undefined;
  };
  
    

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
    console.log(value);
    console.log(typeof value);
    if ((Platform.OS == "ios") || (Platform.OS == "macos")){ 
      setForm1((f) => {
        return {...f, est_corrige: (value && (value.toLowerCase() == "true")) ? true : ((value && (value.toLowerCase() == "false")) ? false : value)};
      });
    }else{
      setForm1((f) => {
        return {...f, est_corrige: value};
      });
    }

    if(form1Error.correctedError) {
      setForm1Error((f) => {let obj = {...f, correctedError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, correctedErrorMessage: ""}; return obj;});
    }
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


  const getMatieresIdsSelected = () => {
    let selectedIds = [];
  
    if (form1.selectedMatieres && form1.selectedMatieres.length > 0) {
      for (let i = 0; i < form1.selectedMatieres.length; i++) {
        if (!selectedIds.includes(form1.selectedMatieres[i])){
            selectedIds.push(form1.selectedMatieres[i]);
        }
      }
    }

    return selectedIds;
  };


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
    


  const handlePart1Propos = () => {
    if(validateFormBeforeSendingIt()){
      console.log('Correct Form!');
      //console.log(form1);
      
      try {
        navigation.navigate('prop_livre2', { form1: {
          nom: form1.nom,
          nbPage: form1.nbPage,
          nbChapitre: form1.nbChapitre,
          est_corrige: form1.est_corrige,
          matieresIdsSelected: getMatieresIdsSelected(),
          niveauxIdsSelected: getNiveauxIdsSelected()
          } 
        });
      } catch (e) {
        console.log(e);
        Alert.alert("Oops! La requête n'a pas pu être traitée.");
      }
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


    //Si au moins une matiére est indiquée
    //C'est-à-dire dans selectedMatiere, il y a des ids non null
    let matiereErr, matiereMess;
    if (form1.selectedMatieres && form1.selectedMatieres.length > 0) {
      let exists = false;
      for (let i = 0; i < form1.selectedMatieres.length; i++) {
          if (form1.selectedMatieres[i] > 0) {
              exists = true;
              break;
          }
      }
      if (exists) {
          matiereErr = false;
          matiereMess = "";
      } else {
          matiereErr = true;
          matiereMess = "Quelle discipline est traitée par ce livre?";
      }
    } else {
        matiereErr = true;
        matiereMess = "Quelle discipline est traitée par ce livre?";
    }
    setForm1Error((f) => {let obj = {...f, matiereError: matiereErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, matiereErrorMessage: matiereMess}; return obj;});


    //selectedNiveaux: [[[id], [booleans....], [booleans....], ....], []]
    //boxIds: [[[id], [ids....], [ids....], ....], []]
    //Si au moins 1 et pour tout indexInPickerTab des sélections qui ont débutées(true) sont parties jusqu'au boût
    let niveauErr, niveauMess;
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
            niveauMess = "Veuillez préciser jusqu'au bout, de haut en bas, les niveaux auxquels ce livre est destiné";
        }
    } else {
      niveauErr = true;
      niveauMess = "Veuillez préciser jusqu'au bout, de haut en bas, les niveaux auxquels ce livre est destiné";
    }
    setForm1Error((f) => {let obj = {...f, niveauError: niveauErr}; return obj;});
    setForm1ErrorMessage((f) => {let obj = {...f, niveauErrorMessage: niveauMess}; return obj;});

 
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

    if(!(nomErr || matiereErr || niveauErr || nbPageErr || nbChapitreErr || correctedErr)){
      return true;
    }else{
      return false;
    }
  }



  return (
    <KeyboardAwareScrollView
            enableOnAndroid={true}
            extraScrollHeight={200}
            keyboardShouldPersistTaps="handled"
            style={{ flex: 1 }}
          >
      <View>
        <HeaderPropos1 isLivre={true} navigation={navigation} />
        <ScrollView>
        {isLoading ? 
          <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20 }} />
        : 
        <View>
          <View>
            <Text style={{...styles.header, fontFamily: "OpenSansBold"}}>
              Proposition d'un nouveau livre
            </Text>
          </View>
          <Step title={"Etape 1"} backward={()=>navigation.goBack()} forward={() => handlePart1Propos()}/>
          <View style={styles.container}>
              <Text style={{...styles.header2, fontFamily: "OpenSansBold"}}>
                Caractéristiques du livre
              </Text>
              <Text style={{...styles.texte, fontFamily: "OpenSansRegular"}}>
                Merci de répertorier les infos sur le livre que vous tenez en main. 
              </Text>

              <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Nom du livre</Text>
                <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={updateNom} value={form1.nom}/>
                {form1Error.nomError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.nomErrorMessage}</Text>):''}
              </View>

              {data.matieres && data.matieres.length > 0 &&
              <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Matière</Text>
                {form1.matieresToRender}
                <View style={{flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center'}}>
                  <TouchableOpacity onPress={() => removeMatiere()} style={{padding: 10}}>
                    <Ionicons name="remove-circle-outline" size={35} color="gray" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => addMatiere()} style={{padding: 10}}>
                    <Ionicons name="add-circle-outline" size={35} color="gray" />
                  </TouchableOpacity>
                </View>
                {form1Error.matiereError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.matiereErrorMessage}</Text>):''}
               
              </View>
              }

              {data.niveau &&
              <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Niveaux</Text>
                {form1.niveauxToRender}
                <View style={{flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center'}}>
                  <TouchableOpacity onPress={() => removeNiveauPicker()} style={{padding: 10}}>
                    <Ionicons name="remove-circle-outline" size={35} color="gray" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => addNiveauPicker()} style={{padding: 10}}>
                    <Ionicons name="add-circle-outline" size={35} color="gray" />
                  </TouchableOpacity>
                </View>
                {form1Error.niveauError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.niveauErrorMessage}</Text>):''}
              </View>            
              }
        
              <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Nombre de pages du Livre</Text>
                <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={updateNbPage} value={form1.nbPage}/>
                {form1Error.nbPageError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.nbPageErrorMessage}</Text>):''}
              </View>


              <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Nombre de chapitres du Livre</Text>
                <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={updateNbChapitre} value={form1.nbChapitre}/>
                {form1Error.nbChapitreError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.nbChapitreErrorMessage}</Text>):''}
              </View>

        
              <View style={styles.section}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Le livre est-il corrigé?</Text>
                <Picker style={{...styles.sectionFieldChoice}}
                  selectedValue={form1.est_corrige}
                  onValueChange={(itemValue, itemIndex) => updateCorrected(itemValue)}
                >
                  <Picker.Item label="---" value={null}/>
                  <Picker.Item label="Oui" value={true}/>
                  <Picker.Item label="Non" value={false}/>
                </Picker>
                {form1Error.correctedError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.correctedErrorMessage}</Text>):''}
              </View>

              <TouchableOpacity style={styles.btn} onPress={() => handlePart1Propos()}>
                  <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>Suivant</Text>
              </TouchableOpacity>

            </View>

            <View style={{marginBottom: 100}}></View>
          </View>
          }
        </ScrollView>
      </View>
    </KeyboardAwareScrollView>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: lightBlue,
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
    //fontWeight: "bold",
    fontSize: 20,
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginVertical: 10,
  },
  header2: {
    //fontWeight: "bold",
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
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  sectionFieldChoice: {
    width: '100%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10,
    marginTop: 10
  },
  sectionMultipleChoiceField: {
    width: '80%',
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
    alignItems: "center", 
    marginHorizontal: 10,
    marginVertical: 2
  },
  listBox:{
    marginTop: 30,
    flexDirection: 'row',
    flexWrap: "wrap",
    justifyContent: 'center'
  }, 
  textBox:{
    marginLeft: 2,  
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
    backgroundColor: 'black',
    marginTop: 40,
    marginBottom: 20
  },
   btnText:{
    
    fontSize: 18,
    color: blue
  },
  error: {
    
    fontSize: 14,
    color: 'red'
  }
});
export default ProposLivre1;
