import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import Navigation from './src/navigation';
import DownloadPDF from './src/screens/recherches/home/DownloadPDF';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar/>
      <Navigation/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
