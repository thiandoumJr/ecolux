import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const WebViewTextToSpeech = ({
  text = '',
  language = 'fr-FR',
  rate = 1.0,
  pitch = 1.0,
  selectedVoice = '',
  onSpeakStart = () => {},
  onSpeakEnd = () => {},
  onError = () => {},
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isWebViewReady, setIsWebViewReady] = useState(false);
  const webviewRef = useRef(null);
  const pendingSpeech = useRef(false);

  // Déclencher la lecture quand le texte change ET que la WebView est prête
  useEffect(() => {
    if (text && text.trim() && isWebViewReady) {
      speak();
    }
  }, [text, isWebViewReady]);

  const speak = () => {
    if (!text || !text.trim()) {
      console.log('❌ Pas de texte à lire');
      return;
    }

    if (!webviewRef.current) {
      console.log('❌ WebView ref non disponible');
      return;
    }

    if (!isWebViewReady) {
      console.log('⏳ WebView pas encore prête, en attente...');
      pendingSpeech.current = true;
      return;
    }

    console.log('🔊 Début de la lecture:', text.substring(0, 50));
    setIsSpeaking(true);
    onSpeakStart();

    const jsCode = `
      (function() {
        try {
          if (typeof speechSynthesis === 'undefined') {
            window.ReactNativeWebView.postMessage(JSON.stringify({
              type: 'error',
              message: 'speechSynthesis non disponible'
            }));
            return;
          }

          // Annuler toute lecture en cours
          speechSynthesis.cancel();

          const utterance = new SpeechSynthesisUtterance(${JSON.stringify(text)});
          utterance.lang = ${JSON.stringify(language)};
          utterance.rate = ${rate};
          utterance.pitch = ${pitch};
          utterance.volume = 1.0;
          
          ${selectedVoice ? `
            const voices = speechSynthesis.getVoices();
            const voice = voices.find(v => v.voiceURI === ${JSON.stringify(selectedVoice)});
            if (voice) utterance.voice = voice;
          ` : ''}
          
          utterance.onstart = () => {
            window.ReactNativeWebView.postMessage(JSON.stringify({type: 'started'}));
          };

          utterance.onend = () => {
            window.ReactNativeWebView.postMessage(JSON.stringify({type: 'done'}));
          };
          
          utterance.onerror = (e) => {
            window.ReactNativeWebView.postMessage(JSON.stringify({
              type: 'error',
              message: e.error || 'Erreur inconnue'
            }));
          };
          
          speechSynthesis.speak(utterance);
          
          window.ReactNativeWebView.postMessage(JSON.stringify({
            type: 'info',
            message: 'speak() appelé avec succès'
          }));
        } catch (error) {
          window.ReactNativeWebView.postMessage(JSON.stringify({
            type: 'error',
            message: error.message
          }));
        }
      })();
      true;
    `;
    
    webviewRef.current.injectJavaScript(jsCode);
  };

  const stop = () => {
    if (webviewRef.current) {
      webviewRef.current.injectJavaScript('speechSynthesis.cancel(); true;');
      setIsSpeaking(false);
    }
  };

  const handleMessage = (event) => {
    try {
      const message = JSON.parse(event.nativeEvent.data);
      
      console.log('📩 Message WebView:', message.type, message.message || '');

      if (message.type === 'started') {
        console.log('✅ Lecture commencée');
      } else if (message.type === 'done') {
        console.log('✅ Lecture terminée');
        setIsSpeaking(false);
        onSpeakEnd();
      } else if (message.type === 'error') {
        console.log('❌ Erreur:', message.message);
        setIsSpeaking(false);
        onError(message.message);
      } else if (message.type === 'ready') {
        console.log('✅ WebView prête, speechSynthesis disponible');
        setIsWebViewReady(true);
        
        // Si une lecture était en attente, la lancer maintenant
        if (pendingSpeech.current) {
          pendingSpeech.current = false;
          setTimeout(() => speak(), 100);
        }
      }
    } catch (e) {
      console.log('⚠️ Message non-JSON:', event.nativeEvent.data);
    }
  };

  const handleWebViewLoad = () => {
    console.log('🌐 WebView chargée');
  };

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body>
        <script>
          // Attendre que speechSynthesis soit disponible
          function checkSpeechSynthesis() {
            if (typeof speechSynthesis !== 'undefined') {
              // Attendre que les voix soient chargées
              if (speechSynthesis.getVoices().length > 0) {
                window.ReactNativeWebView.postMessage(JSON.stringify({
                  type: 'ready',
                  message: 'speechSynthesis prêt'
                }));
              } else {
                // Attendre le chargement des voix
                speechSynthesis.onvoiceschanged = () => {
                  window.ReactNativeWebView.postMessage(JSON.stringify({
                    type: 'ready',
                    message: 'speechSynthesis prêt avec voix'
                  }));
                };
                
                // Timeout de sécurité
                setTimeout(() => {
                  window.ReactNativeWebView.postMessage(JSON.stringify({
                    type: 'ready',
                    message: 'speechSynthesis prêt (timeout)'
                  }));
                }, 1000);
              }
            } else {
              window.ReactNativeWebView.postMessage(JSON.stringify({
                type: 'error',
                message: 'speechSynthesis non supporté'
              }));
            }
          }
          
          // Lancer la vérification au chargement
          if (document.readyState === 'complete') {
            checkSpeechSynthesis();
          } else {
            window.addEventListener('load', checkSpeechSynthesis);
          }
        </script>
      </body>
    </html>
  `;

  return (
    <WebView
      ref={webviewRef}
      source={{ html: htmlContent }}
      style={styles.hiddenWebView}
      onMessage={handleMessage}
      onLoad={handleWebViewLoad}
      javaScriptEnabled={true}
      domStorageEnabled={true}
      mediaPlaybackRequiresUserAction={false}
      allowsInlineMediaPlayback={true}
    />
  );
};

export default WebViewTextToSpeech;

const styles = StyleSheet.create({
  hiddenWebView: {
    height: 0,
    width: 0,
    opacity: 0,
  },
});