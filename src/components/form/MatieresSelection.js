import { Ionicons } from "@expo/vector-icons";
import { Picker } from '@react-native-picker/picker';
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { API_SERVER } from "../../../assets/constants";
import { getIdsFromObjs } from "../../navigation/algos";

/* <> </> */
const MatieresSelection = ({form, setForm, formError, setFormError, formErrorMessage, setFormErrorMessage, finalAction, cancelAction, customStyle={}}) => {


  const [data, setData] = useState({});

  const [isLoading, setIsloading] = useState(true); 

  useEffect(() => {
    if ((!form.isStaticMatieres) && (!(data && data.matieres))) {
        requestData();
    }else if (!form.isStaticMatieres){
      if ((form && form.matieresToRender.length == 0)) {
          addMatiere();
      }
    }
  }, [data]);


  const requestData = async () => {
    fetch(API_SERVER + '/api/matieres/?niveaux_ids_selected=[' + getIdsFromObjs(form.trailingNiveauxObjsSelected)+']')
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
    if (data.matieres) {
      for (let i = 0; i < data.matieres.length; i++) {
        toAdd.push(<Picker.Item label={data.matieres[i].nom} value={data.matieres[i].id} key={"matieres_" + currentMatieresToRender.length + "_" + data.matieres[i].id}/>);
      }
    }
    return toAdd;
  }

  const addMatiere = () => {
    

    setForm((f) => ({
      ...f,
      matieresToRender: [
        ...(f.matieresToRender), 
        <Picker
        style={{...styles.sectionFieldChoice, marginTop: 10}}
        selectedValue={0}
        onValueChange={(itemValue, itemIndex) => updateMatiere(itemValue, f.matieresToRender.length)}>
          {defineMatierePickerItemsToAdd(f.matieresToRender)}
        </Picker>
      ],
      selectedMatieres: [
        ...(f.selectedMatieres), 0
      ]
    }));

    if(formError.matiereError) {
      setFormError((f) => {let obj = {...f, matiereError: false}; return obj;});
      setFormErrorMessage((f) => {let obj = {...f, matiereErrorMessage: ""}; return obj;});
    }
  };



  const updateMatiere = (idMatiereToSet, indexInPickerTab) => {
    setForm((f) => {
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
          style={{...styles.sectionFieldChoice, marginTop: 10}}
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


  
    setFormError((f) => {let obj = {...f, matiereError: false}; return obj;});
    setFormErrorMessage((f) => {let obj = {...f, matiereErrorMessage: ""}; return obj;});
  };



  const removeMatiere = () => {
    if (form.matieresToRender.length > 0) {
      setForm((f) => ({
        ...f,
        matieresToRender: f.matieresToRender.slice(0, -1),
        selectedMatieres: f.selectedMatieres.slice(0, -1),
      }));
    }


    if(formError.matiereError) {
      setFormError((f) => {let obj = {...f, matiereError: false}; return obj;});
      setFormErrorMessage((f) => {let obj = {...f, matiereErrorMessage: ""}; return obj;});
    }
  };



  const getMatieresIdsSelected = () => {
    let selectedIds = [];
  
    if (form.selectedMatieres && form.selectedMatieres.length > 0) {
      for (let i = 0; i < form.selectedMatieres.length; i++) {
        if (!selectedIds.includes(form.selectedMatieres[i])){
            selectedIds.push(form.selectedMatieres[i]);
        }
      }
    }

    return selectedIds;
  };

  const getMatieresObjsSelected = (matieres) => {
    let selectedIds = getMatieresIdsSelected();
    let selectedObjs = [];
    if (matieres && (matieres.length > 0)) {
      for (let i = 0; i < selectedIds.length; i++) {
        let obj = matieres.find((obj) => obj.id == selectedIds[i]);
        if (obj) {
          selectedObjs.push(obj);
        }
      }
    }
    return selectedObjs;
  };



  const handlePartMatieresPropos = () => {
    if(validateFormBeforeSendingIt()){
      console.log('Correct Form!');
      //console.log(form);
      try {
        setForm((f) => ({
          ...f,
          matieresIdsSelected: getMatieresIdsSelected(),
          matieresObjsSelected: getMatieresObjsSelected(data && data.matieres)
        }));
      
        finalAction();

      } catch (e) {
        console.log(e);
        Alert.alert("Oops! La requête n'a pas pu être traitée.");
      }
    }else{
      console.log('Wait! Incorrect Form!');
    }
  }

  const validateFormBeforeSendingIt = () => {

    //Si au moins une matiére est indiquée
    //C'est-à-dire dans selectedMatiere, il y a des ids non null
    let matiereErr, matiereMess;
    if (form.selectedMatieres && form.selectedMatieres.length > 0) {
      let exists = false;
      for (let i = 0; i < form.selectedMatieres.length; i++) {
          if (form.selectedMatieres[i] > 0) {
              exists = true;
              break;
          }
      }
      if (exists) {
          matiereErr = false;
          matiereMess = "";
      } else {
          matiereErr = true;
          matiereMess = "Quelles disciplines enseignez-vous?";
      }
    } else {
        matiereErr = true;
        matiereMess = "Quelles disciplines enseignez-vous?";
    }
    setFormError((f) => {let obj = {...f, matiereError: matiereErr}; return obj;});
    setFormErrorMessage((f) => {let obj = {...f, matiereErrorMessage: matiereMess}; return obj;});


    if(!(matiereErr)){
      return true;
    }else{
      return false;
    }
  }



  
  return (
      <View style={{width: '100%'}}>
        {form.isStaticMatieres ? 
          <View style={{...styles.section, flexDirection: "column"}}>
            <View style={{flexDirection: "row"}}>
              <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{"Matières enseignées  "}</Text>
              <TouchableOpacity onPress={() => {
                    setForm(f => ({
                      ...f,
                      isStaticMatieres: !(f.isStaticMatieres), staticMatieres: ""
                      , matieresToRender: [], selectedMatieres: [], matieresObjsSelected: null,
                    }));

                    //To relaunch useEffect () to eventually fetch Data
                    setData({});
              }}>
                <Ionicons name="pencil-sharp" color={customStyle?.color} size={20}/>
              </TouchableOpacity>
            </View>
            <Text style={{...styles.sectionValue, fontFamily: "OpenSansRegular", color: customStyle?.color}}>{form.staticMatieres}</Text>
            <View style={{flexDirection: "row", justifyContent: "space-around", alignItems: "center"}}>
                <TouchableOpacity style={{...styles.btn, backgroundColor: customStyle?.color}} onPress={() => finalAction()}>
                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: customStyle?.color2}}>Suivant</Text>
                </TouchableOpacity>

                <TouchableOpacity style={{...styles.btn, backgroundColor: customStyle?.color2}} onPress={() => cancelAction()}>
                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: customStyle?.color}}>Retour</Text>
                </TouchableOpacity>
            </View>
          </View> 
        :
        (
          <View style={{width: '100%'}}>
            {isLoading ? 
              <ActivityIndicator style={{ alignSelf: 'center', marginTop: 20, marginBottom: 10}} color={customStyle?.color}/>
          :  (data && data.matieres && data.matieres.length > 0 ?
              <View style={{width: '100%'}}>
                <View style={styles.section}>
                    {form.matieresToRender}
                    <View style={{flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center'}}>
                      <TouchableOpacity onPress={() => removeMatiere()} style={{padding: 10}}>
                        <Ionicons name="remove-circle-outline" size={35} color={customStyle?.color} />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => addMatiere()} style={{padding: 10}}>
                        <Ionicons name="add-circle-outline" size={35} color={customStyle?.color} />
                      </TouchableOpacity>
                    </View>
                    {formError.matiereError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{formErrorMessage.matiereErrorMessage}</Text>):''}
                
                </View>
                <View style={{flexDirection: "row", justifyContent: "space-around", alignItems: "center"}}>
                  <TouchableOpacity style={{...styles.btn, backgroundColor: customStyle?.color}} onPress={() => {handlePartMatieresPropos()}}>
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: customStyle?.color2}}>Suivant</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={{...styles.btn, backgroundColor: customStyle?.color2}} onPress={() => cancelAction()}>
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: customStyle?.color}}>Retour</Text>
                  </TouchableOpacity>
                </View>
              </View>
                
            : 
            <View style={{width: '100%'}}>
              <Text style={{...styles.texte, fontFamily: "OpenSansRegular", textAlign: "center", color: customStyle?.color}}>Aucune matière ou discipline n'est accessible pour le moment</Text>
              <View style={{flexDirection: "row", justifyContent: "space-around", alignItems: "center"}}>
                  <TouchableOpacity style={{...styles.btn, backgroundColor: customStyle?.color}} onPress={() => finalAction()}>
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: customStyle?.color2}}>Suivant</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={{...styles.btn, backgroundColor: customStyle?.color2}} onPress={() => cancelAction()}>
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: customStyle?.color}}>Retour</Text>
                  </TouchableOpacity>
              </View>
            </View>
          )
          }
        
        </View> 
      )}
      </View>
  );
}

export default MatieresSelection;

const styles = StyleSheet.create({
  header: {
    fontWeight: "bold",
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
  sectionValue: {
    fontWeight: "bold",
    fontSize: 18,
    color: 'black'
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
    alignSelf: "center"
  },
  sectionFieldChoice: {
    width: '100%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: 'black',
    fontSize: 18,
    color: 'black',
    paddingHorizontal: 10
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
  sectionSharedField: {
    width: '45%',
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
});