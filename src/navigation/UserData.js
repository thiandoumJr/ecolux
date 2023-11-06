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

export const hasExpired = (storedSince, bail) => {
  let now = new Date().getTime();
  storedSince = new Date(storedSince).getTime();
  let diff = now - storedSince;
  let jours = diff/(24*60*60*1000);
  if (jours <= bail){
      return false;
  }else{
      return true;
  }
}



export const resetStorage = async (data) => {
  try{
      await SecureStore.setItemAsync('views', JSON.stringify(data.views));
      await SecureStore.setItemAsync('alerts', JSON.stringify(data.alerts));
      await SecureStore.setItemAsync('storedSince', new Date().toDateString());
      return true;
  }catch(err){
      console.log("Problem ressetting storage");
      return false;
  }
}

export const getAlertedPost = async() => {
  try{
      let storedSince = await SecureStore.getItemAsync('storedSince');
      let alerts = await SecureStore.getItemAsync('alerts');
      return {alerts: JSON.parse(alerts), storedSince: storedSince};
  }catch(e){
      return null;
  }
}


export const checkAlertExistence = (alerts, solutionId) => {
  let found = false;
  for(let i=0; i<alerts.length; i++){
      if (alerts[i] == solutionId){
          found = true;
          break;
      }
  }
  console.log("L'existence de l'alerte sur la solution "+solutionId+ " est:" + found);
  return found;
}


export const checkViewExistence = (views, solutionId) => {
  let found = false;
  for(let i=0; i<views.length; i++){
      if (views[i] == solutionId){
          found = true;
          break;
      }
  }
  console.log("L'existence d'une vue sur la solution "+solutionId+ " est:" + found);
  return found;
}

export const getViewedPost = async() => {
  try{
      let storedSince = await SecureStore.getItemAsync('storedSince');
      let views = await SecureStore.getItemAsync('views');
      return {views: JSON.parse(views), storedSince: storedSince};
  }catch(e){
      return null;
  }
}
