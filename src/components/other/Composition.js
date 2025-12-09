import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import Checkbox from "expo-checkbox";
import { useState } from "react";
import {
    Alert,
    Modal, ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { blue, LABELS_PARTIES, lightBlue, maxNumberOfExerciseInHierarchieComposition } from "../../../assets/constants";
import { getLabelName } from "../../navigation/algos";
import Contact from "./Contact";

const Composition = ({composition, setComposition, sujet, contact, setContact, isLoading, setIsLoading, toLoad, setToLoad, setReadyToSubmit}) => {
    const [activePartie, setActivePartie] = useState(null);
    const [chemin, setChemin] = useState([]);
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);

    const [initialActivePartie, setInitialActivePartie] = useState(null);
    
    

    const goBack = () => {
        setChemin((c) => {
          const c1 = c.slice(0, -1);
          console.log(c1);
          getActivePartie(c1);
          return c1;
        });

        setActivePartie((a)  => {
            if(a && a.error) {
                setComposition(null);
                setChemin(null);
                return null;
            }
            console.log("''''''''''''''");
            console.log(a);
            return {...a};
        });
    };

    const getActivePartie = (path) => {
        setComposition((c) => {
            let active = c; 
            let error = false;
            for (let i = 0; i < path.length; i++) {
                if (active && active.sousParties && (active.sousParties.length > path[i])){
                    active = active.sousParties[path[i]];
                }
                else{
                    error = true;
                    break;
                }
            }

            if(!error){
                setActivePartie((a) => {
                    console.log("##############");
                    console.log(active);
                    return {...active};
                });
            }else{
                setActivePartie((a) => ({...a, error: true}));
            }
            return c;
        });
    };

    const updateComposition = (path) => {
        setIsEditModalVisible(false);
        setActivePartie((a) => {
            setComposition((c) => {
                let active = c; 
                let error = false;
                for (let i = 0; i < path.length; i++) {
                    if (active && active.sousParties && (active.sousParties.length > path[i])){
                        active = active.sousParties[path[i]];
                    }
                    else{
                        error = true;
                        break;
                    }
                }

                if(!error){
                    Object.assign(active, {...a});
                    console.log("222222222222222222222222222");
                    console.log({...a});
                    console.log(active);
                          
                }
    
                console.log("éééééééééééééééééééééé");
                console.log(path);
                console.log(active);
                console.log(c);
                return {...c};
            });

            setInitialActivePartie({...a});

            return {...a};
        });
    }

    const printHistory = () => {
        let active = composition, val = "", error = false;
        if(chemin) {
            for (let i = 0; i < chemin.length; i++) {
                if (active && active.sousParties && (active.sousParties.length > chemin[i])){
                    active = active.sousParties[chemin[i]];
                    val = val + (active && ((active.titre && active.titre.trim()) || (active.nom && active.nom.trim()))) + " >> ";
                }
                else{
                    error = true;
                    break;
                }
            }

            if(!error){
                return val;
            }else{
                return "";
            }
        }
        return "";
    }

      
    const renderTitres = ({newPickerValue, newValue, indexInput, add, remove}) => {
        console.log("==========================");
        console.log(newValue);
        console.log(indexInput);

        setActivePartie((a) => {
            let toRender = [], sousParties = [];
            let i = 0;
            let valPicker = ((newPickerValue == undefined) && a && a.label) || Number(newPickerValue);
            if(a && (a.sousParties) && (a.sousParties.length > 0) && (a.areTitres)) {
                for(i = 0; i < a.sousParties.length; i++){
                    console.log("------------------------");
                    console.log(newValue);
                    console.log(i);
                    if((newValue != undefined) && (indexInput != undefined) && (indexInput == i)) {     
                        console.log("match");
                        console.log(i);
                        let currentI = i; 
                        toRender.push(
                            <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} 
                                onChangeText={(newValue) => {console.log(currentI); console.log("&"); console.log(newValue); renderTitres({newPickerValue: undefined, newValue: newValue, indexInput: currentI, add: false, remove: false})}} 
                                value={newValue} placeholder={"titre "+(i+1)}
                            />
                        );

                        let obj = {...(a.sousParties[currentI]), titre: newValue};
                        if((valPicker == LABELS_PARTIES.SOUS_PARTIE.key) || (valPicker == LABELS_PARTIES.CHAPITRE.key) || (valPicker == LABELS_PARTIES.EXO.key)){
                            obj.category = valPicker;
                        }
                        sousParties.push(obj);
                    }else{
                        console.log("noo match");
                        console.log(i);
                        let currentI = i;
                        toRender.push(
                            <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} 
                                onChangeText={(newValue) => {console.log(currentI); console.log("index"); console.log(i); console.log(indexInput); renderTitres({newPickerValue: undefined, newValue: newValue, indexInput: currentI, add: false, remove: false})}} 
                                value={a.sousParties[currentI].titre} placeholder={"titre "+(i+1)}
                            />
                        );

                        let obj = {...(a.sousParties[currentI])};
                        if((valPicker == LABELS_PARTIES.SOUS_PARTIE.key) || (valPicker == LABELS_PARTIES.CHAPITRE.key) || (valPicker == LABELS_PARTIES.EXO.key)){
                            obj.category = valPicker;
                        }
                        sousParties.push(obj);
                    }
                }
                console.log(toRender);
                console.log(sousParties);
            }

            console.log("àààààààààààààààààààà");
            console.log(add);
            if(add) {
                console.log("@@@@@@@@@@@@@");
                toRender.push(
                    <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} 
                        onChangeText={(newValue) => {console.log(i); renderTitres({newPickerValue: undefined, newValue: newValue, indexInput: i, add: false, remove: false})}} 
                        value={''} placeholder={"titre "+(i+1)}
                    />
                );
                sousParties.push({titre: ''});
            } else if (remove) {
                if ((toRender.length > 0) && (toRender.length == sousParties.length)){
                    toRender = toRender.slice(0, -1);
                    sousParties = sousParties.slice(0, -1);
                }
            }
            
            toRender = (<View style={{ flexDirection: "column", alignItems: 'center', marginTop: 10, marginBottom: 30 }}>
                            <View style={{ flexDirection: "column", alignItems: "flex-start", width: "100%" }}>
                                <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>{"Quelle est l'étape qui suit dans la hierarchie " + ((activePartie && ((activePartie.titre && activePartie.titre.trim()) || (activePartie.nom && activePartie.nom.trim()))) || sujet) + "?"}</Text>
                                <Picker style={{...styles.sectionFieldChoice}}
                                        selectedValue={valPicker || LABELS_PARTIES.UNKNOWN.key}
                                        onValueChange={(itemValue) => renderTitres({newPickerValue: itemValue, newValue: undefined, indexInput: undefined, add: false, remove:false})}
                                >
                                        <Picker.Item label="---" value={LABELS_PARTIES.UNKNOWN.key} />
                                        <Picker.Item label="Liste de sous-parties" value={LABELS_PARTIES.SOUS_PARTIE.key} />
                                        <Picker.Item label="Liste de chapitres" value={LABELS_PARTIES.CHAPITRE.key} />
                                        <Picker.Item label="Liste d'exos" value={LABELS_PARTIES.EXO.key} />
                                </Picker>
                            </View>



                            {((valPicker == LABELS_PARTIES.SOUS_PARTIE.key) || (valPicker == LABELS_PARTIES.CHAPITRE.key) || (valPicker == LABELS_PARTIES.EXO.key)) &&
                            <View style={{ flexDirection: "column", alignItems: 'center', width: "100%"}}>
                                <Text style={{...styles.normalText, fontFamily: "OpenSansBold", marginTop: 20, alignSelf: "flex-start"}}>
                                    {"Renseignez leurs titres:"}
                                </Text>

                                {toRender}

                                <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginVertical: 10 }}>
                                    <TouchableOpacity onPress={() => renderTitres({newPickerValue: undefined, newValue: undefined, indexInput: undefined, add: false, remove: true})}>
                                        <Ionicons name="remove-circle-outline" size={35} color={blue} />
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => renderTitres({newPickerValue: undefined, newValue: undefined, indexInput: undefined, add: true, remove: false})}>
                                        <Ionicons name="add-circle-outline" size={35} color={blue} />
                                    </TouchableOpacity>
                                </View>

                                <TouchableOpacity style={{...styles.btn, marginVertical: 10}} 
                                onPress={() => updateComposition(chemin)}>
                                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>Enregistrer</Text>
                                </TouchableOpacity>
                            </View>
                            }
                        </View>); 
        
            let obj = { ...a, sousParties: sousParties, areTitres: true, areNumeros: false, toRender: toRender, label: valPicker || LABELS_PARTIES.UNKNOWN.key};
            if (obj.label && ((valPicker == LABELS_PARTIES.SOUS_PARTIE.key) || (valPicker == LABELS_PARTIES.CHAPITRE.key) || (valPicker == LABELS_PARTIES.EXO.key))){
                obj.children_category = obj.label;
            }

            return obj;
        });
    };


    const removeTitres = () => {
        setActivePartie((a) => {
        
            return { ...a, sousParties: null, areTitres: false, toRender: null, label: null };
        });
    };


    const renderNumeros = ({newPickerLabelValue, newInputLabelValue, newInputDebutValue, newInputNombreValue}) => {
        
        setActivePartie((a) => {
            let toRender = [], sousParties = [];
            let form = {
                label: ((newPickerLabelValue == undefined) && a && a.label) || Number(newPickerLabelValue) || Number(LABELS_PARTIES.UNKNOWN.key), 
                autre: ((newInputLabelValue == undefined) && a && a.autre) || newInputLabelValue || "",
                debut: ((newInputDebutValue == undefined) && a && a.debut) || Number(newInputDebutValue),
                nombre: ((newInputNombreValue == undefined) && a && a.nombre) || Number(newInputNombreValue)
            };
            
            console.log("#################");
            if (form && (form.label != undefined) && (form.label != LABELS_PARTIES.UNKNOWN.key) && (form.nombre != undefined) && (form.debut != undefined) && (form.debut >=0) && (form.nombre > 0) && (form.nombre < maxNumberOfExerciseInHierarchieComposition)) {
                console.log("&&&&&&&&&&&&&&&&&&");
                for (let i = 0; i < form.nombre; i++) {
                  toRender.push(
                    <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}} key={"nom" + (form.debut + i)}>{((form.label == LABELS_PARTIES.AUTRE.key)?form.autre:getLabelName(LABELS_PARTIES, form.label))+" "+(form.debut + i)}</Text>
                  );
                  
                  let obj = {nom: ((form.label == LABELS_PARTIES.AUTRE.key)?form.autre:getLabelName(LABELS_PARTIES, form.label))+" "+(form.debut + i)};
                  if ((form.label != undefined) && ((form.label == LABELS_PARTIES.SOUS_PARTIE.key) || (form.label == LABELS_PARTIES.CHAPITRE.key) || (form.label == LABELS_PARTIES.EXO.key))){
                    obj.category = form.label;
                  }

                  sousParties.push(obj);
                }
            }

            console.log("(((((((((((((((((((((((((");
            
            toRender = (
                <View style={{ flexDirection: "column", alignItems: 'flex-start', marginVertical: 10 }}>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", width: "100%", marginVertical: 10 }}>
                        <View style={{ flexDirection: "column", alignItems: "flex-start", flex: 1, marginRight: 5 }}>
                            <TouchableOpacity onPress={() => Alert.alert('Renseigner un label', 'Le label représente le nom de ce que vous voulez renseigner par leurs numéros. Par exemple Exo ou Chapitre.')}>
                                <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}} numberOfLines={2}>{"Quelle est l'étape qui suit dans la hierarchie " + ((activePartie && ((activePartie.titre && activePartie.titre.trim()) || (activePartie.nom && activePartie.nom.trim()))) || sujet) + "?"}</Text>
                            </TouchableOpacity>
                            <Picker style={{...styles.sectionFieldChoice}}
                                    selectedValue={(form && form.label) || LABELS_PARTIES.UNKNOWN.key}
                                    onValueChange={(itemValue) => renderNumeros({newPickerLabelValue : Number(itemValue), newInputLabelValue : undefined, newInputDebutValue : undefined, newInputNombreValue : undefined})}
                            >
                                    <Picker.Item label="---" value={LABELS_PARTIES.UNKNOWN.key} />
                                    <Picker.Item label="Liste d'exos" value={LABELS_PARTIES.EXO.key} />
                                    <Picker.Item label="Liste de chapitres" value={LABELS_PARTIES.CHAPITRE.key} />
                                    <Picker.Item label="Autre" value={LABELS_PARTIES.AUTRE.key} />
                            </Picker>
                        </View>
                        {(form && (form.label != undefined) && (form.label == LABELS_PARTIES.AUTRE.key)) &&
                        <View style={{ flexDirection: "column", alignItems: "flex-start", width: "45%" }}>
                            <TouchableOpacity onPress={() => Alert.alert('Autre', 'Renseignez la valeur de Autre.')}>
                                <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>Autre ?</Text>
                            </TouchableOpacity>    
                            <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={(newValue) => renderNumeros({newPickerLabelValue : undefined, newInputLabelValue : newValue, newInputDebutValue : undefined, newInputNombreValue : undefined})} value={(form && form.autre)} />
                        </View>
                        }
                    </View>
                    <Text style={{...styles.normalText, fontFamily: "OpenSansBold", marginTop: 10}}>Infos sur la numérotation</Text>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%", marginVertical: 10 }}>
                        <View style={{ flexDirection: "column", alignItems: "flex-start", width: "45%" }}>
                            <TouchableOpacity onPress={() => Alert.alert('Renseigner un début', 'Le début représente le numéro avec lequel débute la numérotation de ce que vous voulez renseigner. Par exemple 1.')}>
                                <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>Début ?</Text>
                            </TouchableOpacity>
                            <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={(newValue) => renderNumeros({newPickerLabelValue : undefined, newInputLabelValue : undefined, newInputDebutValue : Number(newValue), newInputNombreValue : undefined})} value={(form && Number(form.debut))} />
                        </View>
                        <View style={{ flexDirection: "column", alignItems: "flex-start", width: "45%" }}>
                            <TouchableOpacity onPress={() => Alert.alert('Renseigner un nombre', 'Le nombre représente le nombre total de ce que vous voulez renseigner. Par exemple: 10, 24, 60')}>
                                <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>Nombre ?</Text>
                            </TouchableOpacity>
                            <TextInput style={{...styles.sectionField, fontFamily: "OpenSansRegular"}} onChangeText={(newValue) => renderNumeros({newPickerLabelValue : undefined, newInputLabelValue : undefined, newInputDebutValue : undefined, newInputNombreValue : Number(newValue)})} value={(form && Number(form.nombre))} />
                        </View>
                    </View>
                    {toRender && (toRender.length>0) &&
                    <View style={{ flexDirection: "column", alignItems: 'flex-start', marginVertical: 10, width: "100%" }}>
                        <Text style={{...styles.normalText, fontFamily: "OpenSansBold", width: "100%"}}>
                            {"Liste générée des éléments " + ((a && ((a.titre && a.titre.trim()) || (a.nom && a.nom.trim()))) || sujet)}
                        </Text>

                        {toRender}

                        <TouchableOpacity style={{...styles.btn, marginVertical: 10, alignSelf: "center"}} onPress={() => updateComposition(chemin)}>
                            <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}>Enregistrer</Text>
                        </TouchableOpacity>
                    </View>
                    }
                </View>
            ); 

            console.log(")))))))))))))))))))))))");

            let obj = { ...a, sousParties: sousParties, areTitres: false, areNumeros: true, toRender: toRender, ...form };
            if (obj.label != undefined){
                console.log("(((((((((((((((((((((((");
                if((obj.label == LABELS_PARTIES.AUTRE.key) || (obj.label == LABELS_PARTIES.SOUS_PARTIE.key)){
                    obj.children_category = LABELS_PARTIES.SOUS_PARTIE.key;
                }else if ((obj.label == LABELS_PARTIES.CHAPITRE.key) || (obj.label == LABELS_PARTIES.EXO.key)) {
                    obj.children_category = obj.label;
                }
            }

            console.log(")))))))))))))))))))))))");

            return obj;
        });
        
    
      };
      
      


    const removeNumeros = () => {
        setActivePartie((a) => {

            return {...a, sousParties: null, areNumeros: false, toRender: null, label: null, autre: null, debut: 0, nombre: 0 };
        });
    };


    const askConfirmation = () => {
        if(!(composition && composition.sousParties && composition.sousParties.length > 0)){
            setReadyToSubmit(false);
            Alert.alert('Composition', "Veuillez définir la composition " + sujet + ".");
        }else{
            Alert.alert('Confirmation', 'Confirmez-vous la soumission de la proposition?', [
            /*{
                text: 'Annuler',
                onPress: () => console.log('Cancel Pressed'),
                style: 'cancel',
            },*/
            {text: 'Oui', onPress: () => {
                    if (!contact) {
                        setIsEditModalVisible(false);
                        setIsLoading(true); setToLoad(<Contact setContact={setContact} setIsLoading={setIsLoading} setReadyToSubmit={setReadyToSubmit}/>);
                    }else{
                        setReadyToSubmit(true);
                    }
            }},
            {text: 'Non', onPress: () => {}}
            ]);
        }
    }

      
  
    return (
      <View style={{ flexDirection: 'column', width: "100%" }}>
        <Text style={{...styles.header, fontFamily: "OpenSansBold"}}>
            Hierarchisation {(activePartie && ((activePartie.titre && activePartie.titre.trim()) || (activePartie.nom && activePartie.nom.trim()))) || sujet} 
        </Text>

        {(chemin && (chemin.length > 0)) &&
            <Text style={{...styles.link, fontFamily: "OpenSansRegular"}}>
                {printHistory()}
            </Text>
        }

        {activePartie && activePartie.sousParties ?
        
            activePartie.sousParties.map((item, index) => (    
            <TouchableOpacity style={styles.partie} 
                onPress={() => {
                    if (item && (!(item.category == LABELS_PARTIES.EXO.key))) {
                        setInitialActivePartie(item);
                        setActivePartie(item);
                        setChemin((c) => {
                            c.push(index);
                            return [...c];
                        });
                    }
                }}
            >
                <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
                    {item && ((item.titre && item.titre.trim()) || (item.nom && item.nom.trim()))}
                </Text>
            </TouchableOpacity>
            ))
        : 
            <Text style={{fontSize: 18, fontFamily: "OpenSansRegular" }}>
                Aucun élément. Veuillez les ajouter en appuyant sur <Text style={{fontSize: 18, fontFamily: "OpenSansBold"}}>Ajouter/Modifier</Text>.
            </Text>
        }

        <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginVertical: 20 }}>
            <TouchableOpacity style={styles.btn} onPress={() => setIsEditModalVisible(true)}>
                <Ionicons name="add-circle-outline" color={blue} size={30}/>
                <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}> Ajouter/Modifier</Text>
            </TouchableOpacity>
            {(chemin && chemin.length > 0) ? (
                <TouchableOpacity style={styles.btn} onPress={() => goBack()}>
                    <Ionicons name="arrow-back-outline" color={blue} size={30}/>
                    <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}> Retour</Text>
                </TouchableOpacity>
            ) : (
            <TouchableOpacity style={styles.btn} onPress={() => askConfirmation()}>
                <Ionicons name="checkmark" color={blue} size={30}/>
                <Text style={{...styles.btnText, fontFamily: "OpenSansRegular"}}> Finaliser</Text>
            </TouchableOpacity>
            )}
        </View>

        {isLoading && toLoad}

        {isEditModalVisible && 
      
            <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <Modal 
                    visible={isEditModalVisible} 
                    onRequestClose = {() => {
                        setIsEditModalVisible(false);
                        setActivePartie(initialActivePartie);
                    }}
                    animationType="slide"
                    transparent={true}
                >
                    <KeyboardAwareScrollView
                            enableOnAndroid={true}
                            extraScrollHeight={10}
                            keyboardShouldPersistTaps="handled"
                            style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.3)"}}
                    >
                    <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                        <View style={styles.containerModal}>
                        <ScrollView>
                        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                            <View style={{flexDirection: "row", alignItems: "center", justifyContent: "space-around", paddingHorizontal: 7}}>
                            <Ionicons name='snow' color='black' size={30} />
                            <Text style={{fontFamily: "OpenSansBold", fontSize: 18, marginLeft: 5}}>
                                {" Éléments "}{(chemin && (chemin.length > 0)) ? activePartie && (activePartie.titre || activePartie.nom) : sujet}
                            </Text>
                            </View>
                            <TouchableOpacity onPress={() => {
                                setIsEditModalVisible(false);
                                setActivePartie(initialActivePartie);
                            }}
                                style={{
                                    justifyContent: "center",
                                    alignItems: "center",
                                    padding: 10}}>
                            <Ionicons name='close-outline' color='red' size={40} />
                            </TouchableOpacity>
                        </View>
                        
                        <View style={{ flexDirection: "column"}}>
                            <View style={{flexDirection: "column", alignItems: "flex-start", marginVertical: 10}}>
                                {(chemin && (chemin.length > 0)) &&
                                <Text style={{...styles.link, fontFamily: "OpenSansRegular"}}>
                                    {printHistory()}
                                </Text>}
                                <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
                                    {"Décrivons ce qui suit dans la"} <Text style={{...styles.normalText, fontFamily: "OpenSansMedium"}}>{" hierarchisation " + ((chemin && (chemin.length > 0)) ? activePartie && (activePartie.titre || activePartie.nom) : sujet)}</Text> 
                                    {". Il peut s'agir de sous-parties, de chapitres ou d'exos. Cochez une case en bas pour décrire.\n"}
                                </Text>
                                <View style={styles.box}>
                                    <Checkbox key="renseigner-1" value={activePartie && activePartie.areTitres && (!activePartie.areNumeros)} 
                                    onValueChange={(newValue) => {
                                        if (newValue) {
                                            renderTitres({newPickerValue: undefined, newValue: undefined, indexInput: undefined, add: true, remove: false});
                                        } else {
                                            removeTitres();
                                        }
                                    }} color={blue} style={{padding: 5, fontFamily: "OpenSansRegular"}}/>
                                    <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
                                        {" Décrire par titres (plus précise)"}
                                    </Text>
                                </View>
                                <View style={styles.box}>
                                    <Checkbox key="renseigner-2" value={activePartie && activePartie.areNumeros && (!activePartie.areTitres)} 
                                    onValueChange={(newValue) => {
                                        if (newValue) {
                                            renderNumeros({newPickerLabelValue: undefined, newInputLabelValue: undefined, newInputDebutValue: undefined, newInputNombreValue: undefined});
                                        } else {
                                            removeNumeros();
                                        }
                                    }} color={blue} style={{padding: 5, fontFamily: "OpenSansRegular"}}/>
                                    <Text style={{...styles.normalText, fontFamily: "OpenSansRegular"}}>
                                        {" Décrire par numéros (plus rapide)"}
                                    </Text>
                                </View>
                            </View>

                            {activePartie && activePartie.toRender}              
                            </View>
                        </ScrollView>
                        </View>
                    </View>
                    </KeyboardAwareScrollView>
                </Modal>
                </View>
            }


      </View>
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
    sectionField: {
      width: '100%',
      height: 40,
      backgroundColor: lightBlue,
      borderWidth: 1,
      borderColor: 'black',
      fontSize: 18,
      color: 'black',
      paddingHorizontal: 10,
      paddingVertical: 5,
      marginVertical: 5
    },
    sectionFieldChoice: {
      width: '100%',
      backgroundColor: lightBlue,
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
      marginBottom: 10,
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
    partie: {
      paddingHorizontal: 10,
      paddingVertical: 10,
      borderRadius: 10,
      borderColor: 'black',
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: blue,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      marginVertical: 5
    },
    btn:{
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 10,
      borderColor: 'black',
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'black',
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
    },
     btnText:{
      fontSize: 18,
      color: blue
    },
    error: {      
      fontSize: 14,
      color: 'red'
    },
    normalText: {
        fontSize: 18
    },
    link: {
        fontSize: 16,
        alignSelf: "flex-start",
        textDecorationLine:  'underline',
        color: 'blue',
        paddingLeft: 10,
        marginBottom: 10
    },
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    containerModal: {
      flexDirection: 'column',
      backgroundColor: 'white',
      width: '94%',
      borderRadius: 10,
      marginHorizontal: '3%',
      paddingHorizontal: '2%',
      borderWidth: 1,
    },
  });

  export default Composition;
  