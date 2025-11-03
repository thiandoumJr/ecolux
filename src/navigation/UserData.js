import * as SecureStore from 'expo-secure-store';


export const saveUserData = async (user, token) => {
  try{
      //dissociate user & eleve to avoid risk to reach the max size of a value in secure store(2048M)
      await SecureStore.setItemAsync('eleve_authorizations', JSON.stringify((user && user.eleve && user.eleve.authorizations) || null));
      await SecureStore.setItemAsync('eleve', JSON.stringify({...(user && user.eleve ? 
        {...(user.eleve), authorizations: null} 
        : 
        null
      )}));

      await SecureStore.setItemAsync('professeur_nationalite', JSON.stringify((user && user.professeur && user.professeur.nationalite) || null));
      await SecureStore.setItemAsync('professeur_pays', JSON.stringify((user && user.professeur && user.professeur.pays) || null));
      await SecureStore.setItemAsync('professeur_localite', JSON.stringify((user && user.professeur && user.professeur.localite) || null));
      await SecureStore.setItemAsync('professeur_ecoles_enseignees', JSON.stringify((user && user.professeur && user.professeur.ecoles_enseignees) || null));
      await SecureStore.setItemAsync('professeur_new_ecoles_proposees', JSON.stringify((user && user.professeur && user.professeur.new_ecoles_proposees) || null));
      await SecureStore.setItemAsync('professeur_niveaux_enseignes', JSON.stringify((user && user.professeur && user.professeur.niveaux_enseignes) || null));
      await SecureStore.setItemAsync('professeur_matieres_enseignees', JSON.stringify((user && user.professeur && user.professeur.matieres_enseignees) || null));
      await SecureStore.setItemAsync('professeur_niveaux_enseignes_validated', JSON.stringify((user && user.professeur && user.professeur.niveaux_enseignes_validated) || null));
      await SecureStore.setItemAsync('professeur_matieres_enseignees_validated', JSON.stringify((user && user.professeur && user.professeur.matieres_enseignees_validated) || null));
      await SecureStore.setItemAsync('professeur_references', JSON.stringify((user && user.professeur && user.professeur.references) || null));
      await SecureStore.setItemAsync('professeur_message', JSON.stringify((user && user.professeur && user.professeur.message) || null));
      await SecureStore.setItemAsync('professeur_motif_exclusion', JSON.stringify((user && user.professeur && user.professeur.motif_exclusion) || null));

      await SecureStore.setItemAsync('professeur', JSON.stringify({...(user && user.professeur ? 
        {...(user.professeur), nationalite: null, pays: null, localite: null
          , ecoles_enseignees: null, new_ecoles_proposees: null, niveaux_enseignes: null
          , matieres_enseignees: null, niveaux_enseignes_validated: null, matieres_enseignees_validated: null
          , references: null, message: null, motif_exclusion: null} 
        : 
        null
      )}));

      await SecureStore.setItemAsync('user', JSON.stringify({...user, eleve: null, professeur: null}));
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
      await SecureStore.setItemAsync('eleve_authorizations', JSON.stringify((user && user.eleve && user.eleve.authorizations) || null));
      await SecureStore.setItemAsync('eleve', JSON.stringify({...(user && user.eleve ? 
        {...(user.eleve), authorizations: null} 
        : 
        null
      )}));

      await SecureStore.setItemAsync('professeur_nationalite', JSON.stringify((user && user.professeur && user.professeur.nationalite) || null));
      await SecureStore.setItemAsync('professeur_pays', JSON.stringify((user && user.professeur && user.professeur.pays) || null));
      await SecureStore.setItemAsync('professeur_localite', JSON.stringify((user && user.professeur && user.professeur.localite) || null));
      await SecureStore.setItemAsync('professeur_ecoles_enseignees', JSON.stringify((user && user.professeur && user.professeur.ecoles_enseignees) || null));
      await SecureStore.setItemAsync('professeur_new_ecoles_proposees', JSON.stringify((user && user.professeur && user.professeur.new_ecoles_proposees) || null));
      await SecureStore.setItemAsync('professeur_niveaux_enseignes', JSON.stringify((user && user.professeur && user.professeur.niveaux_enseignes) || null));
      await SecureStore.setItemAsync('professeur_matieres_enseignees', JSON.stringify((user && user.professeur && user.professeur.matieres_enseignees) || null));
      await SecureStore.setItemAsync('professeur_niveaux_enseignes_validated', JSON.stringify((user && user.professeur && user.professeur.niveaux_enseignes_validated) || null));
      await SecureStore.setItemAsync('professeur_matieres_enseignees_validated', JSON.stringify((user && user.professeur && user.professeur.matieres_enseignees_validated) || null));
      await SecureStore.setItemAsync('professeur_references', JSON.stringify((user && user.professeur && user.professeur.references) || null));
      await SecureStore.setItemAsync('professeur_message', JSON.stringify((user && user.professeur && user.professeur.message) || null));
      await SecureStore.setItemAsync('professeur_motif_exclusion', JSON.stringify((user && user.professeur && user.professeur.motif_exclusion) || null));

      await SecureStore.setItemAsync('professeur', JSON.stringify({...(user && user.professeur ? 
        {...(user.professeur), nationalite: null, pays: null, localite: null
          , ecoles_enseignees: null, new_ecoles_proposees: null, niveaux_enseignes: null
          , matieres_enseignees: null, niveaux_enseignes_validated: null, matieres_enseignees_validated: null
          , references: null, message: null, motif_exclusion: null} 
        : 
        null
      )}));

      await SecureStore.setItemAsync('user', JSON.stringify({...user, eleve: null, professeur: null}));

      /*await SecureStore.setItemAsync('eleve', JSON.stringify(user.eleve));
      await SecureStore.setItemAsync('professeur', JSON.stringify(user.professeur));
      await SecureStore.setItemAsync('user', JSON.stringify({...user, eleve: null, professeur: null}));*/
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
    let eleve_authorizations = await SecureStore.getItemAsync('eleve_authorizations'); 
    
    let professeur = await SecureStore.getItemAsync('professeur');
    let professeur_nationalite = await SecureStore.getItemAsync('professeur_nationalite'); 
    let professeur_pays = await SecureStore.getItemAsync('professeur_pays'); 
    let professeur_localite = await SecureStore.getItemAsync('professeur_localite'); 
    let professeur_ecoles_enseignees = await SecureStore.getItemAsync('professeur_ecoles_enseignees'); 
    let professeur_new_ecoles_proposees = await SecureStore.getItemAsync('professeur_new_ecoles_proposees'); 
    let professeur_niveaux_enseignes = await SecureStore.getItemAsync('professeur_niveaux_enseignes'); 
    let professeur_matieres_enseignees = await SecureStore.getItemAsync('professeur_matieres_enseignees'); 
    let professeur_niveaux_enseignes_validated = await SecureStore.getItemAsync('professeur_niveaux_enseignes_validated'); 
    let professeur_matieres_enseignees_validated = await SecureStore.getItemAsync('professeur_matieres_enseignees_validated'); 
    let professeur_references = await SecureStore.getItemAsync('professeur_references'); 
    let professeur_message = await SecureStore.getItemAsync('professeur_message'); 
    let professeur_motif_exclusion = await SecureStore.getItemAsync('professeur_motif_exclusion'); 


 
    user = JSON.parse(user);
    eleve = JSON.parse(eleve);
    eleve_authorizations = JSON.parse(eleve_authorizations); 
    
    professeur = JSON.parse(professeur);
    professeur_nationalite = JSON.parse(professeur_nationalite); 
    professeur_pays = JSON.parse(professeur_pays); 
    professeur_localite = JSON.parse(professeur_localite); 
    professeur_ecoles_enseignees = JSON.parse(professeur_ecoles_enseignees); 
    professeur_new_ecoles_proposees = JSON.parse(professeur_new_ecoles_proposees); 
    professeur_niveaux_enseignes = JSON.parse(professeur_niveaux_enseignes); 
    professeur_matieres_enseignees = JSON.parse(professeur_matieres_enseignees); 
    professeur_niveaux_enseignes_validated = JSON.parse(professeur_niveaux_enseignes_validated); 
    professeur_matieres_enseignees_validated = JSON.parse(professeur_matieres_enseignees_validated); 
    professeur_references = JSON.parse(professeur_references); 
    professeur_message = JSON.parse(professeur_message); 
    professeur_motif_exclusion = JSON.parse(professeur_motif_exclusion); 

    user.eleve = eleve;
    user.eleve.authorizations = eleve_authorizations;

    user.professeur = professeur;
    user.professeur.nationalite = professeur_nationalite; 
    user.professeur.pays = professeur_pays;
    user.professeur.localite = professeur_localite; 
    user.professeur.ecoles_enseignees = professeur_ecoles_enseignees; 
    user.professeur.new_ecoles_proposees = professeur_new_ecoles_proposees; 
    user.professeur.niveaux_enseignes = professeur_niveaux_enseignes; 
    user.professeur.matieres_enseignees = professeur_matieres_enseignees; 
    user.professeur.niveaux_enseignes_validated = professeur_niveaux_enseignes_validated; 
    user.professeur.matieres_enseignees_validated = professeur_matieres_enseignees_validated; 
    user.professeur.references = professeur_references; 
    user.professeur.message = professeur_message; 
    user.professeur.motif_exclusion = professeur_motif_exclusion;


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
    //Reassociate challenges attributes to form a single object 
    let challenges = await SecureStore.getItemAsync('challenges');

    let challenges_onGoing_proposition_origine = await SecureStore.getItemAsync('challenges_onGoing_proposition_origine');
    let challenges_onGoing_matieres = await SecureStore.getItemAsync('challenges_onGoing_matieres');
    let challenges_onGoing_niveaux = await SecureStore.getItemAsync('challenges_onGoing_niveaux'); 
    let challenges_onGoing_pays = await SecureStore.getItemAsync('challenges_onGoing_pays'); 
    let challenges_onGoing_ecole = await SecureStore.getItemAsync('challenges_onGoing_ecole'); 
    let challenges_onGoing_type_epreuve = await SecureStore.getItemAsync('challenges_onGoing_type_epreuve'); 
    let challenges_onGoing_composition = await SecureStore.getItemAsync('challenges_onGoing_composition'); 
    
    //console.log('a');
    challenges = JSON.parse(challenges);
    challenges_onGoing_proposition_origine = JSON.parse(challenges_onGoing_proposition_origine);
    challenges_onGoing_matieres = JSON.parse(challenges_onGoing_matieres); 
    challenges_onGoing_niveaux = JSON.parse(challenges_onGoing_niveaux); 
    challenges_onGoing_pays = JSON.parse(challenges_onGoing_pays); 
    challenges_onGoing_ecole = JSON.parse(challenges_onGoing_ecole); 
    challenges_onGoing_type_epreuve = JSON.parse(challenges_onGoing_type_epreuve); 
    challenges_onGoing_composition = JSON.parse(challenges_onGoing_composition); 


    if (!challenges.onGoing) {
      challenges.onGoing = {};
    }

    //console.log('b');
    challenges.onGoing.proposition_origine = challenges_onGoing_proposition_origine;
    challenges.onGoing.matieres = challenges_onGoing_matieres;
    challenges.onGoing.niveaux = challenges_onGoing_niveaux;
    challenges.onGoing.pays = challenges_onGoing_pays;
    challenges.onGoing.ecole = challenges_onGoing_ecole;
    challenges.onGoing.type_epreuve = challenges_onGoing_type_epreuve;
    challenges.onGoing.composition = challenges_onGoing_composition;

    //console.log('c');
    console.log(challenges);

    return {challenges: challenges};
  }catch(e){

    console.log(e);
    return null;
  
  }
};


