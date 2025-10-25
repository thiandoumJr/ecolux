import React from "react"
import {Share, Alert} from 'react-native';

/* <> </> */

const ShareApp = ({message}) => {
    
    /*const linkPlayStore = "https://play.google.com/store/apps/details?id=<package_name>";
    const linkAppStore = "https://apps.apple.com/<country>/app/<app–name>/id<app-ID>";
    const linkPlayStore = "https://play.google.com/store/apps/details?id=org.telegram.messenger";
    const linkAppStore = "https://apps.apple.com/sn/app/snapchat/id447188370?l=fr";*/


    const onShare = async () => {
        try {
          const result = await Share.share({
            message: message,
          });

        } catch (error) {
          Alert.alert(error.message);
        }
    }

    return onShare();
} 

export default ShareApp;