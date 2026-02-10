const forgatGomb =document.querySelectorAll('button')[0];
const nullazgomb=document.querySelectorAll('button')[1];
const nyeremenyki=document.querySelector('#nyeremenyki');
const darabki=document.querySelector('#darabki');
const osszeski=document.querySelector('#osszeski');

 let nyeremeny=0;
 let darab=0;
 let osszes=0;

osszegek=[1000, 2000, 5000, 10000, 20000, 50000, 100000];
function sorsol(){
 let s=Math.floor(Math.random() * osszegek.length)
 return osszegek[s];
}
function kiir(){
    nyeremenyki.innerHTML=nyeremeny+" Ft";
    darabki.innerHTML= "Forgatások: "+ darab;
    osszeski.innerHTML = "Összesen: "+ osszes+ " Ft";
}
forgatGomb.onclick=function(){
    nyeremeny=sorsol();
    darab++;
    osszes+=nyeremeny;
    kiir;
}
nullazgomb.onclick=function(){
    nyeremeny=0;
    osszes=0;
    darab=0;
    kiir();
}