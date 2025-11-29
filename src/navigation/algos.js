
export const passValid = (date) => {
    if(!date){
        return false;
    }

    let today = new Date().getTime();
    date = new Date(date).getTime();

    if(today > date) {
        return false;
    }else{
        return true;
    }
}

export const diffMoisFromNow = (date)  => {
    let now = new Date().getTime();
    date = new Date(date).getTime();
    let diff = now - date;
    return diff / (30*24*60*60*1000);
}


export const diffSemainesFromNow = (date)  => {
    let now = new Date().getTime();
    date = new Date(date).getTime();
    let diff = now - date;
    return diff / (1000*60*60*24*7);
}


export const diffDaysFromNow = (date)  => {
    let now = new Date().getTime();
    date = new Date(date).getTime();
    let diff = now - date;
    return diff / (1000*60*60*24);
}


export const diffHoursFromNow = (date)  => {
    let now = new Date().getTime();
    date = new Date(date).getTime();
    let diff = now - date;
    return diff / (1000*60*60);
}

const checkPaysUserInPaysPayAndPass = (pays, indicatif)  => {
    for (let i=0; i<pays.length; i++){
        if(pays[i].indicatif.trim() == indicatif.trim()){
            return true;
        }
    }
    return false;
}

export const eligibleToPayAndPass = (user, passInfo, stats) => {
    //console.log("check eligibility");
    let subscriptionDate = user.created_at;
    let delay = passInfo.pay_and_pass_delay;
    let reputation = user.eleve.reputation;
    let minReputationParMoisPassReference = passInfo.reputation_par_mois_pass;
    let minVotesParSemainePassReference = passInfo.min_vote_par_semaine_pass;
    let minPostsParSemainePassReference = passInfo.min_post_par_semaine_pass;
    let maxVuesParSemainePassReference = passInfo.max_vue_par_semaine_pass;

    let jours = diffDaysFromNow(subscriptionDate);
    if (jours > delay){
        //console.log("delay eligible");
        //Now check if ratio points est bon: Si oui escape to PayAndPass (minimum 100 pts pour 1 mois)
        let ratioScoreParMois = reputation/diffMoisFromNow(subscriptionDate);
        //console.log(ratioScoreParMois);
        if (ratioScoreParMois < minReputationParMoisPassReference) {
            //console.log("ratio eligible");
            if (passInfo.pays_pay_and_pass && Array.isArray(passInfo.pays_pay_and_pass) && checkPaysUserInPaysPayAndPass(passInfo.pays_pay_and_pass, user.indicatif)){
                //console.log('pays eligible');    
                //console.log(user.eleve.niveau);
                if (passInfo.niveau_pay_and_pass && Array.isArray(passInfo.niveau_pay_and_pass) && passInfo.niveau_pay_and_pass.includes(user.eleve.niveau.id)){
                    //console.log('niveau eligible');
                    //Porte echappatoire des juges (ceux qui votent au moins 2 fois par semaine)
                    let ratioVotesParSemaine = (stats.nbVotes*1)/diffSemainesFromNow(stats.startingVoteDate);
                    if (ratioVotesParSemaine < minVotesParSemainePassReference) {
                        //console.log("pas d'échappatoire par la porte des juges");
                        //Porte echappatoire des secoureurs (ceux qui postent au moins 1 solution par semaine)
                        let ratioPostsParSemaine = (stats.nbPosts*1)/diffSemainesFromNow(stats.startingPostDate);
                        if (ratioPostsParSemaine < minPostsParSemainePassReference) {
                            //console.log("pas d'échappatoire par la porte des secoureurs");
                            //Porte echappatoire des fantômes (ceux qui n'utilisent pas l'app afin de leur donner la possibilité de l'utiliser)
                            //Ce sont ceux qui consultes des solutions d'exo au plus 7 fois par semaine
                            let ratioVuesParSemaine = (stats.nbVues*1)/diffSemainesFromNow(stats.startingVueDate);
                            //console.log(stats);
                            //console.log(ratioVuesParSemaine);
                            if (ratioVuesParSemaine > maxVuesParSemainePassReference){
                                //console.log("pas d'échappatoire par la porte des fantômes");
                                //console.log("eligible");
                                return true;

                            }else{
                                return false;
                            }
                        }else{
                            return false;
                        }
                    }else{
                        return false;
                    }
                }else{
                    return false;
                }
            }else{
                return false;
            }
        }else{
            return false;
        }
    }else{
        return false;
    }
}



