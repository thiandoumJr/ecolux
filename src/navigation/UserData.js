import * as SecureStore from 'expo-secure-store';
import * as SQLite from 'expo-sqlite';


// Initialize database
const db = SQLite.openDatabaseSync('app_storage.db');

// Initialize tables
export const initDatabase = async () => {
  try {
    db.withTransactionSync(() => {
            db.execSync(`
              CREATE TABLE IF NOT EXISTS user_data (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                user TEXT,
                eleve TEXT,
                professeur TEXT
              );

              CREATE TABLE IF NOT EXISTS app_state (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                views TEXT,
                alerts TEXT,
                storedSince TEXT,
                visitedExos TEXT,
                visitedExosStoredSince TEXT
              );

              CREATE TABLE IF NOT EXISTS payment_tokens (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                paydunyaToken TEXT,
                paydunyaToken2 TEXT
              );

              CREATE TABLE IF NOT EXISTS preferences (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                books TEXT
              );

              CREATE TABLE IF NOT EXISTS challenges (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                challenges TEXT,
                challenges_onGoing_id INTEGER
              );

              CREATE TABLE IF NOT EXISTS stats (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                nbVotes INTEGER,
                startingVoteDate TEXT,
                nbPosts INTEGER,
                startingPostDate TEXT,
                nbVues INTEGER,
                startingVueDate TEXT,
                propositionCount INTEGER,
                propositionSince TEXT
              );

              CREATE TABLE IF NOT EXISTS notifications (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                expoNotifToken TEXT,
                lastReadUpdateVersion TEXT
              );

              -- Insert default records if they don't exist
              INSERT OR IGNORE INTO user_data (id) VALUES (1);
              INSERT OR IGNORE INTO app_state (id) VALUES (1);
              INSERT OR IGNORE INTO payment_tokens (id) VALUES (1);
              INSERT OR IGNORE INTO preferences (id) VALUES (1);
              INSERT OR IGNORE INTO challenges (id, challenges_onGoing_id) VALUES (1, 0);
              INSERT OR IGNORE INTO stats (id, nbVotes, nbPosts, nbVues, propositionCount) VALUES (1, 0, 0, 0, 0);
              INSERT OR IGNORE INTO notifications (id) VALUES (1);
            `, 
            []
          );
    });
    console.log('All tables created successfully or already exists.');
    return true;
  } catch (err) {
    console.log("Problem initializing database:", err);
    return false;
  }
};

// User Data Functions
export const saveUserData = async (user, token) => {
  try {
    // Prepare eleve data with authorizations
    const eleveData = user?.eleve ? {
      ...user.eleve,
      authorizations: user.eleve.authorizations || null
    } : null;

    // Prepare professeur data with all fields
    const professeurData = user?.professeur ? {
      ...user.professeur,
      nationalite: user.professeur.nationalite || null,
      pays: user.professeur.pays || null,
      localite: user.professeur.localite || null,
      ecoles_enseignees: user.professeur.ecoles_enseignees || null,
      new_ecoles_proposees: user.professeur.new_ecoles_proposees || null,
      niveaux_enseignes: user.professeur.niveaux_enseignes || null,
      matieres_enseignees: user.professeur.matieres_enseignees || null,
      niveaux_enseignes_validated: user.professeur.niveaux_enseignes_validated || null,
      matieres_enseignees_validated: user.professeur.matieres_enseignees_validated || null,
      references: user.professeur.references || null,
      message: user.professeur.message || null,
      motif_exclusion: user.professeur.motif_exclusion || null
    } : null;

    // Prepare user data without nested objects
    const userData = user ? {
      ...user,
      eleve: null,
      professeur: null
    } : null;

    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE user_data SET user = ?, eleve = ?, professeur = ? WHERE id = 1',
          [JSON.stringify(userData), JSON.stringify(eleveData), JSON.stringify(professeurData)],
        );
      }
    );

    await SecureStore.setItemAsync('token', token);
    return true;
  } catch (err) {
    console.log("Problem updating userData!", err);
    return false;
  }
};

