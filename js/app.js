// LISTA DE PRODUCTOS

const productos=[

// LIBROS

{nombre:"Orgullo y Prejuicio",precio:250,categoria:"libros",imagen:"https://covers.openlibrary.org/b/id/8231996-L.jpg"},
{nombre:"After",precio:300,categoria:"libros",imagen:"https://covers.openlibrary.org/b/id/9259251-L.jpg"},
{nombre:"Culpa Mía",precio:280,categoria:"libros",imagen:"https://tse3.mm.bing.net/th/id/OIP.C_6UMrKwHVvTZC1HJ0tZpAHaLb?pid=Api&P=0"},
{nombre:"A Través de Mi Ventana",precio:290,categoria:"libros",imagen:"https://covers.openlibrary.org/b/id/11187789-L.jpg"},
{nombre:"Boulevard",precio:270,categoria:"libros",imagen:"https://covers.openlibrary.org/b/id/10523338-L.jpg"},

// ACCESORIOS

{nombre:"Pulsera",precio:120,categoria:"accesorios",imagen:"https://images.unsplash.com/photo-1611652022419-a9419f74343d"},
{nombre:"Collar",precio:200,categoria:"accesorios",imagen:"https://images.unsplash.com/photo-1608042314453-ae338d80c427"},
{nombre:"Anillo",precio:150,categoria:"accesorios",imagen:"https://oscarroldanjoyeria.com/wp-content/uploads/2023/06/AC_1.png"},
{nombre:"Reloj",precio:400,categoria:"accesorios",imagen:"https://e00-expansion.uecdn.es/assets/multimedia/imagenes/2023/01/18/16740587264944.jpg"},

// TECNOLOGIA

{nombre:"Audífonos",precio:500,categoria:"tecnologia",imagen:"http://www.stf.tech/cdn/shop/products/audifonos-inalambricos-on-ear-stf-aurum-microfono-10-horas-uso-gris-st-h16444-659798.jpg?v=1713365967"},
{nombre:"Mouse Gamer",precio:350,categoria:"tecnologia",imagen:"https://paraprogamers.net/wp-content/uploads/2023/01/BINDEN-M371-1020x1024.jpg"},
{nombre:"Teclado",precio:600,categoria:"tecnologia",imagen:"https://images.unsplash.com/photo-1587829741301-dc798b83add3"},
{nombre:"Laptop",precio:15000,categoria:"tecnologia",imagen:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"}

];


// VARIABLES

let carrito=[];
let total=0;

const contenedor=document.getElementById("productos");
const contador=document.getElementById("contadorCarrito");


// MOSTRAR PRODUCTOS

function mostrarProductos(lista){

contenedor.innerHTML="";

lista.forEach(producto=>{

const div=document.createElement("div");

div.classList.add("col-md-4","mb-4");

div.innerHTML=`

<div class="card">

<img src="${producto.imagen}" class="card-img-top">

<div class="card-body text-center">

<h5>${producto.nombre}</h5>

<p class="precio">$${producto.precio}</p>

<button class="btn btn-primary"
onclick="agregarCarrito('${producto.nombre}',${producto.precio})">

Agregar al carrito

</button>

</div>

</div>

`;

contenedor.appendChild(div);

});

}


// MOSTRAR PRODUCTOS AL INICIO

mostrarProductos(productos);


// AGREGAR AL CARRITO

function agregarCarrito(nombre,precio){

carrito.push({nombre,precio});

total+=precio;

contador.textContent=carrito.length;

}


// FILTRAR POR CATEGORIA

document.getElementById("categorias").addEventListener("change",function(){

const categoria=this.value;

if(categoria==="todos"){

mostrarProductos(productos);

}else{

const filtrados=productos.filter(p=>p.categoria===categoria);

mostrarProductos(filtrados);

}

});


// MOSTRAR CARRITO

function mostrarCarrito(){

const lista=document.getElementById("listaCarrito");

lista.innerHTML="";

carrito.forEach((producto,index)=>{

const li=document.createElement("li");

li.innerHTML=`
${producto.nombre} - $${producto.precio}

<button class="btn btn-danger btn-sm ms-2"
onclick="eliminarProducto(${index})">
Eliminar
</button>
`;

lista.appendChild(li);

});

document.getElementById("total").textContent=total;

const modal=new bootstrap.Modal(document.getElementById("modalCarrito"));

modal.show();

}


// ELIMINAR PRODUCTO

function eliminarProducto(index){

total -= carrito[index].precio;

carrito.splice(index,1);

contador.textContent=carrito.length;

mostrarCarrito();

}


// PAGAR

function pagar(){

alert("Compra realizada con éxito");

carrito=[];

total=0;

contador.textContent=0;

document.getElementById("listaCarrito").innerHTML="";

document.getElementById("total").textContent="0";

}