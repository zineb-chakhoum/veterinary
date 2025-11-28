// Firebase Configuration
// Replace these values with your Firebase project credentials
const firebaseConfig = {
 apiKey: "AIzaSyB2Kjq_5gjB4HVIpErUH2x7bvbCTwJS2yo",
  authDomain: "veterinary-5527a.firebaseapp.com",
  databaseURL: "https://veterinary-5527a-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "veterinary-5527a",
  storageBucket: "veterinary-5527a.firebasestorage.app",
  messagingSenderId: "172533564892",
  appId: "1:172533564892:web:2ab4c7d630f762dc6c3b19"
};

// Initialize Firebase
let app, database;

function initFirebase() {
  if (typeof firebase === 'undefined') {
    console.error('Firebase SDK not loaded');
    return false;
  }
  
  try {
    app = firebase.initializeApp(firebaseConfig);
    database = firebase.database();
    console.log('✅ Firebase initialized successfully');
    return true;
  } catch (error) {
    console.error('❌ Firebase initialization error:', error);
    return false;
  }
}

// Check if Firebase is configured
function isFirebaseConfigured() {
  return firebaseConfig.apiKey !== "YOUR_API_KEY_HERE";
}

// Export for use in other files
window.firebaseDB = {
  isConfigured: isFirebaseConfigured,
  init: initFirebase,
  getDatabase: () => database
};
