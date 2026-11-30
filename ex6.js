var c=document.getElementById("c");
var nm=document.getElementById("nm");
var li=document.getElementById("li");

document.getElementById("b1").onclick=function () {
  var t=nm.value.trim();
  if (t=="") {
    alert("tape un nom");
    return;
  }
  li.innerHTML=li.innerHTML + "<option value='" + c.value + "'>" + t + "</option>";
  nm.value="";
};

document.getElementById("b2").onclick=function () {
  if (li.selectedIndex==-1) {
    alert("choisi une couleur dans la liste");
  } else {
    alert("Code hexa : " + li.value);
  }
};
