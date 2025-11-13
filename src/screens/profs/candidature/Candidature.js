import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';
import { useContext, useEffect, useRef, useState } from "react";
import { Alert, AppState, Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { API_SERVER, blue, lightBlue } from "../../../../assets/constants";
import Loading from "../../../components/loading/loading";
import DiapoProf from "../../../components/other/DiapoProf";
import Link from "../../../components/other/Link";
import { getCustomJMYDateFormat } from "../../../navigation/algos";
import { AuthContext } from "../../../navigation/index";
import { getPaydunyaToken2, savePaydunyaToken2, saveUser } from "../../../navigation/UserData";

/* <> </> */
const CandidatureScreen = ({navigation}) => {
  
  const {userData, setUserData, pass, setPass, globalData, setGlobalData} = useContext(AuthContext);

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

  const [isLoading2, setIsLoading2] = useState(false);
  const [toLoad, setToLoad] = useState();
  const paydunyaToken2 = useRef("");
  const userId = useRef(0);
  const userStatus = useRef(0);
  const browserLaunched = useRef(false);
  const complementDossierRef = useRef(undefined);
  
  
  useEffect(() => {

    if((!userData.user.professeur.feu_vert_ecolux) && ((userData.user.professeur.url_formulaire && userData.user.professeur.url_formulaire.trim()) || (pass && pass.formulaire && pass.formulaire.trim()))  
      && (!userData.user.professeur.passEtudeDossierPaid)) {
        complementDossierRef.current = false;
    } else if(userData.user.professeur.feu_vert_ecolux && userData.user.professeur.feu_vert_ecolux_et_besoin_complement_dossier &&
      ((userData.user.professeur.url_complement_formulaire && userData.user.professeur.url_complement_formulaire.trim()) || (pass && pass.complement_formulaire && pass.complement_formulaire.trim())) 
      && (!userData.user.professeur.passEtudeComplementDossierPaid)){
        complementDossierRef.current = true;
    }

    getPaydunyaToken2()
    .then((token)=>{
      //console.log('paydunya Token: ' + token);
      //console.log("first check strategy");
      if(token && userData && userData.user && userData.user.id){
        checkDefinitelyPaymentFraisDossier(token, userData.user.id, userData.user.statut.rang, complementDossierRef.current);
      }
    })
    .catch( (error) => {console.log(error)})
    .finally(() => {
        savePaydunyaToken2("");
    });

    const beingOpened = AppState.addEventListener('change', (nextAppState) => {
        if ((/active|foreground/.test(nextAppState)) && (browserLaunched.current == true) && (paydunyaToken2.current) && (userId.current) && (userStatus.current)) {
          console.log('Coming from browser!');
          checkPaymentFraisDossier(paydunyaToken2.current, userId.current, userStatus.current, complementDossierRef.current, 1, 30);
          browserLaunched.current = false;
        }
      });
  
  
      return () => {
        beingOpened.remove();
      }
  
      
}, [AppState]);




const exempteDePaiement = (datePaiementDossier, datePaiementComplementDossier, delais) => {
  let lastDate = null;
  if (datePaiementDossier && datePaiementDossier.trim()) {
    datePaiementDossier = new Date(datePaiementDossier).getTime();
  }
  if (datePaiementComplementDossier && datePaiementComplementDossier.trim()) {
    datePaiementComplementDossier = new Date(datePaiementComplementDossier).getTime();
  }
  
  if (datePaiementDossier && datePaiementComplementDossier) {
    lastDate = (datePaiementDossier > datePaiementComplementDossier) ? datePaiementDossier : datePaiementComplementDossier;
  } else if (datePaiementDossier) {
    lastDate = datePaiementDossier;
  } else if (datePaiementComplementDossier) {
    lastDate = datePaiementComplementDossier;
  } else {
    lastDate = null;
  }

  if (lastDate && (delais > 0)) {
    let now = new Date().getTime();
    let diff = now - lastDate;
    let diffDays = diff / (1000 * 60 * 60 * 24);
    if ((now > lastDate) && (diffDays < delais)) {
      return true;
    } 
  }

  return false;
}


const checkDefinitelyPaymentFraisDossier = (billToken, userId, userStatus, complementDossier, invoiceType = "" , orderId = 0) =>{
    fetch(API_SERVER + '/paydunya/check-frais-dossier/?billToken=' + billToken + '&userId=' + userId + '&userStatus=' + userStatus
      + '&complementDossier=' + complementDossier
    , { 
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    })
    .then((response) => {
      if(response.status == 201){
        response.json()
        .then((resp) => {
          setUserData((u) => {
            return {...u, user: resp.user};
          });
          setPass((p) => {
            return {...p, user: resp.user};
          });
          saveUser(resp.user);
        }).catch((error) => {
          console.log(error);
        })
        .finally(() => {
          Alert.alert('Success', "Vos frais d'étude de dossier ont été payés avec succès!", [{text: 'Ok', onPress: () => {}}]);
        });
        
      }else{
        Alert.alert('Expiration page de paiement', "La page de paiement ouverte précédemment dans votre navigateur a expiré, veuillez bien fermer cette page. Echec du paiement de vos frais d'étude de dossier!", [{text: 'Ok', onPress: () => {}}]);
      }
    })
    .catch((error) => {
      Alert.alert('Expiration page de paiement', "La page de paiement ouverte précédemment dans votre navigateur a expiré, veuillez bien fermer cette page. Echec du paiement de vos frais d'étude de dossier!", [{text: 'Ok', onPress: () => {}}]);
    })
    .finally(() => {
      savePaydunyaToken2("");
    });
}


const checkPaymentFraisDossier = (billToken, userId, userStatus, complementDossier, times, maxTimes, invoiceType = "" , orderId = 0) =>{
    if (times <= maxTimes ) {
      fetch(API_SERVER + '/paydunya/check-frais-dossier/?billToken=' + billToken + '&userId=' + userId + '&userStatus=' + userStatus
        + '&complementDossier=' + complementDossier
      , { 
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      })
      .then((response) => {
        if(response.status == 200){
          setTimeout(()=>checkPaymentFraisDossier(billToken, userId, userStatus, complementDossier, times+1, maxTimes, invoiceType, orderId), 10000);

        }else if(response.status == 201){
          response.json()
          .then((resp) => {
            setUserData((u) => {
              return {...u, user: resp.user};
            });
            setPass((p) => {
              return {...p, user: resp.user};
            });
            saveUser(resp.user);
          }).catch((error) => {
            console.log(error);
          })
          .finally(() => {
            Alert.alert('Success', "Vos frais d'étude de dossier ont été payés avec succès!", [{text: 'Ok', onPress: () => {}}]);
            setIsLoading2(false);
            setToLoad('');
            savePaydunyaToken2("");
          });
          
        }else{
          Alert.alert('Expiration page de paiement', "La page de paiement ouverte précédemment dans votre navigateur a expiré, veuillez bien fermer cette page. Echec du paiement de vos frais d'étude de dossier!", [{text: 'Ok', onPress: () => {}}]);
        }
      })
      .catch((error) => {
        Alert.alert('Expiration page de paiement', "La page de paiement ouverte précédemment dans votre navigateur a expiré, veuillez bien fermer cette page. Echec du paiement de vos frais d'étude de dossier!", [{text: 'Ok', onPress: () => {}}]);
      })
    }
  }


  const usePaydunya2 = async(sum, tagline, description) => {
      let myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");
      myHeaders.append("Authorization", "Token " + userData.token);
      fetch(API_SERVER + "/paydunya/PAYviaPAR/", {
          method: "POST",
          headers: myHeaders,
          body: JSON.stringify({
              'total_amount': sum,
              'tagline': tagline,
              'description': description
          })
      })
      .then((response) => { 
          return response.json();
      })
      .then((result) => {
          //console.log(result);
          if(result.response_text && result.response_text.includes("http") && result.token){
              //On garde le token au cas où il ne revient pas dans l'app afin dé checker à son retour
              savePaydunyaToken2(result.token)
              .then(()=>{ 
                WebBrowser.openBrowserAsync(result.response_text, { showInRecents: true })
                .then((resp)=>{
                  browserLaunched.current = true;
                  userId.current = userData.user.id  || 0;
                  userStatus.current = (userData.user.statut && userData.user.statut.rang) || 0;
                  paydunyaToken2.current = result.token;
                  if(resp.type != 'opened'){
                    console.log('not opened!');
                    console.log(resp && resp.type);
                    Alert.alert('Echec', "Votre navigateur ne s'est pas ouvert pour le paiement.", [{text: 'Ok', onPress: () => {}}]);
                                                          
                    setIsLoading2(false);
                    setToLoad('');
                    savePaydunyaToken2("");
                  }else{
                    console.log('opened!');
                  }
                })
                .catch((error)=>{
                  setIsLoading2(false);
                  setToLoad('');
                  savePaydunyaToken2("");
                  console.log(error);
                  Alert.alert('Echec', "Le paiement de vos frais d'étude de dossier a échoué!", [{text: 'Ok', onPress: () => {}}]);
                })
  
              })
              .catch((error)=>{
                setIsLoading2(false);
                setToLoad('');
                console.log(error);
                Alert.alert('Echec', "Le paiement de vos frais d'étude de dossier a échoué!", [{text: 'Ok', onPress: () => {}}]);
              })
  
              
              
          }else{
              setIsLoading2(false);
              setToLoad('');      
              console.log("unexpected result!");
              Alert.alert('Echec', "Le paiement de vos frais d'étude de dossier a échoué!", [{text: 'Ok', onPress: () => {}}]);
          }
      })
      .catch((error)=>{
          setIsLoading2(false);
          setToLoad('');
          console.log(error);
      })
  }

  return (
    <View style={{flex: 1, backgroundColor: "white"}}>
      <ImageBackground source={{uri: globalData && globalData.globalDataObject && globalData.globalDataObject.app_background_image}}
                        style={{flex: 1, backgroundColor: similarColorToBackgroundImage}} 
                        resizeMode={globalData?.globalDataObject?.app_background_image_resize_mode}>
        <ScrollView style={{flex: 1}}>
          {userData && userData.user && userData.user.professeur ?
            <View style={{}}>
              <View style={{justifyContent: "center", alignItems: "center"}}>
                  <DiapoProf 
                      celebrity={null}

                      beforeCelebrityShow={[]}

                      afterCelebrityShow={["Vous êtes bon professeur ?"
                        , "Vous désirez donner des cours particuliers en tant qu'indépendant ?"
                        , "Déposez votre candidature"
                        , "Aucune commission mensuelle ne sera prélevée de vos gains mensuels"
                        , "Avec Ecolux, le fruit de votre travail est à vous."]
                      }
                  />
              </View>

              <View style={{ backgroundColor: backgroundColorOnBackgroundImage, 
                  borderRadius: 10, marginHorizontal: 10, marginVertical: 20, paddingVertical: 20
               }}>

                {userData.user.professeur.feu_vert_ecolux ?
                  <View style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: 20, marginBottom: 10, marginHorizontal: 10 }}>
                    <Image source={require('../../../../assets/check.png')} style={{ width: 80, height: 80 }} resizeMode='contain'/>
                    <Text style={{...styles.normalText, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Candidature en cours de validité</Text>
                  </View>
                :
                  <View style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: 20, marginBottom: 10, marginHorizontal: 10 }}>
                    <Image source={require('../../../../assets/uncheck.png')} style={{ width: 80, height: 80 }} resizeMode='contain'/>
                    <Text style={{...styles.normalText, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>Candidature en cours d'invalidité</Text>
                  </View>
                }

                {userData.user.professeur.date_verification_profil_terminee && userData.user.professeur.date_verification_profil_terminee.trim()
                ?
                  <Text style={{...styles.consigne, fontFamily: "OpenSansRegularItalic", marginHorizontal: 10, color: fontColorOnBackgroundColor }}>
                    Votre candidature a été etudiée pour la dernière fois le {getCustomJMYDateFormat(userData.user.professeur.date_verification_profil_terminee)}
                  </Text>
                : (((!userData.user.professeur.verification_profil_terminee) && (!userData.user.professeur.feu_vert_ecolux) && (!userData.user.professeur.exclusion))
                  &&
                  <Text style={{...styles.consigne, fontFamily: "OpenSansRegularItalic", marginHorizontal: 10, color: fontColorOnBackgroundColor }}>
                    Votre candidature n'a pas encore été étudiée. Ecolux vous notifiera le moment venu. Assurez-vous que votre dossier soit prêt et au complet.
                  </Text>
                )}

              </View>


              {userData.user.professeur.message && userData.user.professeur.message.trim() && (
                <View style={{ flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center'
                , marginVertical: 20, marginHorizontal: 10, paddingHorizontal: 10
                , backgroundColor: backgroundColorOnBackgroundImage2, borderRadius: 10, paddingVertical: 10 }}>
                  <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                    <Ionicons name='chatbubble-ellipses' color={fontColorOnBackgroundColor2} size={30}/>
                    <Text style={{...styles.infosHeader, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor2}}>{" Message de Ecolux :"}</Text>
                  </View>
                  <Text style={{...styles.normalText, textAlign: 'center', fontFamily: "OpenSansRegularItalic", color: fontColorOnBackgroundColor2}}>
                    {userData.user.professeur.message}
                  </Text>
                </View>
              )}

              {(!userData.user.professeur.feu_vert_ecolux) && ((userData.user.professeur.url_formulaire && userData.user.professeur.url_formulaire.trim()) || (pass && pass.formulaire && pass.formulaire.trim()))  && (
                <View style={{ flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center'
                , marginVertical: 20, marginHorizontal: 10, paddingHorizontal: 10, paddingVertical: 10
                , backgroundColor: backgroundColorOnBackgroundImage, borderRadius: 20 }}>
                  <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                    <Ionicons name='folder-open' color={fontColorOnBackgroundColor} size={30}/>
                    <Text style={{...styles.infosHeader, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>{" Dossier de candidature"}</Text>
                  </View>
                  <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", marginBottom: 20, color: fontColorOnBackgroundColor}}>
                    Votre dossier de candidature doit contenir l'ensemble des éléments nécessaires à l'approbation de votre candidature afin de proposer aux élèves de bons professeurs.
                  </Text>
                  <Link url={((userData.user.professeur.url_formulaire && userData.user.professeur.url_formulaire.trim()) || (pass && pass.formulaire && pass.formulaire.trim()))} label={"consulter"} styleBtn={true} customStyle={{color: fontColorOnBackgroundColor, color2: backgroundColorOnBackgroundImage}}/>
                </View>
              )}


              {(!userData.user.professeur.feu_vert_ecolux) && ((userData.user.professeur.url_formulaire && userData.user.professeur.url_formulaire.trim()) || (pass && pass.formulaire && pass.formulaire.trim()))  
                && (!userData.user.professeur.passEtudeDossierPaid) && (!exempteDePaiement(userData.user.professeur.passEtudeDossierPaidDate
                  , userData.user.professeur.passEtudeComplementDossierPaidDate, (pass && pass.delais_exemption_paiement_frais_dossier) || 0)) 
                && (
                <View style={{ flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center'
                    , marginVertical: 20, marginHorizontal: 10, paddingHorizontal: 10, paddingVertical: 10
                    , backgroundColor: backgroundColorOnBackgroundImage, borderRadius: 20 }}>
                  <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                    <Ionicons name='pricetags' color={fontColorOnBackgroundColor} size={30}/>
                    <Text style={{...styles.infosHeader, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>{" Frais d'étude de dossier"}</Text>
                  </View>
                  <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>
                    Veuillez payer les frais d'étude de dossier afin de décider de l'éligibilité ou non éligibilité de votre candidature.
                  </Text>
                  <TouchableOpacity style={{...styles.btn, backgroundColor: fontColorOnBackgroundColor}}
                    onPress={() => {
                      console.log("Good boy!");
                      setTimeout(() => {
                        setToLoad(<Loading callback={() =>  usePaydunya2(pass.frais_dossier_fcfa, "Dossier Professeur indépendant"
                          , "Paiement frais d'étude de dossier à " + pass.frais_dossier_fcfa + " FCFA pour " + userData.user.first_name + "!")} infos={"En attente du paiement de vos frais d'étude de dossier !"}/>); 
                        setIsLoading2(true);
                      }, 100);                  
                    }} >
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: backgroundColorOnBackgroundImage}}>Payer</Text>
                  </TouchableOpacity>
                </View>
              )}

              {userData.user.professeur.feu_vert_ecolux && userData.user.professeur.feu_vert_ecolux_et_besoin_complement_dossier &&
               ((userData.user.professeur.url_complement_formulaire && userData.user.professeur.url_complement_formulaire.trim()) || (pass && pass.complement_formulaire && pass.complement_formulaire.trim()))  && (
                <View style={{ flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center'
                    , marginVertical: 20, marginHorizontal: 10, paddingHorizontal: 10, paddingVertical: 10
                    , backgroundColor: backgroundColorOnBackgroundImage, borderRadius: 20 }}>
                  <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                    <Ionicons name='folder-open' color={fontColorOnBackgroundColor} size={30}/>
                    <Text style={{...styles.infosHeader, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>{" Complément Dossier"}</Text>
                  </View>
                  <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", marginBottom: 20, color: fontColorOnBackgroundColor}}>
                    Veuillez compléter votre dossier de candidature avec les éléments justificatifs afin de permettre 
                    à Ecolux de valider les nouvelles modifications de votre profil.
                  </Text>
                  <Link url={((userData.user.professeur.url_complement_formulaire && userData.user.professeur.url_complement_formulaire.trim()) || (pass && pass.complement_formulaire && pass.complement_formulaire.trim()))} label={"consulter"} styleBtn={true} customStyle={{color: fontColorOnBackgroundColor, color2: backgroundColorOnBackgroundImage}}/>
                </View>
              )}


              {userData.user.professeur.feu_vert_ecolux && userData.user.professeur.feu_vert_ecolux_et_besoin_complement_dossier &&
               ((userData.user.professeur.url_complement_formulaire && userData.user.professeur.url_complement_formulaire.trim()) || (pass && pass.complement_formulaire && pass.complement_formulaire.trim())) 
               && (!userData.user.professeur.passEtudeComplementDossierPaid) && (!exempteDePaiement(userData.user.professeur.passEtudeDossierPaidDate
                , userData.user.professeur.passEtudeComplementDossierPaidDate, (pass && pass.delais_exemption_paiement_frais_dossier) || 0)) 
              && (
                <View style={{ flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center'
                    , marginVertical: 20, marginHorizontal: 10, paddingHorizontal: 10, paddingVertical: 10
                    , backgroundColor: backgroundColorOnBackgroundImage, borderRadius: 20 
                 }}>
                  <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "center" }}>
                    <Ionicons name='pricetags' color={fontColorOnBackgroundColor} size={30}/>
                    <Text style={{...styles.infosHeader, fontFamily: "OpenSansBold", color: fontColorOnBackgroundColor}}>{" Frais d'étude complément de dossier"}</Text>
                  </View>
                  <Text style={{...styles.smallText, fontFamily: "OpenSansRegular", color: fontColorOnBackgroundColor}}>
                    Veuillez payer les frais d'étude de dossier afin d'étudier les nouvelles modifications de votre profil.
                  </Text>
                  <TouchableOpacity style={{...styles.btn, backgroundColor: fontColorOnBackgroundColor}}
                    onPress={() => {
                      console.log("Good boy!");
                      setTimeout(() => {
                        setToLoad(<Loading callback={() =>  usePaydunya2(pass.frais_complement_dossier_fcfa, "Complément dossier Professeur indépendant"
                          , "Paiement frais d'étude de dossier à " + pass.frais_complement_dossier_fcfa + " FCFA pour " + userData.user.first_name + "!")} infos={"En attente du paiement de vos frais d'étude de dossier !"}/>); 
                        setIsLoading2(true);
                      }, 100);                  
                    }} >
                      <Text style={{...styles.btnText, fontFamily: "OpenSansRegular", color: backgroundColorOnBackgroundImage}}>Payer</Text>
                  </TouchableOpacity>
                </View>
              )}


          </View>
            : ""
          }

          {isLoading2 && toLoad}

        </ScrollView>
      </ImageBackground>
    </View>

  );
}



export default CandidatureScreen;


const styles = StyleSheet.create({
  infosHeader: {
    fontSize: 18,
    //fontWeight: "bold"
  },
  info: {
    //fontWeight: "700",
    fontSize: 18,
  },
  infoSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  infoSectionContent: {
    flexDirection: "column", 
    flex: 1,
    marginRight: 5
  },
  smallText: {
    fontSize: 13
  },
  normalText: {
    fontSize: 18,
    color: 'black'
  },
  btn:{
    flexDirection: "row",
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderColor: 'black',
    borderWidth: 1,
    backgroundColor: 'black',
    marginTop: 20,
    marginBottom: 20,
    alignSelf: "center"
  },
   btnText:{
    fontSize: 18,
    color: blue
  },
  consigne: {
    fontSize: 16,
    //fontStyle: "italic",
    textAlign: "center",
    color: 'blue',
  }
});