"use strict";

// let btn = document.getElementById("demar");
// btn.addEventListener("click", remplir_tableux);
let image = document.getElementById("image");
let tableaux = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6];
let addImage;
let id_arr = [];

remplir_tableux();
// console.log(tableaux);

for (let i in tableaux) {
  addImage = document.createElement("img");
  addImage.setAttribute("src", `images/dos.jpg`);
  addImage.setAttribute("alt", `images/${parseInt(tableaux[i])}.jpg`);
  addImage.setAttribute("id", `${tableaux[i]}`);
  addImage.addEventListener("click", jeu_memory);
  image.appendChild(addImage);
}

function shuffle_tabl(arr) {
  let curIndex = arr.length;
  while (curIndex != 0) {
    let randIndex = Math.floor(Math.random() * curIndex);
    curIndex--;
    [arr[curIndex], arr[randIndex]] = [arr[randIndex], arr[curIndex]];
  }
}

function jeu_memory(event) {
  // setTimeout(retour_image, 2000,event);

  let img = event.target;
  img.setAttribute("src", img.getAttribute("alt"));
  // console.log(img.getAttribute("alt"))
  id_arr.push(img);
  // console.log(id_arr[0]);
  // console.log(id_arr[1]);
  if (id_arr.length > 1) {
    if (id_arr[0].id == id_arr[1].id) {
      console.log("YES");
      // console.log(id_arr);
      id_arr = [];
    }
    
    if (id_arr.length == 2) {
      // console.log(id_arr);
      setTimeout(retour_image, 500);
    }
  }
  // console.log(temp_arr[i-1]+" == "+temp_arr[i])
  // if(!image.includes("dos.jpg")) alert("GAGNE");
  let verif_gagne = document.getElementsByTagName("img");
  let tmp = "";

  for (let elem of verif_gagne) {
    tmp += elem.src.toString();
  }
  console.log(!tmp.includes("images/dos.jpg"));

  // console.log(verif_gagne)
}

function remplir_tableux() {
  shuffle_tabl(tableaux);
}

function retour_image() {
  id_arr[0].src = `images/dos.jpg`;
  id_arr[1].src = `images/dos.jpg`;

  // let img_temp = document.getElementById(`${id_arr[0].id}`);
  // console.log(img_temp)
  // img_temp.setAttribute("src", `images/dos.jpg`);
  // console.log(img_temp);
  // img_temp = document.getElementById(`${id_arr[1].id}`);
  // console.log(img_temp);
  // img_temp.setAttribute("src", `images/dos.jpg`);

  id_arr = [];
}

function myStopFunction() {
  clearTimeout(myTimeout);
}

function demarrer() {}

function redemarrer() {}
