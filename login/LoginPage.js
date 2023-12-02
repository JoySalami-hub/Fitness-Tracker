// Import the functions you need from the SDKs you need
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.6.0/firebase-app.js';
import { getAuth, signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.6.0/firebase-auth.js';
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAgpdTMFEUBRGi05GzhKGDWT96Ll3GV6Oc",
  authDomain: "projectpulse-3ffca.firebaseapp.com",
  projectId: "projectpulse-3ffca",
  storageBucket: "projectpulse-3ffca.appspot.com",
  messagingSenderId: "382665570195",
  appId: "1:382665570195:web:7727b91b6aaf9a82a51a66",
  measurementId: "G-NEMCWE12RB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();

// Function to sign in with email and password
const signIn = (email, password) => {
    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // User signed in
            const user = userCredential.user;
            console.log('User signed in:', user);
            // Redirect or perform other actions here
        })
        .catch((error) => {
            // Handle errors
            const errorCode = error.code;
            const errorMessage = error.message;
            console.error('Authentication error:', errorMessage);
        });
};

document.getElementById('submit').addEventListener('click', () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Hardcoded credentials (replace with your own)
    const hardcodedEmail = 'jefersonsmithers@maynooth.com';
    const hardcodedPassword = 'cs353group11';

    // Check if the entered credentials match the hardcoded ones
    if (email === hardcodedEmail && password === hardcodedPassword) {
        // Sign in with Firebase using email and password
        signIn(email, password);
        window.location.href = '/dashboard';
    } else {
        console.error('Invalid credentials');
        alert('Invalid credentials');
    }
});