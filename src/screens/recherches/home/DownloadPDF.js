import * as React from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import * as FileSystem from 'expo-file-system';
import { shareAsync } from 'expo-sharing';
import { API_SERVER } from '../../../../assets/constants';
import { AntDesign } from "@expo/vector-icons";

// You can import from local files

// or any pure javascript modules available in npm

const DownloadPDF = () => {
  const downloadFromUrl = async () => {
    const filename = "small.pdf";
    const result = await FileSystem.downloadAsync(
      API_SERVER+'/api/corrections/2/pdf',
      FileSystem.documentDirectory + filename
    );
    //console.log(result);

    save(result.uri, filename, "application/pdf");
  };

  const save = async (uri, filename, mimetype) => {
    if (Platform.OS === "android") {
      const permissions = await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
      if (permissions.granted) {
        const base64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
        await FileSystem.StorageAccessFramework.createFileAsync(permissions.directoryUri, filename, mimetype)
          .then(async (uri) => {
            await FileSystem.writeAsStringAsync(uri, base64, { encoding: FileSystem.EncodingType.Base64 });
          })
          .catch(e => console.log(e));
      } else {
        shareAsync(uri);
      }
    } else {
      shareAsync(uri);
    }
  };
  return (
    <View style={styles.container}>
        <TouchableOpacity onPress={downloadFromUrl}>
        <AntDesign name="pdffile1" size={30} color="#3B71F3" />
        </TouchableOpacity>
    </View>
  );
}
export default DownloadPDF;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: 'center',
  },
  iconStyle: {
    fontSize: 40,
    marginTop: 30,
    color: 'black',
  }
});
