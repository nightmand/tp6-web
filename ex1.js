var pic = document.getElementById("pic");
var txt = document.getElementById("txt");
var lesRadio = document.getElementsByName("bete");

function aff() {
  var c = "";
  for (var i = 0; i < lesRadio.length; i++) {
    if (lesRadio[i].checked) {
      c = lesRadio[i].value;
    }
  }
  if (c == "chien") {
    pic.src = "chien.jpg";
    txt.value = "J'ai 4 pattes";
  }
  if (c == "oiseau") {
    pic.src = "oiseau.jpg";
    txt.value = "J'ai des plumes";
  }
  if (c == "papillon") {
    pic.src = "Papillon.webp";
    txt.value = "J'ai des ailes";
  }
}

for (var i = 0; i < lesRadio.length; i++) {
  lesRadio[i].onchange = aff;
}
aff();