export const eligibleToPassProf = (user, amortissement) => {
    console.log(user.professeur.nbre_potentiels_clients_since_pass_paid);
    console.log(amortissement);
    if (user && user.professeur && user.professeur.nbre_potentiels_clients_since_pass_paid && amortissement
        && (user.professeur.nbre_potentiels_clients_since_pass_paid >= amortissement)
    ) {
        console.log("Yesssssssssssssss");
        return true;
    } else {
        console.log("Nooooooooooooooo");
        return false;
    }
};


export const getStringMonth = (numero)  => {
    if(numero == 0){
        return "janvier";
    }

    if(numero == 1){
        return "février";
    }

    if(numero == 2){
        return "mars";
    }

    if(numero == 3){
        return "avril";
    }

    if(numero == 4){
        return "mai";
    }

    if(numero == 5){
        return "juin";
    }

    if(numero == 6){
        return "juillet";
    }

    if(numero == 7){
        return "août";
    }

    if(numero == 8){
        return "septembre";
    }

    if(numero == 9){
        return "octobre";
    }

    if(numero == 10){
        return "novembre";
    }

    if(numero == 11){
        return "décembre";
    }

    return "";

}


export const getSupportSince = (date)  => {
    let since = new Date(date);

    return since.getDate() + " " + getStringMonth(since.getMonth()) + " " + since.getFullYear(); 
}

export const getCustomJMYDateFormat = (date)  => {
    date = new Date(date);

    return date.getDate() + " " + getStringMonth(date.getMonth()) + " " + date.getFullYear(); 
}

export const printFullSelectedNiveaux = (selectedNiveaux) => {
    let val = "";
    
    if (selectedNiveaux && selectedNiveaux.length > 0) {
      for (let i = 0; i < selectedNiveaux.length - 1; i++) {
        val = val + selectedNiveaux[i].nom + ", ";
      }
  
      val = val + selectedNiveaux[selectedNiveaux.length - 1].nom;
    }
  
    return val;
};

export const selectTrailingNiveauxObjs = (niveaux) => {
    let selected = [];

    if (niveaux && niveaux.length > 0) {
        for (let i = 0; i < niveaux.length; i++) {
            if (!(niveaux[i].sous_niveaux && niveaux[i].sous_niveaux.length > 0)) {
                selected.push(niveaux[i]);
            }
        }
    }

    return selected;
};


export const printMatieresSelected = (selectedMatieres) => {
    let val = "";
    
    if (selectedMatieres && selectedMatieres.length > 0) {
      for (let i = 0; i < selectedMatieres.length - 1; i++) {
        val = val + selectedMatieres[i].nom + ", ";
      }
  
      val = val + selectedMatieres[selectedMatieres.length - 1].nom;
    }
  
    return val;
};


export const getIdsFromObjs = (objs) => {
    return objs.map(o => o.id);
}
  


export const printClasse = (user) => {
    let val = "";
    let niveau = null;
  
    if (user && user.eleve && user.eleve.niveau) {
      niveau = user.eleve.niveau;
    }
  
    if (niveau && niveau.niveau_parent && niveau.niveau_parent.nom) {
      val = val + niveau.niveau_parent.nom + " " + niveau.nom;
    } else if (niveau) {
      val = val + niveau.nom;
    }
  
    return val;
  };


export const printNiveau = (niveau) => { 
    //console.log(niveau);
    let val = "";
    let flatTreeUpDown = []; 
    let i = 0; 
    while (niveau && niveau.nom) { 
        flatTreeUpDown.push(niveau); 
        niveau = niveau.niveau_parent;
    } 
    flatTreeUpDown = flatTreeUpDown.reverse(); 
    if (flatTreeUpDown.length > 0) { 
        for (i = 0; i < flatTreeUpDown.length - 1; i++) {
            val = val + flatTreeUpDown[i].nom + ", "; 
        }
        val = val + flatTreeUpDown[i].nom;
    }
     
    return val; 
};


