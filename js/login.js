function login(){

const usuario=document.getElementById("usuario").value;
const password=document.getElementById("password").value;

let usuarios=JSON.parse(localStorage.getItem("usuarios"))||[];

let encontrado=usuarios.find(u=>u.usuario===usuario && u.password===password);

if(encontrado){

localStorage.setItem("sesion",usuario);

window.location="index.html";

}else{

alert("Usuario o contraseña incorrectos");

}

}