 function changePhoto() {

    let photo = document.getElementById("myPhoto");

    if (photo.src.includes("ck2.jpg")) {

        photo.src = "ck1.jpg";

    } else {

        photo.src = "ck2.jpg";

    }

}