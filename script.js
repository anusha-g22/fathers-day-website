let photos = [];

const captions = [

"ಅಪ್ಪಾ, ನೀವು ನನ್ನ ಮೊದಲ ಹೀರೋ ❤️",

"ನಿಮ್ಮ ಪ್ರೀತಿ ನನ್ನ ಶಕ್ತಿ 🌸",

"ನಿಮ್ಮ ನಗು ನನ್ನ ಸಂತೋಷ 😊",

"ನೀವು ನನ್ನ ಜೀವನದ ತಾರೆ ⭐",

"ಯಾವಾಗಲೂ ನನ್ನ ಜೊತೆ ಇರುವ ಚಂದ್ರ 🌙"

];



function startMagic(){

const files =
document.getElementById("photoUpload").files;

if(files.length < 5){

alert("Please upload 5 photos");

return;

}

photos=[];

for(let file of files){

photos.push(
URL.createObjectURL(file)
);

}

document
.getElementById("uploadPage")
.classList.add("hidden");

document
.getElementById("letterPage")
.classList.remove("hidden");

}



function openLetter(){

document
.querySelector(".envelope")
.style.display="none";

document
.getElementById("letter")
.classList.remove("hidden");

}



function showMagicPage(){

document
.getElementById("letterPage")
.classList.add("hidden");

document
.getElementById("magicPage")
.classList.remove("hidden");

}



function showPhoto(index){

document
.getElementById("photo")
.src = photos[index];

document
.getElementById("caption")
.innerText = captions[index];

document
.getElementById("polaroid")
.classList.remove("hidden");

}