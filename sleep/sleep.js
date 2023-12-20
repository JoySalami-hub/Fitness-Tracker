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

        fetch('https://api.fitbit.com/1.2/user/-/sleep/date/'+date+'.json', {
                headers: {
                    'Authorization': 'Bearer ' + accessToken, 
                },
            })
                .then(response => response.json())
                .then(fitbitData => {
                    // Display sleep data
                    var sleepDuration = document.getElementById('sleepDurationBox');
                    if(fitbitData.summary.totalMinutesAsleep<60){
                        sleepDuration.textContent = (fitbitData.summary.totalMinutesAsleep) + " minutes";
                    }
                    else{
                        sleepDuration.textContent = (fitbitData.summary.totalMinutesAsleep/60).toFixed(2) + " hours";
                    }
                    
                    
                    var deepSleep = document.getElementById('deepSleepBox');
                    if(fitbitData.summary.stages.deep<60){
                        deepSleep.textContent = (fitbitData.summary.stages.deep) + " minutes";
                    }
                    else{
                        deepSleep.textContent = (fitbitData.summary.stages.deep/60).toFixed(2) + " hours";
                    }
                

                    var lightSleep = document.getElementById('lightSleepBox');
                    if(fitbitData.summary.stages.light<60){
                        lightSleep.textContent = (fitbitData.summary.stages.light) + " minutes";
                    }
                    else{
                        lightSleep.textContent = (fitbitData.summary.stages.light/60).toFixed(2) + " hours";
                    }

                    var rem = document.getElementById('remBox');
                    if(fitbitData.summary.stages.rem<60){
                        rem.textContent = (fitbitData.summary.stages.rem) + " minutes";
                    }
                    else{
                        rem.textContent = (fitbitData.summary.stages.rem/60).toFixed(2) + " hours";
                    }

                    var awake = document.getElementById('awakeBox');
                    if(fitbitData.summary.stages.wake<60){
                        awake.textContent = (fitbitData.summary.stages.wake) + " minutes";
                    }
                    else{
                        awake.textContent = (fitbitData.summary.stages.wake/60).toFixed(2) + " hours";
                    }
                

                })
                .catch(error => console.error('Error fetching Fitbit data:', error));
            }
        });