export const saveUser = async (user) => {
  try {
    // Prepare eleve data with authorizations
    const eleveData = user?.eleve ? {
      ...user.eleve,
      authorizations: user.eleve.authorizations || null
    } : null;

    // Prepare professeur data with all fields
    const professeurData = user?.professeur ? {
      ...user.professeur,
      nationalite: user.professeur.nationalite || null,
      pays: user.professeur.pays || null,
      localite: user.professeur.localite || null,
      ecoles_enseignees: user.professeur.ecoles_enseignees || null,
      new_ecoles_proposees: user.professeur.new_ecoles_proposees || null,
      niveaux_enseignes: user.professeur.niveaux_enseignes || null,
      matieres_enseignees: user.professeur.matieres_enseignees || null,
      niveaux_enseignes_validated: user.professeur.niveaux_enseignes_validated || null,
      matieres_enseignees_validated: user.professeur.matieres_enseignees_validated || null,
      references: user.professeur.references || null,
      message: user.professeur.message || null,
      motif_exclusion: user.professeur.motif_exclusion || null
    } : null;

    // Prepare user data without nested objects
    const userData = user ? {
      ...user,
      eleve: null,
      professeur: null
    } : null;

    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE user_data SET user = ?, eleve = ?, professeur = ? WHERE id = 1',
          [JSON.stringify(userData), JSON.stringify(eleveData), JSON.stringify(professeurData)]
        );
    });
    return true;
  } catch (err) {
    console.log('Problem updating user!', err);
    return false;
  }
};

export const getUserData = async () => {
  try {
    const result = db.getFirstSync('SELECT * FROM user_data WHERE id = 1');
    
    if (!result || !result.user) {
      return null;
    }

    const user = JSON.parse(result.user);
    const eleve = JSON.parse(result.eleve);
    const professeur = JSON.parse(result.professeur);

    let token = await SecureStore.getItemAsync('token');

    // Reconstruct the user object
    if (user) {
      user.eleve = eleve;
      user.professeur = professeur;
    }

    return { user: user, token: token };
  } catch (e) {
    console.log("Error getting user data:", e);
    return null;
  }
};

// App State Functions
export const hasExpired = (storedSince, bail) => {
  const now = new Date().getTime();
  const storedTime = new Date(storedSince).getTime();
  const diff = Math.abs(now - storedTime);
  const jours = diff / (24 * 60 * 60 * 1000);
  return jours > bail;
};

export const resetStorage = async (data) => {
  try {
    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE app_state SET views = ?, alerts = ?, storedSince = ? WHERE id = 1',
          [JSON.stringify(data.views), JSON.stringify(data.alerts), new Date().toDateString()]
        );
    });
    return true;
  } catch (err) {
    console.log("Problem resetting storage", err);
    return false;
  }
};

export const resetVisitedExos = async (data) => {
  try {
    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE app_state SET visitedExos = ?, visitedExosStoredSince = ? WHERE id = 1',
          [JSON.stringify(data.visitedExos), new Date().toDateString()]
        );
    });
    return true;
  } catch (err) {
    console.log("Problem resetting storage", err);
    return false;
  }
};

export const getVisitedExos = async () => {
  try {
    const result = db.getFirstSync('SELECT visitedExos, visitedExosStoredSince FROM app_state WHERE id = 1');
    return {
      visitedExos: result?.visitedExos ? JSON.parse(result.visitedExos) : null,
      visitedExosStoredSince: result?.visitedExosStoredSince
    };
  } catch (e) {
    console.log("Error getting visited exos:", e);
    return null;
  }
};

export const getAlertedPost = async () => {
  try {
    const result = db.getFirstSync('SELECT alerts, storedSince FROM app_state WHERE id = 1');
    return {
      alerts: result?.alerts ? JSON.parse(result.alerts) : null,
      storedSince: result?.storedSince
    };
  } catch (e) {
    console.log("Error getting alerted posts:", e);
    return null;
  }
};

export const checkAlertExistence = (alerts, solutionId) => {
  if (!alerts) return false;
  return alerts.includes(solutionId);
};

