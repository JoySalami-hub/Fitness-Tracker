import { auth, db } from '../Signup/Signup.js';
import { getDoc, doc } from 'https://www.gstatic.com/firebasejs/10.6.0/firebase-firestore.js';

document.addEventListener('DOMContentLoaded', async function () {
    // Fetch data from Firebase to get the access token
    const user = await auth.currentUser;
    const userDoc = await getDoc(doc(db, 'users', user.uid));

    if (userDoc.exists()) {
        const accessToken = userDoc.data().accessToken;

        // Use the accessToken to fetch data from the Fitbit API
        var date = new Date().toJSON().slice(0, 10);

        fetch('https://api.fitbit.com/1/user/-/activities/date/' + date + '.json', {
            headers: {
                'Authorization': 'Bearer ' + accessToken,
            },
        })
        .then(response => response.json())
        .then(fitbitData => {
            // Display floors data
            var stepsContainer = document.getElementById('Steps-box');
            stepsContainer.textContent = fitbitData.summary.steps;

            var distanceContainer = document.getElementById('Distance-box');
            distanceContainer.textContent = fitbitData.summary.distances[0].distance;

            var caloriesContainer = document.getElementById('Calories-box');
            caloriesContainer.textContent = fitbitData.summary.caloriesOut;
        })
        .catch(error => console.error('Error fetching Fitbit data:', error));

        fetch('https://api.fitbit.com/1/user/-/activities/heart/date/'+date+'/1d/1sec.json', {
        headers: {
            'Authorization': 'Bearer  ' + accessToken,
            },
        })
        .then(response => response.json())
        .then(fitbitData => {
            // Display latest heart rate data
            var latestHeartRate = fitbitData['activities-heart-intraday'].dataset.slice(-1)[0].value;
            var heartRateContainer = document.getElementById('Heart-rate-box');
            heartRateContainer.textContent = latestHeartRate;
        })
        .catch(error => console.error('Error fetching Fitbit data:', error));
        }
    });