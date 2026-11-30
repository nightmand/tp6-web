var n1=document.getElementById("n1");
var n2=document.getElementById("n2");
var n3=document.getElementById("n3");

function Majuscule() {
  n1.value=n1.value.toUpperCase();
}

function Longueur() {
  n2.value=n1.value.length;
}

function Affiche(e) {
  if (e.type=="focus") {
    n3.value="Entrez votre nom et prenom";
  } else {
    n3.value="Vous etes le bienvenu";
  }
}

n1.onfocus=Affiche;
n1.onblur=function (e) {
  Majuscule();
  Affiche(e);
};
n1.oninput=Longueur;
