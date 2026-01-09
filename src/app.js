import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

let who = ["Mi vecino", "Un mapache", "El técnico del wifi", "Mi primo", "La niñera", "Mi jefe"];
let action = ["borró", "derramó café sobre", "perdió", "reinició", "rompió", "bloqueó"];
let what = ["mis deberes", "mi móvil", "mi portátil", "el router", "la presentación", "mis apuntes"];
let when = ["antes de clase", "justo antes de la reunión", "en mitad de la noche", "mientras entrenaba", "hace unos minutos", "cuando estaba saliendo de casa"];

function randomIndex(arr) {
  return Math.floor(Math.random() * arr.length);
}

function generarExcusa() {
  return (
    who[randomIndex(who)] +
    " " +
    action[randomIndex(action)] +
    " " +
    what[randomIndex(what)] +
    " " +
    when[randomIndex(when)] +
    "."
  );
}

function pintarExcusa() {
  document.getElementById("excuse").innerHTML = generarExcusa();
}

window.onload = function () {
  pintarExcusa(); // al cargar (cada refresh cambia)

  document.getElementById("btn-excuse").addEventListener("click", pintarExcusa); // al click
};