export const saveChallenges = async (challenges) => {
  try{
      if(challenges && challenges.onGoing) {
        await SecureStore.setItemAsync('challenges_onGoing_proposition_origine', JSON.stringify((challenges && challenges.onGoing && challenges.onGoing.proposition_origine) || null));
        await SecureStore.setItemAsync('challenges_onGoing_matieres', JSON.stringify((challenges && challenges.onGoing && challenges.onGoing.matieres) || null));
        await SecureStore.setItemAsync('challenges_onGoing_niveaux', JSON.stringify((challenges && challenges.onGoing && challenges.onGoing.niveaux) || null));
        await SecureStore.setItemAsync('challenges_onGoing_pays', JSON.stringify((challenges && challenges.onGoing && challenges.onGoing.pays) || null));
        await SecureStore.setItemAsync('challenges_onGoing_ecole', JSON.stringify((challenges && challenges.onGoing && challenges.onGoing.ecole) || null));
        await SecureStore.setItemAsync('challenges_onGoing_type_epreuve', JSON.stringify((challenges && challenges.onGoing && challenges.onGoing.type_epreuve) || null));
        await SecureStore.setItemAsync('challenges_onGoing_composition', JSON.stringify((challenges && challenges.onGoing && challenges.onGoing.composition) || null));
      }
      
      await SecureStore.setItemAsync('challenges', JSON.stringify({...(challenges && challenges.onGoing ? 
        {onGoing: {...(challenges.onGoing), proposition_origine: null, matieres: null, niveaux: null
          , pays: null, ecole: null, type_epreuve: null, composition: null}} 
        : 
        null
      )}));

    return true;
  }catch(err){
      console.log("Problem resetting challenges!");
      return false;
  }
}


export const getIdChallenge = async() => {
  try{
      let challenges_onGoing_id = await SecureStore.getItemAsync('challenges_onGoing_id');
      
      return {challenges_onGoing_id: Number(challenges_onGoing_id)};
  }catch(e){
      return null;
  }
}


export const saveIdChallenge = async (id) => {
  try{
      await SecureStore.setItemAsync('challenges_onGoing_id', JSON.stringify(id || 0));
      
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
