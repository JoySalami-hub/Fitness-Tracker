document.addEventListener('DOMContentLoaded', function() {
    // Replace this with your actual Fitbit API JSON data
    var fitbitData = {
        "floors": 15,
        "ActiveMinutes": 3,
        "BloodOxygen": 98,
        "RestingHeartRate": 65,
        "HeartRateVariability": 5,
        "BreathingRate": 14
    };

    //  floors data
    var floorsCont = document.getElementById('fbox1');
    floorsCont.textContent = fitbitData.floors;

    //  active minutes data
    var activeMinutesCont = document.getElementById('abox1');
    activeMinutesCont.textContent = fitbitData.ActiveMinutes;

    //  blood oxygen data
    var bloodOxygenCont = document.getElementById('bobox1');
    bloodOxygenCont.textContent = fitbitData.BloodOxygen;

    //  resting heart rate data
    var restingHeartRateCont = document.getElementById('rbox1');
    restingHeartRateCont.textContent = fitbitData.RestingHeartRate;

    //  heart rate variability data
    var heartRateVariabilityCont = document.getElementById('hbox1');
    heartRateVariabilityCont.textContent = fitbitData.HeartRateVariability;

    // breathing rate data
    var breathingRateCont = document.getElementById('brbox1');
    breathingRateCont.textContent = fitbitData.BreathingRate;
});