export const printNiveaux = (niveaux) => {
    let val = "";
    let i = 0;
    if (niveaux && niveaux.length > 0) {
        for (i = 0; i < niveaux.length - 1; i++) {
            val = val + niveaux[i].nom + ", ";
        }
    }

    val = val + niveaux[i].nom;
    return val;
};
    
    
export const isTab1IncludedInTab2 = (tab1, tab2) => { 
    if (tab1 && tab1.length > 0 && tab2 && tab2.length > 0) {
        for (let i = 0; i < tab1.length; i++) { 
            let found = false;
            if (tab1[i] && tab1[i].id)  {
                for (let j = 0; j < tab2.length; j++) { 
                    if (tab2[j] && (tab2[j].id == tab1[i].id)) { 
                        found = true;
                        break;
                    } 
                } 
                if (!found) {
                    return false; 
                } 
            } 
            else if (tab1[i]) {
                for (let j = 0; j < tab2.length; j++) { 
                    if (tab2[j] && (tab2[j] == tab1[i])) { 
                        found = true;
                        break;
                    } 
                } 
                if (!found) {
                    return false; 
                } 
            }
        }
        return true;
    } 
    return false;
}    

  
export const isHisClassDocumentation = (documentation, user) => {
    if(documentation && documentation.niveaux && (documentation.niveaux.length > 0) && user && user.eleve && user.eleve.niveau && user.eleve.niveau.id){
        if(documentation.niveaux.find((niveau) => niveau.id == user.eleve.niveau.id)){
            return true;
        }
    }
    return false;
};


export const printSearchPath = (searchPath) => {
    let val = "";
    if (searchPath) {
        for (let i = 0; i < searchPath.length - 1; i++) {
        val = val + searchPath[i] + " >> ";
        }
        val = val + searchPath[searchPath.length - 1];
    }
    return val;
  };

export  const printNomTypeEpreuve = (typeEpreuve) => {
    let val = "";
    if(typeEpreuve.nom) {
        val = val + typeEpreuve.nom;
    }
    /*if(typeEpreuve.aliases) {
        val = val + " (" + typeEpreuve.aliases + ")";
    }*/
    return val;
}
                                  
export const printLocaliteEcole = (ecole) => {
    let val = ""; 
    if(ecole && ecole.localite) {
        let localite = ecole.localite;
        let items = [];
        while(localite && localite.nom) {
            items.push(localite.nom);
            localite = localite.localite_parente;
        }
                                          
        if(items.length == 1) {
            val = val + items[0];
        } else if(items.length == 2) {
            val = items[1] + "," + items[0];
        } else if(items.length > 2) {
            for(let i = items.length - 3; i < items.length - 1; i++) {
                val = val + items[i] + ",";
            }
            val = val + items[items.length - 1];
        }
    }
                                  
    return val;
}

export const getPhotos = (documents) => {
    let ph = [];
    if (documents && documents.length > 0) {
      for (let i = 0; i < documents.length; i++) {
        if (documents[i] && documents[i].image) {
          ph.push({...documents[i], url: documents[i].image});
        }
      }
    }
    console.log("(((((((((((((((((((((àààààààààààààààààààààà");
    console.log(ph);
    return ph;
};
  


export const fullNameUser = (user) => {
    let fullName = "";
    if(user && user.first_name) {
        fullName = fullName + user.first_name;
    }
    if(user && user.last_name) {
        fullName = fullName + (fullName? " " : "") + user.last_name;
    }
    return fullName;
}

export const estimatedDuration = (date) => {
    date = new Date(date);
    date = date.getTime();
    let now = new Date().getTime();
    let diff = now - date;

    //evaluation en nombre de jours
    let jours = diff/(24*60*60*1000);
    if(jours<1) {
      let heures = diff / (60*60*1000);
      if(heures < 1) {
        let minutes = diff / (60*1000);
        return "Il y a " + minutes.toFixed() + " minutes";
      }else if(heures < 1.5){
        return "Il y a " + heures.toFixed() + " heure";
      }else {
        return "Il y a " + heures.toFixed() + " heures";
      }
    }else if (jours < 1.5) {
      return "Il y a " + jours.toFixed() + " jour";
    }else if ((jours >= 1.5) && (jours < 30)) {
      return "Il y a " + jours.toFixed() + " jours";
    }else if (jours < 365) {
      return "Il y a " + ((jours*12)/365).toFixed() + " mois";
    }else if (jours < 548)  /* 1an et demi */{
      return "Il y a " + (jours/365).toFixed() + " an";
    }else   /* 1an et demi */{
      return "Il y a " + (jours/365).toFixed() + " ans";
    }
}


