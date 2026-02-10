const form=document.querySelector("form");
const ujelem=document.querySelector('#uj-elem');
const lista=document.querySelector('#lista');

function ment(){
    localStorage.bevasarlolista=lista.innerHTML;
}
function betolt(){
    lista.innerHTML=localStorage.bevasarlolista;
}
betolt();

form.onsubmit=function(e){
    e.preventDefault();
    if(!ujelem.value) return;
    letrehoz(ujelem.value);
    ujelem.value="";
    ujelem.focus();
}
function letrehoz(mit){
    lista.innerHTML+='<div class="lista-elem">'+
                        '<button onclick="torol(this)">&#10006;</button>'+
                        '<button onclick="szerkeszt(this)>&#9998;</button>'+
                        mit +
                        '</div>'
    ment();
}
function torol(mit){
    mit.parentElement.remove();
    ujelem.focus();
    ment();
}
function szerkeszt(){
    ujelem.value = mit.parentElement.innerText.substring(4);
    torol(mit);
}