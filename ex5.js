var a1=document.getElementById("a1");
var a2=document.getElementById("a2");
var a3=document.getElementById("a3");
var t=null;

function permuter() {
  var tmp=a1.src;
  a1.src=a2.src;
  a2.src=a3.src;
  a3.src=tmp;
}

document.getElementById("bt").onclick=function () {
  if (t==null) {
    t=setInterval(permuter, 1000);
  }
};
