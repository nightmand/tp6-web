var f=document.getElementById("f");
var mat=document.getElementById("mat");
var typ=document.getElementById("typ");
var pui=document.getElementById("pui");
var cars=document.getElementsByName("car");
var opts=document.getElementsByName("opt");

function Verif() {
  var m=mat.value.trim();
  var p=pui.value.trim();
  if (m=="" || p=="") {
    alert("Matricule et Puissance obligatoires");
    return false;
  }
  var modele=/^\d{4}TU\d{3}$/;
  if (!modele.test(m)) {
    alert("Matricule faux. exemple: 3225TU098");
    return false;
  }
  return true;
}

f.onsubmit=function () {
  if (!Verif()) return false;

  var car="";
  for (var i=0; i<cars.length; i++) {
    if (cars[i].checked) {
      car=cars[i].value;
    }
  }

  var choisOpts=[];
  for (var j=0; j<opts.length; j++) {
    if (opts[j].checked) {
      choisOpts.push(opts[j].value);
    }
  }

  var fen=open("", "FenVoiture", "width=500,height=500,location=yes,menubar=yes,resizable=yes");
  fen.document.write(
    "<h2>Fiche vehicule</h2>" +
    "<p>Matricule : " + mat.value + "</p>" +
    "<p>Type : " + typ.value + "</p>" +
    "<p>Carburant : " + car + "</p>" +
    "<p>Puissance : " + pui.value + "</p>" +
    "<p>Options : " + (choisOpts.join(", ") || "aucune") + "</p>"
  );
  fen.document.close();

  return false;
};
