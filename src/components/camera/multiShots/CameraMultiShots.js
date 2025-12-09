//import liraries
import { useContext, useEffect, useRef, useState } from "react";

import {
  Ionicons
} from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import {
  Alert,
  Dimensions, Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { blue, compressImageQuality, scrCamera } from "../../../../assets/constants";
import { AuthContext } from "../../../navigation/index";
import Loading from "../../loading/loading";
import CameraPreview from "./CameraPreview";
import Gallery from "./Gallery";


// create a component
const CameraMultiShots = ({ tab, setTab, finalAction, showGallery, setShowGallery, isLoadingCamera, setIsLoadingCamera, titreGallery, titreLoading, titreButton, consigne, confirmationQuestion }) => {
  const {screen, setScreen, userData, setUserData} = useContext(AuthContext);
  const [startCamera, setStartCamera] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toLoad, setToLoad] = useState(null);
  const [dimCamera, setDimCamera] = useState({flex: 1});
  const cameraRef = useRef();
  const [permission, requestPermission] = useCameraPermissions();
  const [flashMode, setFlashMode] = useState("off");
  const [cameraType, setCameraType] = useState("back");
  const [torchState, setTorchState] = useState(false);

  const __retakePicture = () => {
    setPreviewVisible(false);
    setCapturedImage(null);
    setTab(tab.slice(0, -1));
  };

  const __validPicture = () => {
    setPreviewVisible(false);
    setCapturedImage(null);
  };


  const __startCamera = async () => {
    const { status } = await requestPermission();

    if (status === "granted") {
      // start the camera
      setStartCamera(true);
    } else {
      Alert.alert("Accés camera refusé");
    }
  };

  const definingDimCamera = async () => {
    
    //console.log(sizes);
    let width = Dimensions.get("window").width;
    let height = Dimensions.get("window").height;

    //console.log(width);
    let A4_PAPER_HEIGHT_mm = 297;
    let A4_PAPER_WIDTH_mm = 210;


    if (width < height) {
      setDimCamera({height: parseInt((A4_PAPER_HEIGHT_mm * width)/A4_PAPER_WIDTH_mm), width: width});
    } else {
      setDimCamera({height: height, width: parseInt((A4_PAPER_WIDTH_mm * height) / A4_PAPER_HEIGHT_mm)});
    }

    

    /*let sizes = await cameraRef.current.getAvailablePictureSizesAsync("4:3");
    let closest = null;
    //console.log(parseInt(sizes[0].toLowerCase().split("x")[0]));
    if((sizes.length > 0) && (sizes[0].toLowerCase().indexOf("x") > 0)){
      closest = {height: parseInt(sizes[0].toLowerCase().split("x")[0]), width: parseInt(sizes[0].toLowerCase().split("x")[1])};
      for (let i=1; i<sizes.length; i++){
        let size = sizes[i];
        if(Math.abs(width - closest.width) > Math.abs(width - parseInt(size.toLowerCase().split("x")[1]))) {
          closest = {height: parseInt(size.toLowerCase().split("x")[0]), width: parseInt(size.toLowerCase().split("x")[1])};
        }
      }
    }
    if(closest && closest.height && closest.width){
      setDimCamera({height: parseInt((closest.height * width)/closest.width), width: width});
      //console.log({height: parseInt((closest.height * width)/closest.width), width: width});
      //console.log({height: closest.height, width: closest.width});
      //console.log({height: parseInt((A4_PAPER_HEIGHT_mm * width)/A4_PAPER_WIDTH_mm), width: width});
    }*/
  }

  useEffect(() => {

    if(!startCamera){      
      __startCamera();
    }

    definingDimCamera(); 


    //called when the component dismounts
    return () => {
      setScreen(""); //allow to show again the tab bar from index navigation
    };
  }, [startCamera]);

  const reInitLoading = () => {
    setIsLoading(false);
    setToLoad(null);
  }

  const config = () => {
    setScreen(scrCamera); 
  }

  const __takePicture = async () => {    
    if (startCamera) {
      cameraRef.current.takePictureAsync({
        quality: compressImageQuality,
        // These are the only options needed for portrait orientation
        skipProcessing: Platform.OS == 'ios', // True for iOS, false for Android
        forceUpOrientation: true,
        fixOrientation: true
      })
      .then((photo) => {
        //console.log(photo);
        if(photo) {
          photo.id = tab.length + 1;
          setTab([...tab, photo]);
          setCapturedImage(photo);
          reInitLoading();
          setTimeout(() => {
            setPreviewVisible(true);
          }, 100);
        }
      })
      .catch((error) => {
        reInitLoading();
        console.log(error);
      })
    }else{
      console.log('camera not started!');
    }
  };


  const __handleFlashMode = () => {
    if (flashMode == "on") {
      setFlashMode("off");
    } else if (flashMode == "off") {
      setFlashMode("on");
    } else {
      setFlashMode("auto");
    }
  };

  const __switchTorch = () => {
    if (torchState == true) {
      setTorchState(false);
    } else if (torchState == false) {
      setTorchState(true);
    } 
  };

  const __switchCamera = () => {
    if (cameraType === "back") {
      setCameraType("front");
    } else {
      setCameraType("back");
    }
  };
  
  return (
    <View
      style={{
        position: "absolute",
        flex: 1,
        backgroundColor: "black",
        width: Dimensions.get("window").width, 
        height: Dimensions.get("window").height, 
        borderWidth: 0,
        elevation: 500,
        zIndex: 500,
      }}
    >
      {screen != scrCamera && config()}

      {isLoading && toLoad}

      {previewVisible && capturedImage && (
        <CameraPreview
          photo={capturedImage}
          retakePicture={__retakePicture}
          validPicture={__validPicture}
          cpt={tab.length}
          setPreviewVisible={setPreviewVisible}
          previewVisible = {previewVisible}
          setShowGallery={setShowGallery}
          images={tab}
          setImages={setTab}
          dimCamera={dimCamera}
        />
      )}

     {showGallery && (
        <Gallery
          images={tab}
          setImages={setTab}
          setShowGallery={setShowGallery}
          setPreviewVisible = {setPreviewVisible}
          finalAction={finalAction}
          isLoadingCamera={isLoadingCamera}
          setIsLoadingCamera={setIsLoadingCamera}
          titreGallery = {titreGallery}
          titreLoading={titreLoading}
          titreButton={titreButton}
          consigne={consigne}
          confirmationQuestion={confirmationQuestion}
          userData={userData}
        /> 
     )}


    <View
      style={{
        flex: 1,
        width: Dimensions.get("window").width, 
        height: Dimensions.get("window").height, 
        borderWidth: 0,
        backgroundColor: "black",
        flexDirection: "column"
      }}
    >

      <View style={(dimCamera.height && dimCamera.width ? 
              (
                (Platform.OS == "ios" ?
                  {backgroundColor: "black", height: parseInt(((Dimensions.get("window").height - dimCamera.height) * 1)/4)} 
                  :
                  {backgroundColor: "black", height: parseInt((Dimensions.get("window").height - dimCamera.height)/2)} 
                )
              )
            : {backgroundColor: "black", height: 75} 
        )}>
      </View>

      <CameraView
          facing={cameraType}
          enableTorch={torchState}
          style={{...dimCamera}}
          ref={cameraRef}
          ratio="4:3"
      >
                  
      </CameraView>

      <View style={(dimCamera.height && dimCamera.width ? 
                        {position: "absolute", bottom: parseInt((Dimensions.get("window").height - dimCamera.height)/2) + 20, left: 5, elevation: 1000, zIndex: 1000}
                      : {position: "absolute", bottom: 100, left: 5, elevation: 1000, zIndex: 1000}
                    )}>
                {tab.length != 0 ? (
                      <TouchableOpacity onPress={() => setShowGallery(true)}
                        style={{
                          backgroundColor: "white",
                          borderRadius: 55,
                          width: 50,
                          height: 50,
                          alignItems: "center",
                          justifyContent: "center",
                        }}>
                        <Text style={{  fontSize: 20, color: "black", fontFamily: "OpenSansRegular"}}>{tab.length}</Text>
                      </TouchableOpacity>
                ): ''}
        </View>

        <View style={(dimCamera.height && dimCamera.width ? 
                        {position: "absolute", bottom: parseInt((Dimensions.get("window").height - dimCamera.height)/2) + 25, right: 5, elevation: 1000, zIndex: 1000}
                      : {position: "absolute", bottom: 100, right: 5, elevation: 1000, zIndex: 1000}
                    )}>
        {tab.length != 0 ? (
              <TouchableOpacity onPress={() => setShowGallery(true)}
                style={{
                  backgroundColor: blue,
                  borderRadius: 55,
                  width: 50,
                  height: 50,
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                <Ionicons name="checkmark-sharp" size={30} color="black" />
              </TouchableOpacity>
        ): ''}
        </View>


        <View style={{
                  borderWidth: 0,
                  width: Dimensions.get("window").width, 
                  height: (dimCamera.height && dimCamera.width ? 
                    (
                      (Platform.OS == "ios" ?
                        parseInt(((Dimensions.get("window").height - dimCamera.height) * 3)/4)
                        :
                        parseInt((Dimensions.get("window").height - dimCamera.height)/2) 
                      )
                    ) 
                    : 75),
                  backgroundColor: "black",
                  flexDirection: "row",
                  justifyContent: "space-around",
                  alignItems: "center"
                }}
        >
          <TouchableOpacity onPress={__switchTorch} style={styles.action}>
              {torchState == false ? (
              <Ionicons name="flash-off-outline" size={30} color="white" />
            ) : (
              <Ionicons name="flash-outline" size={30} color="white" />
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => {setIsLoading(true); setToLoad(<Loading callback={__takePicture}/>);}} style={styles.action}>
            <Ionicons name="camera-outline" size={35} color="white" />
          </TouchableOpacity>

          {/*<TouchableOpacity onPress={__switchCamera} style={styles.action}>
            {cameraType === "front" ? (
            <Ionicons name="camera-reverse-outline" size={35} color="white"/>
            ) : (<Ionicons name="camera-reverse-outline" size={35} color="white"/>
            )}
            </TouchableOpacity>*/}
        </View>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  action: {
    padding: 20,
  },
});


export default CameraMultiShots;


