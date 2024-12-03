import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput, ActivityIndicator,
  Image, Modal, ScrollView,
  View, TouchableOpacity, Alert
} from "react-native";
import {Picker} from '@react-native-picker/picker';
import { API_SERVER, blue, gray, green, pays } from "../../../assets/constants";
import {Ionicons} from '@expo/vector-icons';
import Loading from "../loading/loading";
import NetInfo from "@react-native-community/netinfo";


/* <> </> */
const FormInscription = ({navigation, form1, setForm1, form1Error, setForm1Error, form1ErrorMessage, setForm1ErrorMessage, hasRelated, setHasRelated}) => {

  //Rule: Don't use Hooks or Call set inside another block level than function component block level 

  const [isPaysModalVisible, setIsPaysModalVisible] = useState(false);
  const [paysToRender, setPaysToRender] = useState([]);
  const [isLoading2, setIsLoading2] = useState(false);
  const [toLoad, setToLoad] = useState(null);

  const [allData, setAllData] = useState({
    statuses: [],
    niveaux: []
  });

  const [rendered, setRendered] = useState({
    renderedNiveaux: [],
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
              <Text style={{marginRight: 5, color: "gray", fontSize: 18}}>{pays[i].indicatif}</Text>     
              <Image style={{width: 28, height: 20}} source={pays[i].image}/> 
            </View>
            <Text style={{color: "gray", fontSize: 18}}>{pays[i].nom}</Text> 
            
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
    let statusToSet = allData.statuses.find((item) => item.id == idStatusToSet); 
    setForm1({...form1, selectedStatus: statusToSet, selectedNiveaux: []});
    chooseFirstNiveau(statusToSet);

    if(form1Error.statusError){
      setForm1Error((f) => {let obj = {...f, statusError: false}; return obj;});
      setForm1ErrorMessage((f) => {let obj = {...f, statusErrorMessage: ""}; return obj;});
    }
  }

  const chooseFirstNiveau = (status) => {
    let toRender = [];
    let pickerItems = [<Picker.Item label="---" value={0} key="0" />];
  
    if (status) {
      for (let i = 0; i < allData.niveaux.length; i++) {
        if (status.niveaux.includes(allData.niveaux[i].id)) {
          pickerItems.push(<Picker.Item label={allData.niveaux[i].nom} value={allData.niveaux[i].id} key={allData.niveaux[i].id} />);
        }
      }
    }
  
    if (pickerItems.length > 1) {
      toRender.push(<Picker style={styles.sectionFieldChoice} selectedValue={0} onValueChange={(itemValue, itemIndex) => updateFirstNiveau(itemValue, status)} itemStyle={{ color: "black" }}>
          {pickerItems}
        </Picker>
      );

      setRendered({
        renderedNiveaux: toRender
      });

      setHasRelated({
        hasRelatedNiveau: true
      });
    }else{
      
      setRendered({
        renderedNiveaux: null
      });

      setHasRelated({
        hasRelatedNiveau: false      
      });
    }
  };


  const updateFirstNiveau = (idNiveauToSet, status) => {
    let niveauToSet = allData.niveaux.find((item) => item.id === idNiveauToSet);

    if (status) {
      let pickerItemsToUpdate = [<Picker.Item label="---" value={0} key="0" />];

      for (let i = 0; i < allData.niveaux.length; i++) {
        if (status.niveaux.includes(allData.niveaux[i].id)) {
          pickerItemsToUpdate.push(<Picker.Item label={allData.niveaux[i].nom} value={allData.niveaux[i].id} key={"niveau"+allData.niveaux[i].id} />);
        }
      }

      let nextPickerItemsToRender = [];

      if (niveauToSet && niveauToSet.sous_niveaux && (niveauToSet.sous_niveaux.length > 0)) {
        nextPickerItemsToRender = [<Picker.Item label="---" value={0} key="0" />];
    
        for (let i = 0; i < niveauToSet.sous_niveaux.length; i++) {
          nextPickerItemsToRender.push(<Picker.Item label={niveauToSet.sous_niveaux[i].nom} value={niveauToSet.sous_niveaux[i].id} key={"niveau"+niveauToSet.sous_niveaux[i].id} />);
        }
      }
    
      let toRender = [];

      toRender.push(<Picker style={styles.sectionFieldChoice} selectedValue={idNiveauToSet} onValueChange={(itemValue, itemIndex) => updateFirstNiveau(itemValue, status)} itemStyle={{ color: "black" }}>
            {pickerItemsToUpdate}
          </Picker>);

      if (nextPickerItemsToRender && nextPickerItemsToRender.length > 0) {
          toRender.push(<Picker style={styles.sectionFieldChoiceTree} selectedValue={0} onValueChange={(itemValue, itemIndex) => updateOneTrailingNiveau(itemValue, 1, toRender, [niveauToSet])} itemStyle={{ color: "black" }}>
            {nextPickerItemsToRender}
          </Picker>);
      }
      
      setRendered({
        renderedNiveaux: toRender
      });

      setForm1((f) => ({...f, selectedNiveaux: [niveauToSet]}));

    }


    if (form1Error.niveauError) {
      setForm1Error((f) => ({...f, niveauError: false }));
      setForm1ErrorMessage((f) => ({...f, niveauErrorMessage: "" }));
    }
  };




  const updateOneTrailingNiveau = (idNiveauToSet, indexPickerNiveau, renderedNiveaux, selectedNiveaux) => {
    /*console.log("###############");
    console.log(indexPickerNiveau);*/
   
    
    if (selectedNiveaux && (indexPickerNiveau > 0)) {
        let niveauParent = selectedNiveaux[indexPickerNiveau - 1];
        /*console.log(niveauParent);
        console.log("@@@@@@@@@@@@@@@@@@");*/
        
        if(niveauParent && niveauParent.sous_niveaux && (niveauParent.sous_niveaux.length>0)) {
          let niveauToSet = niveauParent.sous_niveaux.find((niveau) => niveau.id === idNiveauToSet);
        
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
            toRender.push(<Picker style={styles.sectionFieldChoiceTree} selectedValue={idNiveauToSet} 
              onValueChange={(itemValue, itemIndex) => updateOneTrailingNiveau(itemValue, indexPickerNiveau, toRender, [...selectedNiveaux.slice(0, indexPickerNiveau), niveauToSet])} 
              itemStyle={{ color: "black" }}>
                {pickerItemsToUpdate}
                </Picker>
            );
          }
          if (nextPickerItemsToRender && nextPickerItemsToRender.length > 0) {
            toRender.push(<Picker style={styles.sectionFieldChoiceTree} selectedValue={0} 
              onValueChange={(itemValue, itemIndex) => updateOneTrailingNiveau(itemValue, indexPickerNiveau + 1, toRender, [...selectedNiveaux.slice(0, indexPickerNiveau), niveauToSet])} 
              itemStyle={{ color: "black" }}>
                {nextPickerItemsToRender}
                </Picker>
            );
          }

          setRendered({
            renderedNiveaux: toRender
          });

          setForm1((f) => ({...f, selectedNiveaux: [...(selectedNiveaux.slice(0, indexPickerNiveau)), niveauToSet]}));
      } 
    }

    if (form1Error.niveauError) {
      setForm1Error((f) => ({...f, niveauError: false }));
      setForm1ErrorMessage((f) => ({...f, niveauErrorMessage: "" }));
    }
    
  };


  
  return (
    <View style={{width: '100%'}}>
      <View style={{...styles.section}}>
        <Text style={styles.sectionHeader}>Prénom</Text>
        <TextInput style={styles.sectionField} onChangeText={updatePrenom} value={form1.prenom}/>
        {form1Error.prenomError?(<Text style={styles.error}>{form1ErrorMessage.prenomErrorMessage}</Text>):''}
      </View>
      <View style={{...styles.section}}>
        <Text style={styles.sectionHeader}>Nom</Text>
        <TextInput style={styles.sectionField} onChangeText={updateNom} value={form1.nom}/>
        {form1Error.nomError?(<Text style={styles.error}>{form1ErrorMessage.nomErrorMessage}</Text>):''}
      </View>
      <View style={{...styles.section}}>
        <Text style={styles.sectionHeader}>Email</Text>
        <TextInput style={styles.sectionField} onChangeText={updateEmail} value={form1.email}/>
        {form1Error.emailError?(<Text style={styles.error}>{form1ErrorMessage.emailErrorMessage}</Text>):''}
      </View>
      <View style={styles.section}>
          <Text style={styles.sectionHeader}>
            Pays d'étude
          </Text>
          <TouchableOpacity onPress={() => setIsPaysModalVisible(true)} style={styles.sectionField}>
            <View style={{flexDirection: 'row', justifyContent: "space-between", alignItems: "center", marginHorizontal: 10, marginTop: 4}}>
            <Text style={{fontSize: 18}}>
              {form1.pays && form1.pays.nom
                ? form1.pays.nom
                : "Où étudiez-vous?"}
            </Text>
            <Ionicons name="caret-down-outline" size={25} color="black" />
            </View>
          </TouchableOpacity>
          {form1Error.paysError?(<Text style={styles.error}>{form1ErrorMessage.paysErrorMessage}</Text>):''}
      </View>

      <View style={{...styles.section}}>
        <Text style={styles.sectionHeader}>Téléphone</Text>
        <View style={{flexDirection: "row", justifyContent: 'space-between'}}>
          <View 
          style={{flexDirection: "row", backgroundColor: "white", borderColor: 'black', borderWidth: 1, alignItems: 'center', paddingHorizontal: 5}}>
              {(form1.pays && form1.pays.indicatif) ?
                <View style={{flexDirection: "row"}}>
                  <Image style={{width: 28, height: 20}} source={form1.pays.image}/>
                  <Text style={{fontSize: 18}}> {form1.pays.indicatif}</Text>
                </View>
                : <Text style={{fontSize: 18}}>    --- </Text>
              }
          </View>
          <View style={{flex: 1, marginLeft: 10}}>
            <TextInput style={styles.sectionField} onChangeText={updatePhoneNumber} value={form1.phoneNumber}/>
          </View>
        </View>
      </View>
      {form1.isStaticStatus ? 
        <View style={{...styles.section, flexDirection: "column"}}>
          <View style={{flexDirection: "row"}}>
            <Text style={styles.sectionHeader}>{"Classe   "}</Text>
            <TouchableOpacity onPress={() => {
                  setForm1((f) => {return {...f, isStaticStatus: !(f.isStaticStatus)}});
            }}>
              <Ionicons name="pencil-sharp" color="black" size={20}/>
            </TouchableOpacity>
          </View>
          <Text style={styles.sectionValue}>{form1.staticStatus}</Text>
        </View> 
      :
      (
      <View>
          {(allData.statuses && (allData.statuses.length>0)) ?
          <View style={{...styles.section}}>
            <Text style={styles.sectionHeader}>Statut</Text>
            <Picker style={styles.sectionFieldChoice} 
                    selectedValue={form1.selectedStatus && form1.selectedStatus.id} 
                    onValueChange={(itemValue, itemIndex) => updateStatus(itemValue)}
                    itemStyle={{color: "black"}}
            >
              {printAllStatus()}
            </Picker>
            {form1Error.statusError?(<Text style={styles.error}>{form1ErrorMessage.statusErrorMessage}</Text>):''}
          </View>
          : ((form1.pays && form1.pays.indicatif) ? 
              <ActivityIndicator style={{ alignSelf: 'center', marginTop: styles.section.marginTop }} />
            : '')
          }
          {(rendered && rendered.renderedNiveaux && rendered.renderedNiveaux.length > 0)  ?
          (<View style={styles.section2}>
            <Text style={styles.sectionHeader}>Niveau</Text>
            {rendered.renderedNiveaux}
            {form1Error.niveauError?(<Text style={styles.error}>{form1ErrorMessage.niveauErrorMessage}</Text>):''}
          </View>) : ''}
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
                    <View style={styles.container}>
                      <ScrollView>
                        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                          <View style={{flexDirection: "row", alignItems: "center"}}>
                            <Ionicons name='flag' color={blue} size={30} />
                            <Text style={{fontSize: 19, fontWeight: "bold"}}>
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
  container: {
    flexDirection: 'column',
    backgroundColor: 'white',
    width: '94%',
    borderRadius: 10,
    marginHorizontal: '3%',
    paddingHorizontal: '2%',
    borderWidth: 1
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }

});