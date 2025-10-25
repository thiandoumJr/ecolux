import React, { useEffect, useState } from 'react';
import * as Speech from 'expo-speech';

const ExpoTextToSpeech = ({
  text = '',
  language = 'fr-FR',
  rate = 1.0,
  pitch = 1.0,
  voice = '',
  onSpeakStart = () => {},
  onSpeakEnd = () => {},
  onError = () => {},
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (text && text.trim()) {
      speak();
    }

    // Cleanup : arrêter la lecture si le composant est démonté
    return () => {
      Speech.stop();
    };
  }, [text]);

  const speak = async () => {
    if (!text || !text.trim()) {
      console.log('❌ Pas de texte à lire');
      return;
    }

    try {
      // Arrêter toute lecture en cours
      await Speech.stop();

      console.log('🔊 Début de la lecture:', text.substring(0, 50));
      setIsSpeaking(true);
      onSpeakStart();

      const options = {
        language: language,
        pitch: pitch,
        rate: rate,
        onStart: () => {
          console.log('✅ Lecture commencée');
          setIsSpeaking(true);
        },
        onDone: () => {
          console.log('✅ Lecture terminée');
          setIsSpeaking(false);
          onSpeakEnd();
        },
        onStopped: () => {
          console.log('⏸️ Lecture arrêtée');
          setIsSpeaking(false);
          onSpeakEnd();
        },
        onError: (error) => {
          console.log('❌ Erreur lors de la lecture:', error);
          setIsSpeaking(false);
          onError(error);
        },
      };

      // Ajouter la voix si spécifiée
      if (voice) {
        options.voice = voice;
      }

      Speech.speak(text, options);
    } catch (error) {
      console.log('❌ Exception:', error);
      setIsSpeaking(false);
      onError(error);
    }
  };

  const stop = () => {
    Speech.stop();
    setIsSpeaking(false);
  };

  // Exposer les méthodes via ref si nécessaire
  useEffect(() => {
    // Vous pouvez utiliser un ref pour exposer stop() si besoin
  }, []);

  // Ce composant ne rend rien visuellement
  return null;
};

export default ExpoTextToSpeech;