//export const API_SERVER = "http://192.168.70.204:8000/api"
export const API_SERVER = "http://192.168.30.204:8000"
//export const API_SERVER = "http://localhost:8000/api"
//export const API_SERVER1 = "http://localhost:8000"
export const blue = "#4DD4FF"

import * as SecureStore from 'expo-secure-store';

//export async function getToken() {
  export const getToken = async () => {
  try {
    // Retrieve token from SecureStore
    const token = await SecureStore.getItemAsync('token');
    return token;
  } catch (err) {
    console.log('Error retrieving token:', err);
    return null;
  }
}


/* export const stars = [{
  <MaterialIcons 
            name={starRating <= 3 ? "star" : "star-border"}
            size={15}
            style={
              starRating <= 3 ? styles.starSelected : styles.starUnselected
            }
          />
}] */