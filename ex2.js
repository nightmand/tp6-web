var a=document.getElementById("a");
var b=document.getElementById("b");
var ops=document.getElementsByName("op");

document.getElementById("bt").onclick=function () {
  if (a.value=="" || b.value=="") {
    alert("tapi les deux valeurs");
    return;
  }
  var x=Number(a.value);
  var y=Number(b.value);
  if (isNaN(x) || isNaN(y)) {
    alert("erreur: il faut des chiffres");
    return;
  }

  var op="";
  for (var i=0; i<ops.length; i++) {
    if (ops[i].checked) {
      op=ops[i].value;
    }
  }

  var res;
  if (op=="+") res=x+y;
  if (op=="-") res=x-y;
  if (op=="*") res=x*y;
  if (op=="/") {
    if (y==0) { alert("division par zero ma tjouzch"); return; }
    res=x/y;
  }
  alert("resultat: " + res);
};
