import * as SecureStore from 'expo-secure-store';


export const saveUserData = async (user, token) => {
  try{
      //dissociate user & eleve to avoid risk to reach the max size of a value in secure store(2048M)
      await SecureStore.setItemAsync('eleve', JSON.stringify(user.eleve));
      await SecureStore.setItemAsync('professeur', JSON.stringify(user.professeur));
      await SecureStore.setItemAsync('user', JSON.stringify({...user, eleve: null}));
      await SecureStore.setItemAsync('token', token);
      return true;
  }catch(err){
      console.log("Problem updating userData!");
      return false;
  }
}

export const saveUser = async (user) => {
  try{
      //dissociate user & eleve to avoid risk to reach the max size of a value in secure store(2048M)
      await SecureStore.setItemAsync('eleve', JSON.stringify(user.eleve));
      await SecureStore.setItemAsync('professeur', JSON.stringify(user.professeur));
      await SecureStore.setItemAsync('user', JSON.stringify({...user, eleve: null, professeur: null}));
      return true;
  }catch (err){
      console.log('Problem updating user!');
      return false;
  }
};


export const getUserData = async () => {
  try{
    //Reassociate user & eleve & professeur to form a single object   
    let user = await SecureStore.getItemAsync('user');
    let eleve = await SecureStore.getItemAsync('eleve');
    let professeur = await SecureStore.getItemAsync('professeur'); 
    user = JSON.parse(user);
    eleve = JSON.parse(eleve);
    professeur = JSON.parse(professeur);
    user.eleve = eleve;
    user.professeur = professeur;

    let token = await SecureStore.getItemAsync('token');

    return {user: user, token: token};
  }catch(e){

    return null;
  
  }
};


