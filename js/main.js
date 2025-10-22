"use strict";

// let btn = document.getElementById("demar");
// btn.addEventListener("click", remplir_tableux);

//INITIALISATION
// image - Div dans la fishier html pour lancer un jeaux
let image = document.getElementById("image");
// tableaux - tableaux initial pour remplir et shuffle
let tableaux = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6];
// addImage - variable pour cree une image
let addImage;
// id_arr - variable pour tableaux temporaire et verification
let id_arr = [];

let image_temp = document.getElementById("image_temp");
//Melanger le plateau
shuffle_tabl(tableaux);

//Remplir le plateau
for (let i in tableaux) {
  addImage = document.createElement("img");
  addImage.setAttribute("src", `images/dos.jpg`);
  addImage.setAttribute("alt", `images/${parseInt(tableaux[i])}.jpg`);
  addImage.setAttribute("id", `${tableaux[i]}`);

  // On ajoute un ecouter d'evenment
  addImage.addEventListener("click", jeu_memory);
  image.appendChild(addImage);
}

/**
 * Fonction principal avec tout la logique de jeux
 * @param {PointerEvent} event Quand on click sur image lancer fonction
 */
function jeu_memory(event) {
  // img - variable qui saisie l'eventment sur Navigateur(HTML)(AddEventListener)
  let img = event.target;
  img.setAttribute("src", img.getAttribute("alt"));

  // Ajouter la piece de html(<img>) dans le tableaux
  id_arr.push(img);

  //Verfication
  if (id_arr.length > 1) {
    if (id_arr[0].id == id_arr[1].id) {
      id_arr = [];
    }

    if (id_arr.length == 2) {
      //Timer
      setTimeout(retour_image, 500);
      let temp_img = document.createElement("img");
      temp_img.setAttribute("src", `images/dos.jpg`);
      temp_img.setAttribute("id", `temp_img`);
      image_temp.appendChild(temp_img);
      // retour_image();
      // temp_img.innerHTML = '<img src="images/dos.jpg" id="temp_img">';
    }
  }
  // Si gagner alert("GAGNER")
  gagner();
}

/**
 * Fonction pour melanger les tableaux
 * @param {Array} arr
 */
function shuffle_tabl(arr) {
  let curIndex = arr.length;
  while (curIndex != 0) {
    let randIndex = Math.floor(Math.random() * curIndex);
    curIndex--;
    [arr[curIndex], arr[randIndex]] = [arr[randIndex], arr[curIndex]];
  }
}

/**
 * Procedure de retourner l'image si n'a pas parai
 */
function retour_image() {
  id_arr[0].src = `images/dos.jpg`;
  id_arr[1].src = `images/dos.jpg`;
  id_arr = [];

  //Pour cacher
  let temp_img = document.getElementById("image_temp");
  temp_img.innerHTML = '<span id="image_temp"></span>'
}

/**
 * Procedure pour arreter timer
 */
function myStopFunction() {
  clearTimeout(myTimeout);
}

/**
 * Procedure pour afishier si gagner
 */
function gagner() {
  let verif_gagne = document.getElementsByTagName("img");
  let tmp = "";

  for (let elem of verif_gagne) {
    tmp += elem.src.toString();
  }
  if (!tmp.includes("images/dos.jpg")) {
    alert("Vous avez GAGNE!");
  }
}

function demarrer() {}

function redemarrer() {}
