import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { useContext, useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { API_SERVER } from "../../../../../assets/constants";
import { AuthContext } from "../../navigation";

const MultiplePickers = ({ navigation }) => {

  const {userData, setUserData} = useContext(AuthContext);

  //NB: Data below has to be passed via props
  const [form1, setForm1] = useState({
    matieresToRender: [],
    selectedMatieres: [],
    matiereError: false,
    matiereErrorMessage: false,
  });

  const [itemsMatiere, setItemsMatiere] = useState([]);


  const [data, setData] = useState({});

  useEffect(() => {
    if(!data.matieres) {
      requestData();
      console.log('Data requested!');
    }else if(itemsMatiere.length == 0){
      defineItemsMatiere();
      console.log('Matieres Items defined!');
    }else{
      addMatiere();
      console.log('First definition!');
    }
    
  }, [data, itemsMatiere]
  );

  const requestData = async () => {
    fetch(API_SERVER + '/api/classes-matieres/?indicatifPays=' + userData.user.indicatif + '&niveau=' + userData.user.eleve.niveau.id)
    .then((response) => response.json())
    .then((objectResponse) => {
      //console.log(objectResponse); 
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

const addMatiere = () => {
  setForm1((f) => {return {...f, selectedMatieres: [...f.selectedMatieres, null]}});
  setForm1((f) => {return {...f, matieresToRender: [...f.matieresToRender, 
    (
      <View style={styles.sectionShared}>
        <Picker style={styles.sectionMultipleChoiceField}
                onValueChange={(itemValue, itemIndex) => updateMatiere(itemValue, f.matieresToRender.length)}>
          {itemsMatiere}
        </Picker>
        <TouchableOpacity
          onPress={() => deleteMatiere(f.matieresToRender.length)}
        >      
          <Ionicons name='remove-circle-outline' color='gray' size={35}/>    
        </TouchableOpacity>
      </View>
    )]}});
}

  const updateMatiere = (matiere, key) => {
    setForm1((f) => {
      let set = [];
      for (let i = 0; i < key; i++) {
        set[i] = f.selectedMatieres[i];
      }
      set[key] = matiere;
      for (let i = key + 1; i < f.selectedMatieres.length; i++) {
        set[i] = f.selectedMatieres[i];
      }
      console.log(key);
      console.log(set);
      return {...f, selectedMatieres: [...set]}
    });
    setForm1((f) => {
      let set = [];
      for (let i = 0; i < key; i++) {
        set[i] = f.matieresToRender[i];
      }
      set[key] = (
        <View style={styles.sectionShared}>
          <Picker style={styles.sectionMultipleChoiceField}
                  selectedValue={f.selectedMatieres[key]}
                  onValueChange={(itemValue, itemIndex) => updateMatiere(itemValue, key)}>
              {itemsMatiere}
          </Picker>
          <TouchableOpacity
            onPress={() => deleteMatiere(key)}
          >      
            <Ionicons name='remove-circle-outline' color='gray' size={35}/>    
          </TouchableOpacity>
        </View>
      );
      for (let i = key + 1; i < f.matieresToRender.length; i++) {
        set[i] = f.matieresToRender[i];
      }
      return {...f, matieresToRender: [...set]}
    });
  }

  const deleteMatiere = (key) => {
    setForm1((f)=>{
      let set1 = [], set2 = [];
      for(let i=0; i<key; i++) {
        set1[i] = f.selectedMatieres[i];
        set2[i] = f.matieresToRender[i];
      }
      if (set1.length > 0){
        return {...f, selectedMatieres:[...set1], matieresToRender:[...set2]};
      }else{
        return {...f, selectedMatieres:[], matieresToRender:[]};
      }
    });
  
  }


  return (
            <View style={styles.section}>
              <Text style={{...styles.sectionHeader, fontFamily:"OpenSansRegular"}}>Matières *</Text>
              {form1.matieresToRender}
              <TouchableOpacity onPress={() => addMatiere()} style={{alignSelf: 'center'}}>      
                <Ionicons name='add-circle-outline' color='gray' size={35}/>    
              </TouchableOpacity>
              {form1Error.matiereError?(<Text style={{...styles.error, fontFamily: "OpenSansRegular"}}>{form1ErrorMessage.matiereErrorMessage}</Text>):''}
            </View>
       
  );
};
const styles = StyleSheet.create({

  section: {
    marginTop: 20,
    width: '100%'
  },
  sectionHeader:{
    fontSize: 20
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
  sectionShared: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  }, 
  error: {
    fontSize: 14,
    color: 'red'
  }
});
export default MultiplePickers;