export const randomIntFromInterval = (min, max) => { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min);
}

export const dictionnaire = [];
dictionnaire[0] = 'A';
dictionnaire[1] = 'B';
dictionnaire[2] = 'C';
dictionnaire[3] = 'D';
dictionnaire[4] = 'E';
dictionnaire[5] = 'F';
dictionnaire[6] = 'G';
dictionnaire[7] = 'H';
dictionnaire[8] = 'J';
dictionnaire[9] = 'K';
dictionnaire[10] = 'L';
dictionnaire[11] = 'M';
dictionnaire[12] = 'N';
dictionnaire[13] = 'P';
dictionnaire[14] = 'Q';
dictionnaire[15] = 'R';
dictionnaire[16] = 'S';
dictionnaire[17] = 'T';
dictionnaire[18] = 'U';
dictionnaire[19] = 'V';
dictionnaire[20] = 'W';
dictionnaire[21] = 'X';
dictionnaire[22] = 'Y';
dictionnaire[23] = 'Z';

export const generateCode = (nombreDeCaracteres) => {
    let lettre, chiffre, code = '', lettreOuChiffre;
    for(let i=1; i<=nombreDeCaracteres; i++){
        lettreOuChiffre = randomIntFromInterval(1,2);
        if(lettreOuChiffre == 1) {
            lettre = randomIntFromInterval(0, 23);
            code = code + dictionnaire[lettre];
        }else{
            chiffre = randomIntFromInterval(1, 9);
            code = code + chiffre;
        }
    }
    return code;
}


export const getUserPays = (pays, indicatif) => {
    let userPays = null;
    for (let i=0; i<pays.length; i++){
      if(pays[i].indicatif == indicatif){
        userPays = pays[i];
      }
    }
     
    return userPays;
}


export const phoneNumberAvailable = (data, indicatif) => {
    if (data && (data.length > 0) && indicatif && indicatif.trim() && (indicatif.trim()[0] == "+".trim())) {
        let obj = data.find((d) => d && d.indicatif && d.indicatif.trim() && (d.indicatif.trim()[0] == "+".trim()));

        if (obj && obj.tels && (obj.tels.length > 0)) {
            return obj.tels[randomIntFromInterval(0, obj.tels.length - 1)];
        }
    }
    return null;
}

export const evaluatePage = ({count = 0, searchPosition = 1, pageSize = 0}) => {
      if ((pageSize > 0) && (count > 0) && (searchPosition > 1)) {
        if (searchPosition > count) {
          if ((count % pageSize) == 0) {
            return parseInt(count / pageSize);
          } else {
            return parseInt(count / pageSize) + 1;
          }
        } else {
          if ((searchPosition % pageSize) == 0) {
            return parseInt(searchPosition / pageSize);
          } else {
            return parseInt(searchPosition / pageSize) + 1;
          }
        }
      }
      return 1;
}


export const getLocalTendances = (data, indicatif) => {
    if (data && data.tendances && (data.tendances.length > 0) && indicatif) {
        tendancesPays = data.tendances.find((t) => t.pays && t.pays.indicatif && (t.pays.indicatif.trim() == indicatif.trim()));
        if (tendancesPays) {
            return tendancesPays.pays;
        }
    }
    return null;
}



export const getLabelName = (labels, key) => {
    for (let cle in labels) {
        //console.log(labels[cle]);
      if(labels[cle].key == key){
        return labels[cle].name;
      }
    }

    return "";
};
  


