const orszag = document.getElementById("orszag");
const valasz = document.getElementById("valasz");
const form = document.getElementById("form");

const megoldas = document.getElementById("megoldas");
const pontszam = document.getElementById("pontszam");
const fvalasz = document.getElementById("varos");
let kerdesOrszag;

let kerdes = 0;
let helyes = 0;

const varosok = [
    {orszag: "Magyarország", varos: "Budapest"},
    {orszag: "Németország", varos: "Berlin"},
    {orszag: "Csehország", varos: "Bécs"},
    {orszag: "Spanyolország", varos: "Madrid"},
    {orszag: "Olaszország", varos: "Róma"},
    {orszag: "Svédország", varos: "Stockholm"},
    {orszag: "Finnország", varos: "Helsinki"},
    {orszag: "Franciaország", varos: "Párizs"},
    {orszag: "Egyesült Királyság", varos: "London"}
];
kerdesek();
function kerdesek () {
    kerdesOrszag = varosok[Math.floor(Math.random() * varosok.length)];
    orszag.innerHTML = kerdesOrszag.orszag
    fvalasz.value = "";
}

form.onsubmit = function(e) {
    e.preventDefault();
    if (fvalasz.value.toLowerCase() === kerdesOrszag.varos.toLowerCase()) {
        valasz.innerHTML = "Helyes";
        helyes++
    }
    else {
        valasz.innerHTML = "Helytelen";
    }

    megoldas.innerHTML = kerdesOrszag.orszag + " Fővárosa " + kerdesOrszag.varos;
    kerdes++;

    pontszam.innerHTML = helyes + "/" + kerdes;
    kerdesek();
}