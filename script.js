let map;
let currentIndex = -1;
let wrongAnswerCount = 0;
let correctAnswerCount = 0;
let mapListener;

//locations used
let locations = [
    {name: "Bookstein Hall", bounds: {north: 34.242464182558656, south: 34.241440913444876, east: -118.53004071946441, west: -118.53114299092185}},
    {name: "University Library", bounds: {north: 34.24035, south: 34.23965, east: -118.52865, west: -118.53005}},
    {name: "Jacaranda Hall", bounds: {north: 34.24215, south: 34.24105, east: -118.52785, west: -118.52935}},
    {name: "Sierra Hall", bounds: {north: 34.23865, south: 34.23815, east: -118.53015, west: -118.53135}},
    {name: "Manzanita Hall", bounds: {north: 34.23805, south: 34.23740, east: -118.52965, west: -118.53085}}
];
//function to initialize the map
async function initMap(){
    const { Map } = await google.maps.importLibrary("maps");
    map = new Map(document.getElementById("map"), {
        center: {lat: 34.2391305, lng: -118.527505},
        zoom: 16,
        isFractionalZoomEnabled: true,
        gestureHandling: "none",
        zoomControl: false,
        keyboardShortcuts: false,
        disableDefaultUI: true,
        clickableIcons: false,
        styles: [
            {
                featureType: "all",
                elementType: "labels",
                stylers: [
                    { visibility: "off" } 
                ]
            }
        ]
    });

    const areaBounds = {
        north: 34.242758,
        south: 34.235503,
        east: -118.52737469140122,
        west: -118.531768,
    };
    map.fitBounds(areaBounds, 0)

    //listener for map that's not on a location rectangle
    mapListener = map.addListener("dblclick", () => {
        checkAnswer(null);
    });
    //setup the first location rectangle
    setupLocation();

}

//draws the rectangle for a given location
//leaves rectangle initially invisible
function createBox(location) {
    const bounds = new google.maps.LatLngBounds(
        {lat: location.bounds.south, lng: location.bounds.west},
        {lat: location.bounds.north, lng: location.bounds.east}
    );
    const rectangle = new google.maps.Rectangle({
        bounds: bounds,
        map: map,
        fillColor: "#00FF00",
        fillOpacity: 0,
        strokeColor: "#00FF00",
        strokeOpacity: 0,
        strokeWeight: 2,
        clickable: true,
    });
    return rectangle;
}
//setup location rectangle
function setupLocation() {
    //hardcoded check for last location
    if (currentIndex == 4) {
        //removes map listener after finished
        google.maps.event.removeListener(mapListener);
        finalStats();
        return;
    }
    currentIndex = currentIndex + 1;
    document.getElementById("location-name").textContent = locations[currentIndex].name; 
    const rectangle = createBox(locations[currentIndex]); //draw box
    locations[currentIndex].rectangle = rectangle; //store rectangle reference
    locations[currentIndex].listener = rectangle.addListener("dblclick", () => {
        checkAnswer(rectangle);//store listener to remove later
    });
}
//check if answer is correct or wrong
function checkAnswer(rectangle){
    //clicked on map
    if (rectangle === null) {
        wrongAnswer(locations[currentIndex].rectangle);
    }
    //clicked on correct rectangle
    else if (rectangle === locations[currentIndex].rectangle) {
        correctAnswer(rectangle);
    } 
    //clicked on wrong rectangle
    else {
        wrongAnswer(rectangle);
    }
    //remove listener for current rectangle
    google.maps.event.removeListener(locations[currentIndex].listener);
    setupLocation();
}

//colors rectangle red and makes it visible
function wrongAnswer(rectangle) {
    rectangle.setOptions({
        fillColor: "#FF0000",
        fillOpacity: 0.35,
        strokeColor: "#FF0000",
        strokeOpacity: 0.8,
    });
    wrongAnswerCount++;
    
}
//colors rectangle green and makes it visible
function correctAnswer(rectangle) {
    rectangle.setOptions({
        fillColor: "#00FF00",
        fillOpacity: 0.35,
        strokeColor: "#00FF00",
        strokeOpacity: 0.8,
    });
    correctAnswerCount++;
}
//resets rectangle to be invisible
//did not use
function resetRectangle(rectangle) {
    rectangle.setOptions({
        fillColor: "#00FF00",
        fillOpacity: 0,
        strokeColor: "#00FF00",
        strokeOpacity: 0,
    });
}
//posts final stats 
function finalStats() {
    document.getElementById("directions").textContent = "Final Stats: " + "Correct Answers: " + correctAnswerCount + ", Wrong Answers: " + wrongAnswerCount;
}

//calls initialize function
initMap();

