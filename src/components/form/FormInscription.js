import { Ionicons } from '@expo/vector-icons';
import NetInfo from "@react-native-community/netinfo";
import { Picker } from '@react-native-picker/picker';
import CheckBox from "expo-checkbox";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image, Modal, ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { API_SERVER, blue, lightBlue, pays, statusRank } from "../../../assets/constants";
import Loading from "../loading/loading";
import Link from "../other/Link";


/* <> </> */
const FormInscription = ({form1, setForm1, form1Error, setForm1Error, form1ErrorMessage, setForm1ErrorMessage, customStyle={}}) => {

  //Rule: Don't use Hooks or Call set inside another block level than function component block level 

  const [isPaysModalVisible, setIsPaysModalVisible] = useState(false);
  const [paysToRender, setPaysToRender] = useState([]);
  const [isLoading2, setIsLoading2] = useState(false);
  const [toLoad, setToLoad] = useState(null);

  const [allData, setAllData] = useState({
    statuses: [],
    niveaux: []
  });


  useEffect(() => {
    setPaysToRender([...getPaysToRender()]);
    if(form1.pays && form1.pays.indicatif){
      getAllStatus(form1.pays.indicatif);
    }   
  }, []);



  const getAllStatus = async (indicatif) => {
    //console.log(indicatif);
    fetch(API_SERVER + '/api/statuts/tout?indicatifPays='+indicatif)
    .then((response) => {
      if(response.status == 200){
        return response.json();
      }else{
        Alert.alert('Echec', 'Oups, requête non traitée!');
        return null;
      }
    })
    .then((objectResponse) => {
      //console.log(objectResponse); 
      //console.log(objectResponse.niveaux);
      if (objectResponse) {
        setAllData({
          statuses: objectResponse.statuts,
          niveaux: objectResponse.niveaux,
        });
      }else{
        setAllData({
            statuses: [],
            niveaux: [],
        });
      }
    })
    .catch((error) => {
      console.log(error); 
      NetInfo.fetch().then(state => {
        /*console.log("Connection type", state.type);
        console.log("Is connected?", state.isConnected);
        console.log("Is internet reachable?", state.isInternetReachable);
        console.log("Details", state.details);*/
        if (state.isInternetReachable && state.isConnected) {
          Alert.alert('Rendez-vous dans quelque temps', "Le service d'inscription sera disponible dans quelque temps!");
        }else{
          Alert.alert("Pas d'internet", "Veuillez vérifier votre connexion internet!");
        }
      });

    })
    .finally(() => {setIsLoading2(false); setToLoad(null);});
  }

  const getPaysToRender = () => {
    let toRender = [];
    if(!pays){
      return [];
    }

    for (let i=0; i<pays.length; i++) {
      toRender.push(
        <TouchableOpacity key={"indicatif"+pays[i].indicatif} onPress={() => {
          setForm1((f) => {return {...f, pays: {...(pays[i])}, isStaticStatus: false, staticStatus: "", selectedStatus: null}});
          setIsLoading2(true);
          setToLoad(<Loading callback={() => getAllStatus(pays[i].indicatif)}/>); 
          setIsPaysModalVisible(false);
          
          setForm1Error((f) => {let obj = {...f, paysError: false}; return obj;});
          setForm1ErrorMessage((f) => {let obj = {...f, paysErrorMessage: ""}; return obj;});
          
          //console.log(pays[i]);
          }} style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center", alignSelf: "center", borderBottomWidth: 1, borderColor: "gray", width: "70%", paddingVertical: 5}}>
            <View style={{flexDirection: "row"}}>
              <Text style={{marginRight: 5, color: "gray", fontSize: 18, fontFamily: "OpenSansRegular"}}>{pays[i].indicatif}</Text>     
              <Image style={{width: 28, height: 20}} source={pays[i].image}/> 
            </View>
            <Text style={{color: "gray", fontSize: 18, fontFamily: "OpenSansRegular"}}>{pays[i].nom}</Text> 
            
        </TouchableOpacity>
      );
    }
    return toRender;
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
  };

  const updateEmail = (text) => {
    setForm1({...form1, email: text});

    if(form1Error.emailError) {
      setForm1Error((f) => {let obj = {...f, emailError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, emailErrorMessage: ""}; return obj;});
    }
  }

  const updatePhoneNumber = (text) => {
    setForm1({...form1, phoneNumber: text});
     
  }

  const printAllStatus = () => {
    let toRender = [<Picker.Item label='---' value={0} key='0' />];
    for(let i=0; i<allData.statuses.length; i++){
        toRender.push(<Picker.Item label={allData.statuses[i].nom} value={allData.statuses[i].id} key={allData.statuses[i].id} />);
    }

    return toRender;
  }

 

  const updateStatus = (idStatusToSet) => {
    let statusToSet = allData.statuses.find((item) => item.id === Number(idStatusToSet)); 
    setForm1((f) => ({...f, 
        selectedStatus: statusToSet,
        selectedTypeEnseignement: 0,
        typeEnseignementToRender: [],
        matieresToRender: [],
        selectedMatieres: [],
        niveauxToRender: [],
        selectedNiveaux: [],
        boxIds: [],
        boxTabsToRender: [],
        allTouchedObjs: [],
    }));

    if (statusToSet) {
      if ((statusToSet.rang == statusRank.ELEVE) || (statusToSet.rang == statusRank.ETUDIANT)) { 
        chooseFirstNiveau(statusToSet); 
      } else if (statusToSet.rang == statusRank.PROFESSEUR) { 
        chooseTypeEnseignement(statusToSet); 
      }
    } 

    if(form1Error.statusError){
      setForm1Error((f) => {let obj = {...f, statusError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, statusErrorMessage: ""}; return obj;});
    }
  }


  const chooseTypeEnseignement = (status) => {
    let toRender = []; 
    toRender.push(
    <View style={styles.section}> 
        <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>
            Q'enseignez-vous?
        </Text> 
        <Picker style={{...styles.sectionFieldChoice, fontFamily: "OpenSansRegular"}} selectedValue={0} 
          onValueChange={(itemValue, itemIndex) => updateTypeEnseignement(itemValue, status)} itemStyle={{color: "black"}}
        > 
          <Picker.Item label="---" value={0} key="enseign-0"/> 
          <Picker.Item label="Matières Scolaires" value={1} key="enseign-1"/> 
          <Picker.Item label="Autres Disciplines" value={2} key="enseign-2"/> 
        </Picker> 
        {form1Error.typeEnseignementError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.typeEnseignementErrorMessage}</Text>):''}
    </View> 
    );
    
    setForm1((f) => ({...f, typeEnseignementToRender: toRender, selectedTypeEnseignement: 0}));
    
    if (form1Error.typeEnseignementError) {
      setForm1Error((f) => ({...f, typeEnseignementError: false}));
      setForm1ErrorMessage((f) => ({...f, typeEnseignementErrorMessage: ""}));
    }
  }


  const updateTypeEnseignement = (itemValue, status) => { 
    let toRender = []; 
    toRender.push(
      <View style={styles.section}> 
          <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>
              Q'enseignez-vous? 
          </Text> 
          <Picker style={{...styles.sectionFieldChoice, fontFamily: "OpenSansRegular"}} selectedValue={itemValue} 
            onValueChange={(itemValue, itemIndex) => updateTypeEnseignement(itemValue, status)} itemStyle={{color: "black"}}
          > 
            <Picker.Item label="---" value={0} key="enseign-0"/> 
            <Picker.Item label="Matières Scolaires" value={1} key="enseign-1"/> 
            <Picker.Item label="Autres Disciplines" value={2} key="enseign-2"/> 
          </Picker> 
          {form1Error.typeEnseignementError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.typeEnseignementErrorMessage}</Text>):''}
      </View> 
    );
    
    setForm1((f) => ({...f, 
      typeEnseignementToRender: toRender, 
      selectedTypeEnseignement: Number(itemValue),
      matieresToRender: [],
      selectedMatieres: [],
      niveauxToRender: [],
      selectedNiveaux: [],
      boxIds: [],
      boxTabsToRender: [], 
    }));

    if (form1Error.typeEnseignementError) { 
      setForm1Error((f) => ({ ...f, typeEnseignementError: false, })); 
      setForm1ErrorMessage((f) => ({ ...f, typeEnseignementErrorMessage: ""})); 
    }

    if (itemValue == 1) { 
      addNiveauPicker(status);
    }
  };
    
    
   

  const chooseFirstNiveau = (status) => {
    let toRender = [];
    let pickerItems = [<Picker.Item label="---" value={0} key="0" />];

    //console.log("OOOOOOOOOOOOOOOOOOOOO");
    //console.log(status.niveaux);
  
    if (status && status.niveaux) {
      for (let i = 0; i < allData.niveaux.length; i++) {
        if (status.niveaux.includes(allData.niveaux[i].id)) {
          pickerItems.push(<Picker.Item label={allData.niveaux[i].nom} value={allData.niveaux[i].id} key={allData.niveaux[i].id} />);
        }
      }

      if (pickerItems.length > 1) {
        toRender.push(<Picker style={{...styles.sectionFieldChoice, fontFamily: "OpenSansRegular"}} selectedValue={0} onValueChange={(itemValue, itemIndex) => updateFirstNiveau(itemValue, status)} itemStyle={{ color: "black" }}>
            {pickerItems}
          </Picker>
        );


        setForm1((f) => ({...f, niveauxToRender: toRender, selectedNiveaux: [], boxIds: [], boxTabsToRender: []}));

      }
  
  
        
  
    }else{
        
        setForm1((f) => ({...f, niveauxToRender: [], selectedNiveaux: [], boxIds: [], boxTabsToRender: []}));
    
  
    }


    setForm1Error((f) => ({...f, niveauError: false }));
    setForm1ErrorMessage((f) => ({...f, niveauErrorMessage: "" }));
  
    
  };




  const updateFirstNiveau = (idNiveauToSet, status) => {
    //console.log("updateeee " + idNiveauToSet + " & " + (status && status.id));
    let niveauToSet = allData.niveaux.find((item) => item.id === Number(idNiveauToSet));
    
    //console.log(typeof idNiveauToSet);
    //console.log(allData.niveaux);
    
    if (status) {
      let pickerItemsToUpdate = [<Picker.Item label="---" value={0} key="0" />];

      for (let i = 0; i < allData.niveaux.length; i++) {
        if (status.niveaux.includes(allData.niveaux[i].id)) {
          pickerItemsToUpdate.push(<Picker.Item label={allData.niveaux[i].nom} value={allData.niveaux[i].id} key={"niveau"+allData.niveaux[i].id} />);
        }
      }


      if ((status.rang == statusRank.ELEVE) || (status.rang == statusRank.ETUDIANT)) {
        let toRender = [];
        let nextPickerItemsToRender = [];

        //console.log(niveauToSet);
        //console.log(niveauToSet && niveauToSet.sous_niveaux);

        if (niveauToSet && niveauToSet.sous_niveaux && (niveauToSet.sous_niveaux.length > 0)) {
          nextPickerItemsToRender = [<Picker.Item label="---" value={0} key="0" />];
      
          for (let i = 0; i < niveauToSet.sous_niveaux.length; i++) {
            nextPickerItemsToRender.push(<Picker.Item label={niveauToSet.sous_niveaux[i].nom} value={niveauToSet.sous_niveaux[i].id} key={"niveau"+niveauToSet.sous_niveaux[i].id} />);
          }
        }

        toRender.push(<Picker style={{...styles.sectionFieldChoice, fontFamily: "OpenSansRegular"}} selectedValue={idNiveauToSet} onValueChange={(itemValue, itemIndex) => updateFirstNiveau(itemValue, status)} itemStyle={{ color: "black" }}>
            {pickerItemsToUpdate}
          </Picker>);

        if (nextPickerItemsToRender && nextPickerItemsToRender.length > 0) {
            toRender.push(<Picker style={{...styles.sectionFieldChoice, fontFamily: "OpenSansRegular"}} selectedValue={0} onValueChange={(itemValue, itemIndex) => updateOneTrailingNiveau(itemValue, 1, toRender, [niveauToSet])} itemStyle={{ color: "black" }}>
              {nextPickerItemsToRender}
            </Picker>);
        }

        //console.log(nextPickerItemsToRender && nextPickerItemsToRender.length);

        setForm1((f) => ({...f, selectedNiveaux: [niveauToSet], niveauxToRender: toRender}));
      
      } 

      }

      setForm1Error((f) => ({...f, niveauError: false }));
      setForm1ErrorMessage((f) => ({...f, niveauErrorMessage: "" }));
  };




  const updateOneTrailingNiveau = (idNiveauToSet, indexPickerNiveau, renderedNiveaux, selectedNiveaux) => {
    /*console.log("###############");
    console.log(indexPickerNiveau);*/
   
    
    if (selectedNiveaux && (indexPickerNiveau > 0)) {
        let niveauParent = selectedNiveaux[indexPickerNiveau - 1];
        /*console.log(niveauParent);
        console.log("@@@@@@@@@@@@@@@@@@");*/
        
        if(niveauParent && niveauParent.sous_niveaux && (niveauParent.sous_niveaux.length>0)) {
          let niveauToSet = niveauParent.sous_niveaux.find((niveau) => niveau.id === Number(idNiveauToSet));
        
          let pickerItemsToUpdate = [<Picker.Item label="---" value={0} key="0" />];
          for (let i = 0; i < niveauParent.sous_niveaux.length; i++) {
            pickerItemsToUpdate.push(<Picker.Item label={niveauParent.sous_niveaux[i].nom} value={niveauParent.sous_niveaux[i].id} key={"niveau"+niveauParent.sous_niveaux[i].id} />);
          }
        
          let nextPickerItemsToRender = [];
          if (niveauToSet && niveauToSet.sous_niveaux && niveauToSet.sous_niveaux.length > 0) {
            nextPickerItemsToRender = [<Picker.Item label="---" value={0} key="0" />];

            for (let i = 0; i < niveauToSet.sous_niveaux.length; i++) {
              nextPickerItemsToRender.push(<Picker.Item label={niveauToSet.sous_niveaux[i].nom} value={niveauToSet.sous_niveaux[i].id} key={"niveau"+niveauToSet.sous_niveaux[i].id} />);
            }
          }
          

          let toRender = [];
          for (let i = 0; i < indexPickerNiveau; i++) {
              toRender.push(renderedNiveaux[i]);
          }
          if (pickerItemsToUpdate && pickerItemsToUpdate.length > 0) {
            toRender.push(<Picker style={{...styles.sectionFieldChoice, fontFamily: "OpenSansRegular"}} selectedValue={idNiveauToSet} 
              onValueChange={(itemValue, itemIndex) => updateOneTrailingNiveau(itemValue, indexPickerNiveau, toRender, [...selectedNiveaux.slice(0, indexPickerNiveau), niveauToSet])} 
              itemStyle={{ color: "black" }}>
                {pickerItemsToUpdate}
                </Picker>
            );
          }
          if (nextPickerItemsToRender && nextPickerItemsToRender.length > 0) {
            toRender.push(<Picker style={{...styles.sectionFieldChoice, fontFamily: "OpenSansRegular"}} selectedValue={0} 
              onValueChange={(itemValue, itemIndex) => updateOneTrailingNiveau(itemValue, indexPickerNiveau + 1, toRender, [...selectedNiveaux.slice(0, indexPickerNiveau), niveauToSet])} 
              itemStyle={{ color: "black" }}>
                {nextPickerItemsToRender}
                </Picker>
            );
          }


          setForm1((f) => ({...f, selectedNiveaux: [...(selectedNiveaux.slice(0, indexPickerNiveau)), niveauToSet], niveauxToRender: toRender}));
      } 
    }

    if (form1Error.niveauError) {
      setForm1Error((f) => ({...f, niveauError: false }));
      setForm1ErrorMessage((f) => ({...f, niveauErrorMessage: "" }));
    }
    
  };


  const defineNiveauPickerItemsToAdd = (niveaux, currentNiveauxToRender) => {
    console.log("RRRRRRRRRRRRRRRRR");
    console.log(niveaux);
    let pickerItems = [
      <Picker.Item
        label="---"
        value={0}
        key={"picker-item-" + currentNiveauxToRender.length + "-" + "0"}
      />
    ];
    if (niveaux && niveaux.length > 0) {
      for (let i = 0; i < niveaux.length; i++) {
        pickerItems.push(
          <Picker.Item
            label={niveaux[i].nom}
            value={niveaux[i].id}
            key={"picker-item-" + currentNiveauxToRender.length + "-" + niveaux[i].id}
          />
        );
      }
    } 
    console.log(pickerItems);
    return pickerItems;
  }


  const addNiveauPicker = (status) => {
    
    setForm1((f) => {

      let niveaux = [];
      for (let i = 0; i < allData.niveaux.length; i++) {
        if (status.niveaux.includes(allData.niveaux[i].id)) {
          niveaux.push(allData.niveaux[i]);
        }
      }

      if (niveaux && Array.isArray(niveaux) && niveaux.length > 0) {

          let group = [];
        
          group.push(
            <Picker
              style={{...styles.sectionFieldChoice, fontFamily: "OpenSansRegular", marginTop: 30}}
              selectedValue={0}
              onValueChange={(itemValue, itemIndex) => {
                console.log(f.niveauxToRender);
                updateNiveauPicker(niveaux, itemValue, f.niveauxToRender.length)
              }
              }
            >
              {defineNiveauPickerItemsToAdd(niveaux, f.niveauxToRender)}
            </Picker>
          );

          console.log("IIIIIIIIIIIIIIIIIIIIIIIIIII");

          return {
            ...f,
            niveauxToRender: [...(f.niveauxToRender), group],
            boxTabsToRender: [...(f.boxTabsToRender), []],
            selectedNiveaux: [...(f.selectedNiveaux), [false]],
            boxIds: [...(f.boxIds), [0]],
            allTouchedObjs: [...(f.allTouchedObjs)],
          }
    }else {
      return {...f}
    }
  
    });


    console.log("HHHHHHHHHHHHHHHHHHHHHHHHH");

    if(form1Error.niveauError) {
      setForm1Error((f) => {let obj = {...f, niveauError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, niveauErrorMessage: ""}; return obj;});
    }

    console.log("JJJJJJJJJJJJJJJJJJJJJJJJJJJJ");
  };




  const updateNiveauPicker = (niveaux, idNiveauToSet, indexInPickerTab) => {
    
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
          style={{...styles.sectionFieldChoice, fontFamily: "OpenSansRegular", marginTop: 30}}
          selectedValue={idNiveauToSet}
          onValueChange={(itemValue, itemIndex) =>
            updateNiveauPicker(niveaux, itemValue, indexInPickerTab)
          }
        >
          {defineNiveauPickerItemsToAdd(niveaux, f.niveauxToRender)}
        </Picker>
      );

      console.log(group);

      console.log("+++++++++++++++++++++++++++++");
      let ids = [];
      let checkBoxItems = [];
      let selection = [];
      let niveauOnPicker = niveauOnPicker = searchForNiveau(niveaux, idNiveauToSet);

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
                onValueChange={(newValue) => updateBox(niveaux, newValue, i, indexInPickerTab, 1)}
                color={customStyle?.color || blue}
              />
              <Text style={{...styles.textBox, fontFamily: "OpenSansRegular", color: customStyle?.color}}>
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
        allTouchedObjs: [...(f.allTouchedObjs), niveauOnPicker],
      }});


      
      setForm1Error((f) => {let obj = {...f, niveauError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, niveauErrorMessage: ""}; return obj;});
    
  };



  const updateBox = (niveaux, value, indexInListBox, indexInPickerTab, levelBox) => {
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
  
      let touchedNiveau = searchForNiveau(niveaux, f.boxIds[indexInPickerTab][levelBox][indexInListBox]);
      if(touchedNiveau) {
        checkBoxItems[indexInListBox] = (
          <View style={styles.box}>
            <CheckBox
              key={"box-" + indexInPickerTab + "-" + touchedNiveau.id}
              value={value}
              onValueChange={(newValue) => updateBox(niveaux, newValue, indexInListBox, indexInPickerTab, levelBox)}
              color={customStyle?.color || blue}
            />
            <Text style={{...styles.textBox, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{touchedNiveau.nom}</Text>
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

      let checkedNiveaux = checkedNiveauxIds.map((id) => searchForNiveau(niveaux, id));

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
                    updateBox(niveaux, newValue, currentCounter, indexInPickerTab, levelBox + 1);
                  }}
                  color={customStyle?.color || blue}
                />
                <Text style={{...styles.textBox, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{checkedNiveaux[l].sous_niveaux[m].nom}</Text>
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
        allTouchedObjs: (touchedNiveau && touchedNiveau.id && value) ? [...f.allTouchedObjs, touchedNiveau] : f.allTouchedObjs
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



  
  return (
    <View style={{width: '100%'}}>
      <View style={{...styles.section}}>
        <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>Prénom</Text>
        <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={updatePrenom} value={form1.prenom}/>
        {form1Error.prenomError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.prenomErrorMessage}</Text>):''}
      </View>
      <View style={{...styles.section}}>
        <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>Nom</Text>
        <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={updateNom} value={form1.nom}/>
        {form1Error.nomError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.nomErrorMessage}</Text>):''}
      </View>
      <View style={{...styles.section}}>
        <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>Email</Text>
        <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={updateEmail} value={form1.email} placeholder="xxxxxxxxxxxxx@xxx.xxx"/>
        {form1Error.emailError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.emailErrorMessage}</Text>):''}
        
        {form1Error.emailError &&
          <Link label={"Pas de mail ? Cliques ici pour en créer."} url={"https://workspace.google.com/intl/fr/gmail/"} styleBtn={false}/>}
      </View>
      <View style={styles.section}>
          <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>
            Pays d'étude ou d'enseignement
          </Text>
          <TouchableOpacity onPress={() => setIsPaysModalVisible(true)} style={{...styles.sectionField, fontFamily: "OpenSansRegular"}}>
            <View style={{flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginHorizontal: 10, marginTop: 4}}>
            <Text style={{fontSize: 18, fontFamily: "OpenSansRegular"}}>
              {form1.pays && form1.pays.nom
                ? form1.pays.nom
                : "Où étudiez-vous ?"}
            </Text>
            <Ionicons name="caret-down-outline" size={25} color="black" />
            </View>
          </TouchableOpacity>
          {form1Error.paysError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.paysErrorMessage}</Text>):''}
      </View>

      <View style={{...styles.section}}>
        <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>Téléphone</Text>
        <View style={{flexDirection: "row", justifyContent: 'space-between'}}>
          <View 
          style={{flexDirection: "row", backgroundColor: "white", borderColor: 'black', borderWidth: 1, alignItems: 'center', paddingHorizontal: 5}}>
              {(form1.pays && form1.pays.indicatif) ?
                <View style={{flexDirection: "row"}}>
                  <Image style={{width: 28, height: 20}} source={form1.pays.image}/>
                  <Text style={{fontSize: 18, fontFamily: "OpenSansRegular"}}> {form1.pays.indicatif}</Text>
                </View>
                : <Text style={{fontSize: 18, fontFamily: "OpenSansRegular"}}>    --- </Text>
              }
          </View>
          <View style={{flex: 1, marginLeft: 10}}>
            <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={updatePhoneNumber} value={form1.phoneNumber}/>
          </View>
        </View>
        {form1Error.phoneNumberError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.phoneNumberErrorMessage}</Text>):''}
      </View>

      {form1.isStaticStatus ? 
        (form1.selectedStatus && 
          (((form1.selectedStatus.rang == statusRank.ELEVE) || (form1.selectedStatus.rang == statusRank.ETUDIANT)) ?
            <View style={{...styles.section, flexDirection: "column"}}>
              <View style={{flexDirection: "row"}}>
                <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{"Classe   "}</Text>
                <TouchableOpacity onPress={() => {
                      setForm1((f) => {return {...f, isStaticStatus: !(f.isStaticStatus), staticStatus: "", selectedStatus: null, isStaticMatieres: false}});
                }}>
                  <Ionicons name="pencil-sharp" color={customStyle?.color} size={20}/>
                </TouchableOpacity>
              </View>
              <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{form1.staticStatus}</Text>
            </View> 
              :
            ((form1.selectedStatus.rang == statusRank.PROFESSEUR) ? 
              <View style={{...styles.section, flexDirection: "column"}}>
                <View style={{flexDirection: "row"}}>
                  <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{"Classes enseignées   "}</Text>
                  <TouchableOpacity onPress={() => {
                        setForm1((f) => {return {...f, isStaticStatus: !(f.isStaticStatus), staticStatus: "", selectedStatus: null, isStaticMatieres: false}});
                  }}>
                    <Ionicons name="pencil-sharp" color={customStyle?.color} size={20}/>
                  </TouchableOpacity>
                </View>
                <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color, fontWeight: "bold"}}>{form1.staticStatus}</Text>
                <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{form1.staticMatieres}</Text>
              </View> 
                :
              <View style={{...styles.section, flexDirection: "column"}}>
                    <View style={{flexDirection: "row"}}>
                      <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{"Classe   "}</Text>
                      <TouchableOpacity onPress={() => {
                            setForm1((f) => {return {...f, isStaticStatus: !(f.isStaticStatus), staticStatus: "", selectedStatus: null, isStaticMatieres: false}});
                      }}>
                        <Ionicons name="pencil-sharp" color={customStyle?.color} size={20}/>
                      </TouchableOpacity>
                    </View>
                    <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{form1.staticStatus}</Text>
              </View>
            ))
      )  
      :
      (
      <View>
          {(allData.statuses && (allData.statuses.length>0)) ?
          <View style={{...styles.section}}>
            <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>Statut</Text>
            <Picker style={{...styles.sectionFieldChoice, fontFamily: "OpenSansRegular"}} 
                    selectedValue={form1.selectedStatus && form1.selectedStatus.id} 
                    onValueChange={(itemValue, itemIndex) => updateStatus(itemValue)}
                    itemStyle={{color: "black"}}
            >
              {printAllStatus()}
            </Picker>
            {form1Error.statusError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.statusErrorMessage}</Text>):''}
          </View>
          : ((form1.pays && form1.pays.indicatif) ? 
              <ActivityIndicator style={{ alignSelf: 'center', marginTop: styles.section.marginTop }} />
            : '')
          }

          {form1.typeEnseignementToRender}

          {form1.selectedStatus && 
            (((form1.selectedStatus.rang == statusRank.ELEVE) || (form1.selectedStatus.rang == statusRank.ETUDIANT)) 
              ? ((form1 && form1.niveauxToRender && (form1.niveauxToRender.length > 0))  ?
                  <View style={styles.section2}>
                    <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>Niveau</Text>
                    {form1.niveauxToRender}
                    {form1Error.niveauError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.niveauErrorMessage}</Text>):''}
                  </View> : '')
              : 
              ((form1.selectedStatus.rang == statusRank.PROFESSEUR) ? 
                ((form1 && form1.niveauxToRender && (form1.niveauxToRender.length > 0))  ?
                <View style={styles.section2}>
                  <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>Niveaux enseignés</Text>
                  {form1.niveauxToRender}
                  {form1 && form1.niveauxToRender && form1.niveauxToRender.length > 0 &&
                    <View style={{flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center'}}>
                      <TouchableOpacity onPress={() => removeNiveauPicker()} style={{padding: 10}}>
                        <Ionicons name="remove-circle-outline" size={35} color={customStyle?.color || blue} />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => addNiveauPicker(form1.selectedStatus)} style={{padding: 10}}>
                        <Ionicons name="add-circle-outline" size={35} color={customStyle?.color || blue} />
                      </TouchableOpacity>
                    </View>}
                  {form1Error.niveauError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.niveauErrorMessage}</Text>):''}
                </View> : '')
                : ''
              )
          )}
      </View>
      )
    }

    {isLoading2 && toLoad}
    
    {isPaysModalVisible && 
          
          <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
              <Modal 
                  visible={isPaysModalVisible} 
                  onRequestClose = {() => {}}
                  animationType="slide"
                  transparent={true}
              >
                  <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                    <View style={{...styles.container, backgroundColor:"white"}}>
                      <ScrollView>
                        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                          <View style={{flexDirection: "row", alignItems: "center"}}>
                            <Ionicons name='flag' color={"black"} size={30} />
                            <Text style={{fontSize: 18, fontFamily: "OpenSansBold"}}>
                              {" Choisissez votre pays d'étude :"}
                            </Text>
                          </View>
                          <TouchableOpacity onPress={() => {setIsPaysModalVisible(false)}}
                              style={{
                                    justifyContent: "center",
                                    alignItems: "center",
                                    paddingVertical: 10}}>
                            <Ionicons name='close-outline' color='red' size={40} />
                          </TouchableOpacity>
                        </View>

                        <View style={{marginVertical: 50, marginHorizontal: 10, flexDirection: "column", width: "100%"}}>
                            {paysToRender}
                        </View>
                             
                      </ScrollView>
                    </View>
                  </View>
              </Modal>
          </View>
      }
    </View>
  )
}

export default FormInscription;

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
    fontWeight: "bold",
    fontSize: 22,
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginVertical: 10,
  },
  header2: {
    fontWeight: "bold",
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
  sectionValue:{
    fontSize: 18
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
  },
  sectionFieldChoiceTree: {
    width: '100%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10,
    marginTop: 5,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }

});