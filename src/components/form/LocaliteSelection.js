import { Picker } from '@react-native-picker/picker';
import { useEffect } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  View
} from "react-native";
import { API_SERVER } from "../../../assets/constants";


/* <> </> */
const LocaliteSelection = ({localiteSearch, setLocaliteSearch}) => {

  //Rule: Don't use Hooks or Call set inside another block level than function component block level 

  useEffect(() => {
    requestLocalities({id:0, toRenderBefore:[], currentLocalities:[], level:1});
  }, []);


  const updateLocalities = ({id = 0, toRenderBefore = [], currentLocalities = [], level = 1}) => {
    console.log('ççççççççççççççççççççç');
    console.log(currentLocalities);

    let toRender = [...toRenderBefore];

    let currentLocalitiesPickerItems = [<Picker.Item label="---" value={0} key={`${level}-0`} />];
    let localiteToSet = null;

    if (currentLocalities) {
        for (const loc of currentLocalities) {
            if (loc.id === id) {
                localiteToSet = loc;
            }
            currentLocalitiesPickerItems.push(
                <Picker.Item label={loc.nom} value={loc.id} key={`${level}-${loc.id}`} />
            );
        }
    }

    if (currentLocalitiesPickerItems.length > 1) {
        toRender.push(
            <Picker
                style={{...styles.sectionFieldChoice, fontFamily: "OpenSansRegular"}}
                selectedValue={id}
                onValueChange={(itemValue) => {
                    updateLocalities({id:itemValue, toRenderBefore:toRenderBefore, currentLocalities:currentLocalities, level:level});
                }}
                itemStyle={{ color: "black" }}
            >
                {currentLocalitiesPickerItems}
            </Picker>
        );
    }

    if (localiteToSet && localiteToSet.sous_localites && localiteToSet.sous_localites.length > 0) {
        toRender.push(<ActivityIndicator />);
        requestLocalities({id:id, toRenderBefore:toRender.slice(0, -1), currentLocalities:[], level:level + 1});
    }

    console.log("''''''''''''''''''''''''''''''''''''''");
    console.log(id);
    console.log(toRenderBefore);
    console.log(toRender);
    console.log(currentLocalities);
    console.log(level);

    setLocaliteSearch((l) => ({
        ...l,
        localite: localiteToSet || l.localite,
        toRender: toRender,
        error: false,
        errorMessage: ""
    }));
  };

  const requestLocalities = ({id=0, toRenderBefore=[], currentLocalities=[], level=0}) => {
    fetch(API_SERVER + '/api/sous-localites/?idLocalite='+id)
    .then((response) => response.json())
    .then((objectResponse) => {
      //console.log(objectResponse); 
      if (objectResponse && objectResponse.localites && objectResponse.localites.length > 0) {
        updateLocalities({id:id, toRenderBefore:toRenderBefore, currentLocalities:objectResponse.localites, level:level});
      }else{
        updateLocalities({id:id, toRenderBefore:toRenderBefore, currentLocalities:[], level:level});
      }

    })
    .catch((error) => {
      console.log(error); 
      Alert.alert('Oups', "La requête n'a pas été traitée.");
      setLocaliteSearch((l) => ({...l, toRender: []}));
    });
  }


  
  return (
      <View style={{width: "100%"}}>
        {localiteSearch && localiteSearch.toRender && localiteSearch.toRender.length>0 &&
          <View style={styles.section2}>
            <Text style={{...styles.sectionHeader, fontFamily: "OpenSansRegular"}}>Localite</Text>
            {localiteSearch.toRender}
          </View>
        }
      </View>
  );
}

export default LocaliteSelection;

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
  }
});