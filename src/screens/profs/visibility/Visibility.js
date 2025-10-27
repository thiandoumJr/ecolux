import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useContext, useEffect, useState } from 'react';
import { ActivityIndicator, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { API_SERVER, blue, lightBlue } from "../../../../assets/constants";
import { getLocalTendances } from '../../../navigation/algos';
import { AuthContext } from "../../../navigation/index";

/* <> </> */
const VisibilityScreen = ({navigation}) => {

  const {userData, setUserData, globalData, setGlobalData} = useContext(AuthContext);

  const similarColorToBackgroundImage = globalData?.globalDataObject?.similar_color_to_background_image || "white";
  const fontColorOnBackgroundColor = globalData?.globalDataObject?.font_color_on_background_color || "black";
  const fontColorOnBackgroundImage = globalData?.globalDataObject?.font_color_on_background_image || "black";
  const backgroundColorOnBackgroundImage = globalData?.globalDataObject?.background_color_on_background_image || lightBlue;
  const fontColorOnBackgroundImage2 = globalData?.globalDataObject?.font_color_on_background_image_2 || fontColorOnBackgroundImage;
  const fontColorOnBackgroundImage3 = globalData?.globalDataObject?.font_color_on_background_image_3 || fontColorOnBackgroundImage2;
  const fontColorOnBackgroundColor2 = globalData?.globalDataObject?.font_color_on_background_color_2 || fontColorOnBackgroundColor;
  const fontColorOnBackgroundColor3 = globalData?.globalDataObject?.font_color_on_background_color_3 || fontColorOnBackgroundColor2;
  const backgroundColorOnBackgroundImage2 = globalData?.globalDataObject?.background_color_on_background_image_2 || backgroundColorOnBackgroundImage;
  const backgroundColorOnBackgroundImage3 = globalData?.globalDataObject?.background_color_on_background_image_3 || backgroundColorOnBackgroundImage2;


  
  const [tendances, setTendances] = useState(null);
  const [localTendances, setLocalTendances] = useState(null);

  // State to manage loading indicator
  const [loading, setLoading] = useState(true);

  const [isLightOn, setIsLightOn] = useState(false);
  
  useEffect(() => {
      const intervalId = setInterval(() => {
              setIsLightOn(prevState => !prevState);
      }, 3000); // 3000ms = 3 seconds
        
      // Clean up the interval on component unmount
      return () => clearInterval(intervalId);      
    }, []);

  /* 
  {
    "tendances": [
      {
        "pays": {
          "nom": "Sénégal",
          "indicatif": "+221",
          "data": {
            "totale": { "nb_eleves_inscrits": 100, "nb_profs_inscrits": 10, "nb_demandes": 5 },
            "mois": [{"nom": "Mai", "code": 5, "nb_eleves_inscrits": 7, "nb_profs_inscrits": 4, "nb_demandes": 1 },
                     {"nom": "Juin", "code": 6, "nb_eleves_inscrits": 12, "nb_profs_inscrits": 6, "nb_demandes": 3 }], 
            "disciplines": [{"nom": "Maths", "nb_demandes": 3, "id": 10},
                            {"nom": "Physique", "nb_demandes": 5, "id": 11},
                            {"nom": "Chimie", "nb_demandes": 2, "id": 12},
                            {"nom": "Informatique", "nb_demandes": 8, "id": 13},
                            {"nom": "Français", "nb_demandes": 4, "id": 14}], 
            "regions": [
              {"nom": "Dakar", "nb_demandes": 5, "id": 2},
              {"nom": "Kaolack", "nb_demandes": 3, "id": 3}
            ]
          }
        }
      }
    ]
  }
  */


  useEffect(() => {
    requestTendances();
  } , []);


  const requestTendances = () => {
        fetch(API_SERVER + "/api/ecoluxCompanyInfos/" 
        , { 
          method: "GET",
          headers: {
            "Content-Type": "application/json"
          }
        })
        .then((response) => {
          if(response.status == 200){
            response.json()
            .then((resp) => { 

                //console.log(resp);
                if (resp && resp.ecoluxCompany && resp.ecoluxCompany.tendances_prof) {
                  setTendances(resp.ecoluxCompany.tendances_prof);

                  if (userData && userData.user && userData.user.pays) {
                    //console.log(getLocalTendances(resp.ecoluxCompany.tendances_prof, userData.user.pays.indicatif));

                    setLocalTendances(getLocalTendances(resp.ecoluxCompany.tendances_prof, userData.user.pays.indicatif));
                  }
                }
                
            }).catch((error) => {
                console.log(error);
            })
          }
        })
        .catch((error) => {
            console.log(error);
        })
        .finally(() => setLoading(false));
  }


  // Display loading indicator while data is being fetched
  if (loading) {
    return (
      <View style={{...styles.centered, backgroundColor: similarColorToBackgroundImage}}>
        <ActivityIndicator size="large" color={fontColorOnBackgroundImage} />
        <Text style={{...styles.loadingText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>Chargement des tendances ...</Text>
      </View>
    );
  }


  // Destructure the data for easier access
  const  totale = localTendances && localTendances.data && localTendances.data.totale;
  const  disciplines = localTendances && localTendances.data && localTendances.data.disciplines ;
  const  mois = localTendances && localTendances.data && localTendances.data.mois;

  if(!(totale || disciplines || mois)){
    return (
    <View style={{...styles.centered, backgroundColor: similarColorToBackgroundImage}}>
        <MaterialCommunityIcons name="chart-bell-curve-cumulative" size={50} color={fontColorOnBackgroundImage} />
        <Text style={{...styles.loadingText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundImage}}>Les tendances seront bientôt disponibles</Text>
    </View>
    );
  }

  // Find the highest month based on the 'code' attribute
  // This assumes 'code' represents the month's order or value for "highest"
  const highestMonth = mois && mois.reduce((prev, current) =>
    (prev.code > current.code) ? prev : current
  );

  // Render the main content once data is loaded
  return (
    <ImageBackground  source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                      style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                      resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
      <ScrollView style={styles.container}>
        {/* Totale Section */}
        {totale && 
          <View style={{...styles.section, backgroundColor: backgroundColorOnBackgroundImage}}>
            <Text style={{...styles.sectionTitle, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Totale</Text>
            <View style={styles.statRow}>
              <MaterialCommunityIcons name="account-group" size={24} color="#3498db" />
              <Text style={{...styles.statText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>Nombre d'élèves inscrits: </Text>
              <Text style={{...styles.statValue, fontFamily: "OpenSansBold"}}>{totale.nb_eleves_inscrits}</Text>
            </View>
            <View style={styles.statRow}>
              <MaterialCommunityIcons name="human-male-board" size={24} color="#27ae60" />
              <Text style={{...styles.statText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>Nombre de profs inscrits: </Text>
              <Text style={{...styles.statValue, fontFamily: "OpenSansBold"}}>{totale.nb_profs_inscrits}</Text>
            </View>
            <View style={styles.statRow}>
              <MaterialCommunityIcons name="clipboard-text-clock" size={24} color="#e74c3c" />
              <Text style={{...styles.statText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>Nombre de demandes: </Text>
              <Text style={{...styles.statValue, fontFamily: "OpenSansBold"}}>{totale.nb_demandes}</Text>
            </View>
          </View>
        }

        {/* Tendance [nom du mois] Section */}
        {highestMonth &&
          <View style={{...styles.section, backgroundColor: backgroundColorOnBackgroundImage}}>
            <Text style={{...styles.sectionTitle, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Tendances {highestMonth.nom}</Text>
            <View style={styles.statRow}>
              <MaterialCommunityIcons name="account-group" size={24} color="#3498db" />
              <Text style={{...styles.statText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>Nombre d'élèves inscrits: </Text>
              <Text style={{...styles.statValue, fontFamily: "OpenSansBold"}}>{highestMonth.nb_eleves_inscrits}</Text>
            </View>
            <View style={styles.statRow}>
              <MaterialCommunityIcons name="human-male-board" size={24} color="#27ae60" />
              <Text style={{...styles.statText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>Nombre de profs inscrits: </Text>
              <Text style={{...styles.statValue, fontFamily: "OpenSansBold"}}>{highestMonth.nb_profs_inscrits}</Text>
            </View>
            <View style={styles.statRow}>
              <MaterialCommunityIcons name="clipboard-text-clock" size={24} color="#e74c3c" />
              <Text style={{...styles.statText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>Nombre de demandes: </Text>
              <Text style={{...styles.statValue, fontFamily: "OpenSansBold"}}>{highestMonth.nb_demandes}</Text>
            </View>
          </View>
        }

        {/* Top 10 Section - Conditionally rendered only if disciplines exist */}
        {disciplines && disciplines.length > 0 && (
          <View style={{...styles.section, backgroundColor: backgroundColorOnBackgroundImage}}>
            <Text style={{...styles.sectionTitle, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Top 10 Disciplines</Text>
            {disciplines
              .sort((a, b) => b.nb_demandes - a.nb_demandes)
              .slice(0, 10)
              .map((discipline) => (
                <View key={discipline.id} style={styles.statRow}>
                  <MaterialCommunityIcons name="book-open-outline" size={24} color="#8e44ad" />
                  <Text style={{...styles.statText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>{discipline.nom}: </Text>
                  <Text style={{...styles.statValue, fontFamily: "OpenSansBold"}}>{discipline.nb_demandes} demandes</Text>
                </View>
              ))}
          </View>
        )}


        <TouchableOpacity style={{...styles.btn, backgroundColor: (isLightOn ? fontColorOnBackgroundColor : backgroundColorOnBackgroundImage2)}}
                        onPress = {() => navigation.navigate('support')} >
            <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: (isLightOn ? backgroundColorOnBackgroundImage : fontColorOnBackgroundColor2)}}>
                Booster les tendances en partageant l'app avec de nouvelles personnes
            </Text>
        </TouchableOpacity>

        <View style={{height: 70}}></View>
      </ScrollView>
    </ImageBackground>
  );
};

// StyleSheet for component styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f2f5',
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
      marginTop: 20,
      marginBottom: 20
  },
  btnText:{
      fontSize: 18,
      color: blue,
      textAlign: "center"
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
  errorText: {
    color: 'red',
    fontSize: 18,
    textAlign: 'center',
  },
  section: {
    backgroundColor: lightBlue, // White background for sections
    borderRadius: 12, // More rounded corners
    padding: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22, // Slightly larger title
    //fontWeight: 'bold',
    marginBottom: 15,
    color: '#333333',
    borderBottomWidth: 1,
    borderBottomColor: 'black', // Lighter border
    paddingBottom: 10,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    paddingVertical: 5,
  },
  statText: {
    fontSize: 16,
    marginLeft: 12, // Increased margin for MaterialCommunityIcons separation
    color: '#555555',
  },
  statValue: {
    fontSize: 16,
    //fontWeight: 'bold',
    color: '#007bff', // Highlighted value color
    flex: 1, // Allows value to take remaining space
    textAlign: 'right', // Align value to the right
  },
  lightOn: {
    backgroundColor: blue,
    color: 'black'
  },
  lightOff: {
    backgroundColor: 'black',
    color: blue
  }
});



export default VisibilityScreen;
