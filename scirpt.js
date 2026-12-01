 DE (script.js)

// Get the image element
let photo = document.getElementById("myPhoto");

// Create an array containing two photographs
let images = [
    "ck1.jpg",
    "click2.jpg"
];

// Track the current photograph
let currentImage = 0;


// Function to change photographs
function changePhoto() {

    // Switch between image 0 and image 1
    currentImage = (currentImage + 1) % images.length;

    // Display the new photograph
    photo.src = images[currentImage];
}