export const hasExpired = (storedSince, bail) => {
  let now = new Date().getTime();
  storedSince = new Date(storedSince).getTime();
  let diff = Math.abs(now - storedSince);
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


export const resetVisitedExos = async (data) => {
  try{
      await SecureStore.setItemAsync('visitedExos', JSON.stringify(data.visitedExos));
      await SecureStore.setItemAsync('visitedExosStoredSince', new Date().toDateString());
      return true;
  }catch(err){
      console.log("Problem ressetting storage");
      return false;
  }
}

export const getVisitedExos = async() => {
  try{
      let visitedExosStoredSince = await SecureStore.getItemAsync('visitedExosStoredSince');
      let visitedExos = await SecureStore.getItemAsync('visitedExos');
      return {visitedExos: JSON.parse(visitedExos), visitedExosStoredSince: visitedExosStoredSince};
  }catch(e){
      return null;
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
  //console.log("L'existence de l'alerte sur la solution "+solutionId+ " est:" + found);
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
  //console.log("L'existence d'une vue sur la solution "+solutionId+ " est:" + found);
  return found;
}

export const checkExistence = (tab, id) => {
  let found = false;
  for(let i=0; i<tab.length; i++){
      if (tab[i] == id){
          found = true;
          break;
      }
  }
  //console.log("L'existence d'une vue sur la solution "+solutionId+ " est:" + found);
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


export const savePaydunyaToken = async (token) => {
  try{
      await SecureStore.setItemAsync('paydunyaToken', token);
      return true;
  }catch(err){
      console.log("Problem setting token");
      return false;
  }
}


export const getPaydunyaToken = async () => {
  try{
    let token = await SecureStore.getItemAsync('paydunyaToken');

    return token;
  }catch(e){

    return null;
  
  }
};



export const savePaydunyaToken2 = async (token) => {
  try{
      await SecureStore.setItemAsync('paydunyaToken2', token);
      return true;
  }catch(err){
      console.log("Problem setting token");
      return false;
  }
}


export const getPaydunyaToken2 = async () => {
  try{
    let token = await SecureStore.getItemAsync('paydunyaToken2');

    return token;
  }catch(e){

    return null;
  
  }
};


export const getPreferredBooks = async () => {
  try{
    let books = await SecureStore.getItemAsync('books');

    return {books: JSON.parse(books)};
  }catch(e){

    return null;
  
  }
};



export const savePreferredBooks = async (books) => {
  try{
    await SecureStore.setItemAsync('books', JSON.stringify(books));
    return true;
  }catch(err){
      console.log("Problem resetting books!");
      return false;
  }
}


export const getChallenges = async () => {
  try{
    let challenges = await SecureStore.getItemAsync('challenges');

    return {challenges: JSON.parse(challenges)};
  }catch(e){

    return null;
  
  }
};


export const saveChallenges = async (challenges) => {
  try{
    await SecureStore.setItemAsync('challenges', JSON.stringify(challenges));
    return true;
  }catch(err){
      console.log("Problem resetting challenges!");
      return false;
  }
}


export const resetPropositionRate = async (count) => {
  try{
      await SecureStore.setItemAsync('propositionCount', count.toString());
      await SecureStore.setItemAsync('propositionSince', new Date().toDateString());
      return true;
  }catch(err){
      console.log("Problem ressetting storage");
      return false;
  }
}

export const getPropositionRate = async() => {
  try{
      let propositionSince = await SecureStore.getItemAsync('propositionSince');
      let propositionCount = await SecureStore.getItemAsync('propositionCount');
      return {propositionCount: Number(propositionCount), propositionSince: propositionSince};
  }catch(e){
      return null;
  }
}


export const savePropositionRate = async (count) => {
  try{
    await SecureStore.setItemAsync('propositionCount', count.toString());
    return true;
  }catch(err){
      console.log("Problem setting proposition rate!");
      return false;
  }
}


export const getVoteStats = async() => {
  try{
      let nbVotes = await SecureStore.getItemAsync('nbVotes');
      let startingVoteDate = await SecureStore.getItemAsync('startingVoteDate');
      return {nbVotes: Number(nbVotes), startingVoteDate: startingVoteDate};
  }catch(e){
      return null;
  }
}


export const getPostStats = async() => {
  try{
      let nbPosts = await SecureStore.getItemAsync('nbPosts');
      let startingPostDate = await SecureStore.getItemAsync('startingPostDate');
      return {nbPosts: Number(nbPosts), startingPostDate: startingPostDate};
  }catch(e){
      return null;
  }
}


export const getVueStats = async() => {
  try{
      let nbVues = await SecureStore.getItemAsync('nbVues');
      let startingVueDate = await SecureStore.getItemAsync('startingVueDate');
      return {nbVues: Number(nbVues), startingVueDate: startingVueDate};
  }catch(e){
      return null;
  }
}


export const saveStats = async (stats) => {
  try{
    await SecureStore.setItemAsync('nbVotes', stats.nbVotes.toString());
    await SecureStore.setItemAsync('startingVoteDate', stats.startingVoteDate);
    await SecureStore.setItemAsync('nbPosts', stats.nbPosts.toString());
    await SecureStore.setItemAsync('startingPostDate', stats.startingPostDate);
    await SecureStore.setItemAsync('nbVues', stats.nbVues.toString());
    await SecureStore.setItemAsync('startingVueDate', stats.startingVueDate);
    return true;
  }catch(err){
      console.log("Problem setting stats!");
      return false;
  }
}


export const getExpoNotificationToken = async() => {
  try{
      let expoNotifToken = await SecureStore.getItemAsync('expoNotifToken');
      let token = await SecureStore.getItemAsync('token');
      return {expoNotifToken: expoNotifToken, userToken: token};
  }catch(e){
      return null;
  }
}


export const saveExpoNotificationToken = async (token) => {
  try{
    await SecureStore.setItemAsync('expoNotifToken', token);
  }catch(err){
      console.log("Problem setting expo notif token!");
      return false;
  }
}


export const getLRUpdateVersion = async() => {
  try{
      let version = await SecureStore.getItemAsync('LAST_READ_UPDATE_VERSION_NEWS');
      return version;
  }catch(e){
      return null;
  }
}


export const saveLRUpdateVersion = async (version) => {
  try{
    await SecureStore.setItemAsync('LAST_READ_UPDATE_VERSION_NEWS', version);
  }catch(err){
      console.log("Problem setting last update version!");
      return false;
  }
}
