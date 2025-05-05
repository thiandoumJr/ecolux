// App.js
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Button, ActivityIndicator, Platform, TouchableOpacity, Dimensions } from 'react-native';
import { WebView } from 'react-native-webview';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

export default function ClaudePDFSolution({link}) {
  // Example remote PDF URL - replace with your actual PDF URL
  //const remotePdfUrl = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
  const remotePdfUrl = link;
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [localPdfUri, setLocalPdfUri] = useState(null);
  const [showPdf, setShowPdf] = useState(false);

  /*const [htmlContent, setHtmlContent] = useState(null);


  useEffect(() => {
    const loadPdfAsBase64 = async () => {
      try {
        const base64 = await FileSystem.readAsStringAsync(localPdfUri, {
          encoding: FileSystem.EncodingType.Base64,
        });

        const html = `
              <div>
                  <embed id="pdf-viewer" src="data:application/pdf;base64,${base64}" type="application/pdf"
                      width="100%" height="100%" />
              </div>
        `;

        setHtmlContent(html);
      } catch (err) {
        console.error('Failed to load PDF:', err);
      }
    };

    if (Platform.OS === 'android' && localPdfUri) {
      loadPdfAsBase64();
    }
  }, [localPdfUri]);*/


  // Function to download and cache PDF
  const downloadAndCachePdf = async (url) => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Generate cache filename from URL
      const filename = url.split('/').pop();
      const localUri = `${FileSystem.cacheDirectory}${filename}`;
      
      // Check if file already exists in cache
      const fileInfo = await FileSystem.getInfoAsync(localUri);
      
      if (fileInfo.exists) {
        console.log('PDF already in cache, using cached version');
        setLocalPdfUri(localUri);
      } else {
        console.log('Downloading PDF...');
        
        // Download the file
        const downloadResumable = FileSystem.createDownloadResumable(
          url,
          localUri,
          {},
          (downloadProgress) => {
            const progress = downloadProgress.totalBytesWritten / downloadProgress.totalBytesExpectedToWrite;
            console.log(`Download progress: ${progress * 100}%`);
          }
        );
        
        const { uri } = await downloadResumable.downloadAsync();
        console.log('PDF downloaded to:', uri);
        setLocalPdfUri(uri);
      }
      
      setIsLoading(false);
      setShowPdf(true);
    } catch (err) {
      console.error('Error downloading PDF:', err);
      setError('Failed to download PDF. Please try again.');
      setIsLoading(false);
    }
  };

  // Function to share the PDF
  const sharePdf = async () => {
    if (localPdfUri && await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(localPdfUri);
    }
  };

  // Function to render the PDF viewer
  const renderPdfViewer = () => {
    if (!showPdf || !localPdfUri) {
      return null;
    }

    // On web platform
    if (Platform.OS === 'web') {
      return (
        <iframe
          src={localPdfUri}
          style={{ width: '100%', height: '100%' }}
        />
      );
    }

    // For iOS, we can use a file:// URL directly in WebView
    if (Platform.OS === 'ios') {
      return (
        <WebView
          source={{ uri: localPdfUri }}
          style={styles.pdfView}
          originWhitelist={['*', 'file://']}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
        />
      );
    }

    // For Android, we need a custom HTML wrapper
    if (Platform.OS === 'android') {
      const htmlContent = `
        <html>
          <body style="margin:0;padding:0;">
            <iframe src="https://docs.google.com/gview?embedded=true&url=${remotePdfUrl}" 
                    style="width:100%; height:100%;" frameborder="0"></iframe>
          </body>
        </html>
      `;
      
      return (
        <WebView
          originWhitelist={['*']}
          source={{ html: htmlContent }}
          style={{flex: 1,  width: Dimensions.get("window").width, height: Dimensions.get("window").height}}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={true}
        />
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>PDF Viewer</Text>
      </View>
      
      {!showPdf ? (
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.button} 
            onPress={() => downloadAndCachePdf(remotePdfUrl)}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>Open Remote PDF</Text>
          </TouchableOpacity>
          
          {isLoading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#0000ff" />
              <Text style={styles.loadingText}>Downloading PDF...</Text>
            </View>
          )}
          
          {error && (
            <Text style={styles.errorText}>{error}</Text>
          )}
        </View>
      ) : (
        <>
          <View style={styles.pdfActions}>
            <TouchableOpacity style={styles.actionButton} onPress={() => setShowPdf(false)}>
              <Text style={styles.actionButtonText}>Close PDF</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={sharePdf}>
              <Text style={styles.actionButtonText}>Share</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.pdfContainer}>
            {renderPdfViewer()}
          </View>
        </>
      )}
    </View>
  );
}

// Load multiple PDFs from a server
function PdfList({ pdfUrls, onPdfSelect }) {
  return (
    <View style={styles.listContainer}>
      <Text style={styles.listTitle}>Available PDFs</Text>
      {pdfUrls.map((url, index) => (
        <TouchableOpacity 
          key={index} 
          style={styles.listItem}
          onPress={() => onPdfSelect(url)}
        >
          <Text style={styles.listItemText}>
            {url.split('/').pop()}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4285F4',
    paddingTop: 40,
    paddingBottom: 15,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  actionsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  button: {
    backgroundColor: '#4285F4',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#555',
  },
  errorText: {
    marginTop: 20,
    color: 'red',
    textAlign: 'center',
  },
  pdfContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    margin: 10,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  pdfView: {
    flex: 1,
  },
  pdfActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  actionButton: {
    backgroundColor: '#4285F4',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
    margin: 5,
  },
  actionButtonText: {
    color: 'white',
    fontWeight: '500',
  },
  listContainer: {
    padding: 15,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  listItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4285F4',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  listItemText: {
    fontSize: 16,
  },
});