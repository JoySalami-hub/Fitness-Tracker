document.addEventListener('DOMContentLoaded', function() {
    
    // Fetch data from Fitbit API
    fetch('https://api.fitbit.com/1/user/-/profile.json')
        .then(response => response.json())
        .then(data => {
            // Display floors data
            var floorsContainer = document.getElementById('fbox1');
            floorsContainer.textContent = data.floors;

            // Display active minutes data
            var activeMinutesContainer = document.getElementById('abox1');
            activeMinutesContainer.textContent = data.ActiveMinutes;

            // Display blood oxygen data
            var bloodOxygenContainer = document.getElementById('bobox1');
            bloodOxygenContainer.textContent = data.BloodOxygen;

            // Display resting heart rate data
            var restingHeartRateContainer = document.getElementById('rbox1');
            restingHeartRateContainer.textContent = data.RestingHeartRate;

            // Display heart rate variability data
            var heartRateVariabilityContainer = document.getElementById('hbox1');
            heartRateVariabilityContainer.textContent = data.HeartRateVariability;

            // Display breathing rate data
            var breathingRateContainer = document.getElementById('brbox1');
            breathingRateContainer.textContent = data.BreathingRate;
        })
        .catch(error => console.error('Error fetching Fitbit data:', error));
});