export const deleteAttributeDeeplyFromObject = (obj, attributeToDelete, attributeRecursive) => {
    if (obj.hasOwnProperty(attributeToDelete)) {
      delete obj[attributeToDelete];
    }
  
    if (obj.hasOwnProperty(attributeRecursive)) {
      if (Array.isArray(obj[attributeRecursive])) {
        for (const child of obj[attributeRecursive]) {
            deleteAttributeDeeplyFromObject(child, attributeToDelete, attributeRecursive);
        }
      }else if(obj[attributeRecursive]){
        deleteAttributeDeeplyFromObject(obj[attributeRecursive], attributeToDelete, attributeRecursive);
      }
    }

    return obj;
  };


  export const deleteListOfAttributeDeeplyFromObject = (obj, listOfAttributeToDelete, attributeRecursive) => {
    if (listOfAttributeToDelete && listOfAttributeToDelete.length > 0) {
      for (const attributeToDelete of listOfAttributeToDelete) {
        if (obj.hasOwnProperty(attributeToDelete)) {
            delete obj[attributeToDelete];
        }
      }

      if (obj.hasOwnProperty(attributeRecursive)) {
        if (Array.isArray(obj[attributeRecursive])) {
          for (const child of obj[attributeRecursive]) {
              deleteListOfAttributeDeeplyFromObject(child, listOfAttributeToDelete, attributeRecursive);
          }
        }else if(obj[attributeRecursive]){
          deleteListOfAttributeDeeplyFromObject(obj[attributeRecursive], listOfAttributeToDelete, attributeRecursive);
        }
      }

    }

    return obj;
  };


  export const printHistory = (partie, chemin) => {
    let active = partie, val = "", error = false;
    if(chemin) {
        for (let i = 0; i < chemin.length; i++) {
            if (active && active.sousParties && (chemin[i] != undefined) && (active.sousParties.length > chemin[i])){
                active = active.sousParties[chemin[i]];
                val = val + (active && ((active.titre && active.titre.trim()) || (active.nom && active.nom.trim()))) + " >> ";
            }
            else{
                error = true;
                break;
            }
        }

        if(!error){
            return val;
        }else{
            return "";
        }
    }
    return "";
}



export const getSteps = (partie, chemin) => {
    let steps = [];
    let active = partie, error = false;
    if(chemin) {
        for (let i = 0; i < chemin.length; i++) {
            if (active && active.sousParties && (chemin[i] != undefined) && (active.sousParties.length > chemin[i])){
                active = active.sousParties[chemin[i]];
                steps.push(active && ((active.titre && active.titre.trim()) || (active.nom && active.nom.trim())));
            }
            else{
                error = true;
                break;
            }
        }

        if(!error){
            return steps;
        }
    }

    return null;
  };

  
export const renderHeaderExo = (partie, chemin) => {
    let steps = getSteps(partie, chemin);
    if(steps){
        if (steps.length > 3) {
            return steps[0] + ' >> ... >> ' + steps[steps.length - 2] + ' >> ' + steps[steps.length - 1];
        } else if(steps.length > 0) {

            let val = steps[0];
            for(let i=1; i < steps.length; i++){
                val = val + " >> " + steps[i];
            }

            return val;
        }

    }else{
        return "";
    }
    
  };
  
  

  
export const renderMiniHeaderExo = (partie, chemin) => {
    let steps = getSteps(partie, chemin);
    if(steps){
        if (steps.length > 1) {
            return steps[steps.length - 2] + ' - ' + steps[steps.length - 1];
        } else if (steps.length == 1) {
            return steps[0];
        } else {
            return "";
        }
    }else{
        return "";
    }
  };
  
  

export const renderCheminPartie = (partie) => {
    let steps = [];
    
    if (partie) {
        if (partie.titre || partie.nom) {
            steps.push((partie.titre && partie.titre.trim()) || (partie.nom && partie.nom.trim()));
        }
        partie = partie.partie_parente;
    }
    
    while (partie) {
        if (partie.titre || partie.nom) {
            steps.push((partie.titre && partie.titre.trim()) || (partie.nom && partie.nom.trim()));
        }
        partie = partie.partie_parente;
    }
    
    steps = steps.reverse();
    return steps.join(" » ");
}


export const chooseRandomlyFromTextList = (list) => {
    if (list && list.length > 0) {
      return list[randomIntFromInterval(0, list.length -1)];
    } else {
      return "";
    }
}