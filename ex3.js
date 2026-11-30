var f=document.getElementById("f");
var ent=document.getElementById("ent");
var des=document.getElementById("des");
var fac=document.getElementById("fac");
var plats=document.getElementsByName("plat");

f.onsubmit=function () {
  var choisis=[];
  for (var i=0; i<plats.length; i++) {
    if (plats[i].checked) {
      choisis.push(plats[i]);
    }
  }

  if (choisis.length==0) {
    alert("choisi au moins un plat");
    return false;
  }

  var pe=Number(ent.value);
  var pd=Number(des.value);
  var pp=0;
  var txt="";
  for (var j=0; j<choisis.length; j++) {
    pp=pp+Number(choisis[j].value);
    txt=txt + "\n  " + choisis[j].nextSibling.textContent.trim() + " : " + Number(choisis[j].value).toFixed(2);
  }

  var total=pe+pp+pd;
  fac.value="Prix a payer :\n" +
    "Entree : " + ent.options[ent.selectedIndex].text + " : " + pe.toFixed(2) + "\n" +
    "Plat(s) :" + txt + "\n" +
    "Dessert : " + des.options[des.selectedIndex].text + " : " + pd.toFixed(2) + "\n" +
    "Total : " + total.toFixed(2);

  return false;
};