export const checkViewExistence = (views, solutionId) => {
  if (!views) return false;
  return views.includes(solutionId);
};

export const checkExistence = (tab, id) => {
  if (!tab) return false;
  return tab.includes(id);
};

export const getViewedPost = async () => {
  try {
    const result = db.getFirstSync('SELECT views, storedSince FROM app_state WHERE id = 1');
    return {
      views: result?.views ? JSON.parse(result.views) : null,
      storedSince: result?.storedSince
    };
  } catch (e) {
    console.log("Error getting viewed posts:", e);
    return null;
  }
};

// Payment Token Functions
export const savePaydunyaToken = async (token) => {
  try {
    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE payment_tokens SET paydunyaToken = ? WHERE id = 1',
          [token]
        );
    });
    return true;
  } catch (err) {
    console.log("Problem setting token", err);
    return false;
  }
};

export const getPaydunyaToken = async () => {
  try {
    const result = db.getFirstSync('SELECT paydunyaToken FROM payment_tokens WHERE id = 1');
    return result?.paydunyaToken || null;
  } catch (e) {
    console.log("Error getting paydunya token:", e);
    return null;
  }
};

export const savePaydunyaToken2 = async (token) => {
  try {
    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE payment_tokens SET paydunyaToken2 = ? WHERE id = 1',
          [token]
        );
    });
    return true;
  } catch (err) {
    console.log("Problem setting token", err);
    return false;
  }
};

export const getPaydunyaToken2 = async () => {
  try {
    const result = db.getFirstSync('SELECT paydunyaToken2 FROM payment_tokens WHERE id = 1');
    return result?.paydunyaToken2 || null;
  } catch (e) {
    console.log("Error getting paydunya token 2:", e);
    return null;
  }
};

// Preferences Functions
export const getPreferredBooks = async () => {
  try {
    const result = db.getFirstSync('SELECT books FROM preferences WHERE id = 1');
    return {
      books: result?.books ? JSON.parse(result.books) : null
    };
  } catch (e) {
    console.log("Error getting preferred books:", e);
    return null;
  }
};

export const savePreferredBooks = async (books) => {
  try {
    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE preferences SET books = ? WHERE id = 1',
          [JSON.stringify(books)]
        );
    });
    return true;
  } catch (err) {
    console.log("Problem resetting books!", err);
    return false;
  }
};

// Challenges Functions
export const getChallenges = async () => {
  try {
    const result = db.getFirstSync('SELECT challenges FROM challenges WHERE id = 1');
    const challenges = result?.challenges ? JSON.parse(result.challenges) : null;
    console.log(challenges);
    return { challenges: challenges };
  } catch (e) {
    console.log("Error getting challenges:", e);
    return null;
  }
};

export const saveChallenges = async (challenges) => {
  try {
    // Store the entire challenges object with all nested properties
    const challengesData = challenges ? {
      onGoing: challenges.onGoing ? {
        ...challenges.onGoing,
        proposition_origine: challenges.onGoing.proposition_origine || null,
        matieres: challenges.onGoing.matieres || null,
        niveaux: challenges.onGoing.niveaux || null,
        pays: challenges.onGoing.pays || null,
        ecole: challenges.onGoing.ecole || null,
        type_epreuve: challenges.onGoing.type_epreuve || null,
        composition: challenges.onGoing.composition || null
      } : null
    } : null;

    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE challenges SET challenges = ? WHERE id = 1',
          [JSON.stringify(challengesData)]
        );
    });
    return true;
  } catch (err) {
    console.log("Problem resetting challenges!", err);
    return false;
  }
};

export const getIdChallenge = async () => {
  try {
    const result = db.getFirstSync('SELECT challenges_onGoing_id FROM challenges WHERE id = 1');
    return {
      challenges_onGoing_id: result?.challenges_onGoing_id || 0
    };
  } catch (e) {
    console.log("Error getting challenge ID:", e);
    return null;
  }
};

