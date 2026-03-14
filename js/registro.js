function registrar(){

const usuario=document.getElementById("usuario").value;
const password=document.getElementById("password").value;

let usuarios=JSON.parse(localStorage.getItem("usuarios"))||[];

usuarios.push({usuario,password});

localStorage.setItem("usuarios",JSON.stringify(usuarios));

alert("Cuenta creada correctamente");

window.location="login.html";

}