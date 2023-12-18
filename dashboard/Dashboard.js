document.addEventListener('DOMContentLoaded', function() {

    var fitbitData = {
        "distance":3.82,
        "steps": 5038,
        "calories":3634
    };

    var stepsContainer = document.getElementById('Steps-box');
    stepsContainer.textContent = fitbitData.steps;
    
    var distanceContainer = document.getElementById('Distance-box');
    distanceContainer.textContent = fitbitData.distance ;

    var caloriesContainer = document.getElementById('Calories-box');
    caloriesContainer.textContent =  fitbitData.calories;
});