export const saveIdChallenge = async (id) => {
  try {
    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE challenges SET challenges_onGoing_id = ? WHERE id = 1',
          [id || 0]
        );
    });
    return true;
  } catch (err) {
    console.log("Problem resetting challenges!", err);
    return false;
  }
};

// Stats Functions
export const resetPropositionRate = async (count) => {
  try {
    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE stats SET propositionCount = ?, propositionSince = ? WHERE id = 1',
          [count, new Date().toDateString()]
        );
    });
    return true;
  } catch (err) {
    console.log("Problem resetting storage", err);
    return false;
  }
};

export const getPropositionRate = async () => {
  try {
    const result = db.getFirstSync('SELECT propositionCount, propositionSince FROM stats WHERE id = 1');
    return {
      propositionCount: result?.propositionCount || 0,
      propositionSince: result?.propositionSince
    };
  } catch (e) {
    console.log("Error getting proposition rate:", e);
    return null;
  }
};

export const savePropositionRate = async (count) => {
  try {
    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE stats SET propositionCount = ? WHERE id = 1',
          [count]
        );
    });
    return true;
  } catch (err) {
    console.log("Problem setting proposition rate!", err);
    return false;
  }
};

export const getVoteStats = async () => {
  try {
    const result = db.getFirstSync('SELECT nbVotes, startingVoteDate FROM stats WHERE id = 1');
    return {
      nbVotes: result?.nbVotes || 0,
      startingVoteDate: result?.startingVoteDate
    };
  } catch (e) {
    console.log("Error getting vote stats:", e);
    return null;
  }
};

export const getPostStats = async () => {
  try {
    const result = db.getFirstSync('SELECT nbPosts, startingPostDate FROM stats WHERE id = 1');
    return {
      nbPosts: result?.nbPosts || 0,
      startingPostDate: result?.startingPostDate
    };
  } catch (e) {
    console.log("Error getting post stats:", e);
    return null;
  }
};

export const getVueStats = async () => {
  try {
    const result = db.getFirstSync('SELECT nbVues, startingVueDate FROM stats WHERE id = 1');
    return {
      nbVues: result?.nbVues || 0,
      startingVueDate: result?.startingVueDate
    };
  } catch (e) {
    console.log("Error getting vue stats:", e);
    return null;
  }
};

export const saveStats = async (stats) => {
  try {
    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE stats SET nbVotes = ?, startingVoteDate = ?, nbPosts = ?, startingPostDate = ?, nbVues = ?, startingVueDate = ? WHERE id = 1',
          [
            stats.nbVotes,
            stats.startingVoteDate,
            stats.nbPosts,
            stats.startingPostDate,
            stats.nbVues,
            stats.startingVueDate
          ]
        );
    });
    return true;
  } catch (err) {
    console.log("Problem setting stats!", err);
    return false;
  }
};

// Notification Functions
export const getExpoNotificationToken = async () => {
  try {
    const notifResult = db.getFirstSync('SELECT expoNotifToken FROM notifications WHERE id = 1');
    let token = await SecureStore.getItemAsync('token');
    return {
      expoNotifToken: notifResult?.expoNotifToken,
      userToken: token
    };
  } catch (e) {
    console.log("Error getting expo notification token:", e);
    return null;
  }
};

export const saveExpoNotificationToken = async (token) => {
  try {
    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE notifications SET expoNotifToken = ? WHERE id = 1',
          [token]
        );
    });
    return true;
  } catch (err) {
    console.log("Problem setting expo notif token!", err);
    return false;
  }
};

export const getLRUpdateVersion = async () => {
  try {
    const result = db.getFirstSync('SELECT lastReadUpdateVersion FROM notifications WHERE id = 1');
    return result?.lastReadUpdateVersion || null;
  } catch (e) {
    console.log("Error getting last read update version:", e);
    return null;
  }
};

export const saveLRUpdateVersion = async (version) => {
  try {
    db.withTransactionSync(() => {
        db.runSync(
          'UPDATE notifications SET lastReadUpdateVersion = ? WHERE id = 1',
          [version]
        );
    });
    return true;
  } catch (err) {
    console.log("Problem setting last update version!", err);
    return false;
  }
};