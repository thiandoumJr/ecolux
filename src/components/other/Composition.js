import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  Text,
  TextInput, Alert,
  View, Modal, ScrollView
} from "react-native";
import Checkbox from "expo-checkbox";
import { blue, gray, lightBlue, maxNumberOfExercise } from "../../../assets/constants";
import { Ionicons } from "@expo/vector-icons";

const Composition = ({askConfirmation, composition, setComposition, sujet}) => {
    const [activePartie, setActivePartie] = useState(null);
    const [chemin, setChemin] = useState([]);
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);


    const goBack = () => {
        setChemin((c) => {
          const c1 = c.slice(0, -1);
          console.log(c1);
          getActivePartie(c1);
          return c1;
        });

        setActivePartie((a)  => {
            if(a.error) {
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
            let active = c; error = false;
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
                let active = c; error = false;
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

      
    const renderTitres = (newValue, indexInput, add, remove) => {
        console.log("==========================");
        console.log(newValue);
        console.log(indexInput);

        setActivePartie((a) => {
            let toRender = [], sousParties = [];
            let i = 0;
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
                            <TextInput style={styles.sectionField} 
                                onChangeText={(newValue) => {console.log(currentI); console.log("&"); console.log(newValue); renderTitres(newValue, currentI, false, false)}} 
                                value={newValue} placeholder="titre"
                            />
                        );
                        sousParties.push({...(a.sousParties[currentI]), titre: newValue});
                    }else{
                        console.log("noo match");
                        console.log(i);
                        let currentI = i;
                        toRender.push(
                            <TextInput style={styles.sectionField} 
                                onChangeText={(newValue) => {console.log(currentI); console.log("index"); console.log(i); console.log(indexInput); renderTitres(newValue, currentI, false, false)}} 
                                value={a.sousParties[currentI].titre} placeholder="titre"
                            />
                        );
                        sousParties.push({...(a.sousParties[currentI])});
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
                    <TextInput style={styles.sectionField} 
                        onChangeText={(newValue) => {console.log(i); renderTitres(newValue, i, false, false)}} 
                        value={''} placeholder="titre" 
                    />
                );
                sousParties.push({titre: ''});
            } else if (remove) {
                if ((toRender.length > 0) && (toRender.length == sousParties.length)){
                    toRender = toRender.slice(0, -1);
                    sousParties = sousParties.slice(0, -1);
                }
            }
            
            toRender = (<View style={{ flexDirection: "column", alignItems: 'center', marginVertical: 10 }}>
                            <Text style={{...styles.normalText, fontWeight: "bold", width: "100%"}}>
                                {"Renseignez la liste des titres des sous-parties de " + ((activePartie && ((activePartie.titre && activePartie.titre.trim()) || (activePartie.nom && activePartie.nom.trim()))) || sujet)}
                            </Text>

                            {toRender}

                            <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginVertical: 10 }}>
                                <TouchableOpacity onPress={() => renderTitres(newValue=undefined, indexInput=undefined, add=false, remove=true)}>
                                    <Ionicons name="remove-circle-outline" size={35} color={blue} />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => renderTitres(newValue=undefined, indexInput=undefined, add=true, remove=false)}>
                                    <Ionicons name="add-circle-outline" size={35} color={blue} />
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity style={{...styles.btn, marginVertical: 10}} onPress={() => updateComposition(chemin)}>
                                <Text style={styles.btnText}>Enregistrer</Text>
                            </TouchableOpacity>
                        </View>); 
        
            return { ...a, sousParties: sousParties, areTitres: true, areNumeros: false, toRender: toRender };
        });
    };


    const removeTitres = () => {
        setActivePartie((a) => {
        
            return { ...a, sousParties: null, areTitres: false, toRender: null };
        });
    };


    const renderNumeros = (newPickerLabelValue, newInputLabelValue, newInputDebutValue, newInputNombreValue) => {
        
        setActivePartie((a) => {
            let toRender = [], sousParties = [];
            let form = {
                label: ((newPickerLabelValue == undefined) && a && a.label) || newPickerLabelValue, 
                autre: ((newInputLabelValue == undefined) && a && a.autre) || newInputLabelValue,
                debut: ((newInputDebutValue == undefined) && a && a.debut) || Number(newInputDebutValue),
                nombre: ((newInputNombreValue == undefined) && a && a.nombre) || Number(newInputNombreValue)
            };
            
            if (form && form.label && form.nombre && form.debut && (form.debut < form.nombre) && (form.nombre < maxNumberOfExercise)) {
                for (let i = 0; i <= form.nombre; i++) {
                  toRender.push(
                    <Text style={styles.normalText} key={"nom" + (form.debut + i)}>{((form.label.toLowerCase() == "autre") ? form.autre : form.label) + " " + (form.debut + i)}</Text>
                  );
                  sousParties.push({nom: ((form.label.toLowerCase() == "autre") ? form.autre : form.label) + " " + (form.debut + i), isExo: (form.label.toLowerCase() == "exo" ? true : false)});
                }
            }
            
            toRender = (
                <View style={{ flexDirection: "column", alignItems: 'flex-start', marginVertical: 10 }}>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%", marginVertical: 10 }}>
                        <View style={{ flexDirection: "column", alignItems: "flex-start", width: "45%" }}>
                            <TouchableOpacity onPress={() => Alert.alert('Renseigner un label', 'Le label représente le nom de ce que vous voulez renseigner par leurs numéros. Par exemple Exo ou Chapitre.')}>
                                <Text style={styles.normalText}>Label ?</Text>
                            </TouchableOpacity>
                            <Picker style={styles.sectionFieldChoice}
                                    selectedValue={(form && form.label) || "---"}
                                    onValueChange={(itemValue) => renderNumeros(newPickerLabelValue = itemValue, newInputLabelValue = undefined, newInputDebutValue = undefined, newInputNombreValue = undefined)}
                            >
                                    <Picker.Item label="---" value={"---"} />
                                    <Picker.Item label="Exo" value={"Exo"} />
                                    <Picker.Item label="Chapitre" value={"Chapitre"} />
                                    <Picker.Item label="Autre" value={"Autre"} />
                            </Picker>
                        </View>
                        {(form && form.label && (form.label.toLowerCase() == "autre")) &&
                        <View style={{ flexDirection: "column", alignItems: "flex-start", width: "45%" }}>
                            <TouchableOpacity onPress={() => Alert.alert('Autre', 'Renseignez la valeur de Autre.')}>
                                <Text style={styles.normalText}>Autre ?</Text>
                            </TouchableOpacity>    
                            <TextInput style={styles.sectionField} onChangeText={(newValue) => renderNumeros(newPickerLabelValue = undefined, newInputLabelValue = newValue, newInputDebutValue = undefined, newInputNombreValue = undefined)} value={(form && form.autre)} />
                        </View>
                        }
                    </View>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%", marginVertical: 10 }}>
                        <View style={{ flexDirection: "column", alignItems: "flex-start", width: "45%" }}>
                            <TouchableOpacity onPress={() => Alert.alert('Renseigner un début', 'Le début représente le numéro avec lequel la numérotation des Chapitres ou Exos a débuté dans le livre. Par exemple 1.')}>
                                <Text style={styles.normalText}>Début ?</Text>
                            </TouchableOpacity>
                            <TextInput style={styles.sectionField} onChangeText={(newValue) => renderNumeros(newPickerLabelValue = undefined, newInputLabelValue = undefined, newInputDebutValue = newValue, newInputNombreValue = undefined)} value={(form && form.debut)} />
                        </View>
                        <View style={{ flexDirection: "column", alignItems: "flex-start", width: "45%" }}>
                            <TouchableOpacity onPress={() => Alert.alert('Renseigner un nombre', 'Le nombre représente le nombre total des exos ou chapitres que vous renseignez. Par exemple: 10, 24, 60')}>
                                <Text style={styles.normalText}>Nombre ?</Text>
                            </TouchableOpacity>
                            <TextInput style={styles.sectionField} onChangeText={(newValue) => renderNumeros(newPickerLabelValue = undefined, newInputLabelValue = undefined, newInputDebutValue = undefined, newInputNombreValue = newValue)} value={(form && form.nombre)} />
                        </View>
                    </View>
                    {toRender && toRender.length>0 &&
                    <View style={{ flexDirection: "column", alignItems: 'flex-start', marginVertical: 10, width: "100%" }}>
                        <Text style={{...styles.normalText, fontWeight: "bold", width: "100%"}}>
                            {"Liste générée des éléments de " + ((a && ((a.titre && a.titre.trim()) || (a.nom && a.nom.trim()))) || sujet)}
                        </Text>

                        {toRender}

                        <TouchableOpacity style={{...styles.btn, marginVertical: 10, alignSelf: "center"}} onPress={() => updateComposition(chemin)}>
                            <Text style={styles.btnText}>Enregistrer</Text>
                        </TouchableOpacity>
                    </View>
                    }
                </View>
            ); 
        
            return { ...a, sousParties: sousParties, areTitres: false, areNumeros: true, toRender: toRender, ...form };
        });
        
    
      };
      
      


    const removeNumeros = () => {
        setActivePartie((a) => {

            return { ...a, sousParties: null, areNumeros: false, toRender: null, label: null, autre: null, debut: 0, nombre: 0 };
        });
    };
      
  
    return (
      <View style={{ flexDirection: 'column', width: "100%" }}>
        <Text style={styles.header}>
                Composition {(activePartie && ((activePartie.titre && activePartie.titre.trim()) || (activePartie.nom && activePartie.nom.trim()))) || sujet} 
        </Text>

        <Text style={styles.link}>
            {printHistory()}
        </Text>

        {activePartie && activePartie.sousParties ?
        
            activePartie.sousParties.map((item, index) => (    
            <TouchableOpacity style={styles.partie} 
                onPress={() => {
                    if (item && (!item.isExo)) {
                        setActivePartie(item);
                        setChemin((c) => {
                            c.push(index);
                            return [...c];
                        });
                    }
                }}
            >
                <Text style={styles.normalText}>
                    {item && ((item.titre && item.titre.trim()) || (item.nom && item.nom.trim()))}
                </Text>
            </TouchableOpacity>
            ))
        : 
            <Text style={{fontSize: 18 }}>
                Aucun élément. Veuillez les ajouter.
            </Text>
        }

        <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginVertical: 20 }}>
            <TouchableOpacity style={styles.btn} onPress={() => setIsEditModalVisible(true)}>
                <Ionicons name="add-circle-outline" color={blue} size={30}/>
                <Text style={styles.btnText}> Ajouter/Modifier</Text>
            </TouchableOpacity>
            {chemin && chemin.length > 0 ? (
                <TouchableOpacity style={styles.btn} onPress={() => goBack()}>
                    <Ionicons name="arrow-back-outline" color={blue} size={30}/>
                    <Text style={styles.btnText}> Retour</Text>
                </TouchableOpacity>
            ) : (
            <TouchableOpacity style={styles.btn} onPress={() => askConfirmation()}>
                <Ionicons name="checkmark" color={blue} size={30}/>
                <Text style={styles.btnText}> Finaliser</Text>
            </TouchableOpacity>
            )}
        </View>

        {isEditModalVisible && 
      
            <View style={{position: "absolute", flex:1, elevation: 1000, zIndex: 1000, backgroundColor: "rgba(0,0,0,0.3)"}}>
                <Modal 
                    visible={isEditModalVisible} 
                    onRequestClose = {() => updateComposition(chemin)}
                    animationType="slide"
                    transparent={true}
                >
                    <View style={{...styles.centeredView, backgroundColor: "rgba(0,0,0,0.3)"}}>
                        <View style={styles.containerModal}>
                        <ScrollView>
                        <View style={{flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                            <View style={{flexDirection: "row", alignItems: "center", justifyContent: "space-around"}}>
                            <Ionicons name='key' color='black' size={30} />
                            <Text style={{fontWeight: "bold", fontSize:20,}}>
                                {" Éléments dans "}{(chemin && (chemin.length > 0)) ? activePartie && (activePartie.titre || activePartie.nom) : 'livre'}
                            </Text>
                            </View>
                            <TouchableOpacity onPress={() => updateComposition(chemin)}
                                style={{
                                    justifyContent: "center",
                                    alignItems: "center",
                                    padding: 10}}>
                            <Ionicons name='close-outline' color='red' size={40} />
                            </TouchableOpacity>
                        </View>
                        
                        <View style={{ flexDirection: "column"}}>
                            <View style={{flexDirection: "column", alignItems: "flex-start", marginVertical: 10}}>
                                <Text style={styles.link}>
                                    {printHistory()}
                                </Text>
                                <Text style={styles.normalText}>
                                    {"Qu'est-ce qui suit dans la composition ?"} <Text style={{...styles.normalText, fontWeight: "bold"}}>Des titres de sous-parties ou des numéros d'exos?</Text> {"Cochez la case.\n"}
                                </Text>
                                <View style={styles.box}>
                                    <Checkbox key="renseigner-1" value={activePartie && activePartie.areTitres && (!activePartie.areNumeros)} 
                                    onValueChange={(newValue) => {
                                        if (newValue) {
                                            renderTitres(newValue=undefined, indexInput=undefined, add=true, remove=false);
                                        } else {
                                            removeTitres();
                                        }
                                    }} color={blue} style={{padding: 5}}/>
                                    <Text style={styles.normalText}>
                                        {" des titres des sous-parties"}
                                    </Text>
                                </View>
                                <View style={styles.box}>
                                    <Checkbox key="renseigner-2" value={activePartie && activePartie.areNumeros && (!activePartie.areTitres)} 
                                    onValueChange={(newValue) => {
                                        if (newValue) {
                                            renderNumeros(undefined, undefined, undefined, undefined);
                                        } else {
                                            removeNumeros();
                                        }
                                    }} color={blue} style={{padding: 5}}/>
                                    <Text style={styles.normalText}>
                                        {" des numéros d'exos"}
                                    </Text>
                                </View>
                            </View>

                            {activePartie && activePartie.toRender}              
                            </View>
                            </ScrollView>
                        </View>
                    </View>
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
    sectionField: {
      width: '100%',
      height: 40,
      backgroundColor: blue,
      borderWidth: 1,
      borderColor: 'black',
      fontSize: 18,
      color: 'black',
      paddingHorizontal: 10,
      marginVertical: 5
    },
    sectionFieldChoice: {
      width: '100%',
      height: 40,
      backgroundColor: blue,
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
      marginBottom: 10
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
  