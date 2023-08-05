import * as SecureStore from 'expo-secure-store';


export const getUserData = async () => {
    try{
      let user = await SecureStore.getItemAsync('user');
      let token = await SecureStore.getItemAsync('token');

      return {user: user, token: token};
    }catch(e){

      return null;
    
    }
};
