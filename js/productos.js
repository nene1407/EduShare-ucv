function publicarProducto(){

    let nombre = document.getElementById("nombreProducto").value;
    let precio = document.getElementById("precioProducto").value;
    let descripcion = document.getElementById("descripcionProducto").value;

    let archivo = document.getElementById("imagenProducto").files[0];

    if(nombre=="" || precio==""){
        alert("Completa los datos del producto");
        return;
    }

    if(!archivo){
        alert("Selecciona una imagen");
        return;
    }

    let lector = new FileReader();

    lector.onload = function(e){

        let producto = {

            nombre: nombre,
            precio: precio,
            descripcion: descripcion,
            imagen: e.target.result

        };

        let productos = JSON.parse(localStorage.getItem("productos")) || [];

        productos.push(producto);

        localStorage.setItem("productos", JSON.stringify(productos));

        alert("Producto publicado correctamente 📦");

        window.location.href = "index.html";

    };

    lector.readAsDataURL(archivo);

}

function mostrarProductos(){


let lista = document.getElementById("listaProductos");


if(!lista){
    return;
}


let productos = JSON.parse(
    localStorage.getItem("productos")
) || [];



lista.innerHTML="";



productos.forEach(function(producto){



lista.innerHTML += `

<div class="card">


<img src="${producto.imagen || 'https://via.placeholder.com/200'}">


<h3>
${producto.nombre}
</h3>


<p>
S/ ${producto.precio}
</p>


<p>
${producto.descripcion}
</p>


<button onclick="comprarProducto('${producto.nombre}')">

Comprar

</button>


</div>


`;



});


}



function comprarProducto(nombre){


let productos =
JSON.parse(localStorage.getItem("productos")) || [];



let productoEncontrado =
productos.find(
p => p.nombre === nombre
);



let carrito =
JSON.parse(localStorage.getItem("carrito")) || [];



carrito.push(productoEncontrado);



localStorage.setItem(
"carrito",
JSON.stringify(carrito)
);



alert(
"Producto agregado al carrito 🛒"
);



}

function mostrarCarrito(){


let lista =
document.getElementById("listaCarrito");



if(!lista){
return;
}



let carrito =
JSON.parse(localStorage.getItem("carrito")) || [];



lista.innerHTML="";



carrito.forEach(producto=>{


lista.innerHTML += `


<div class="card">


<img src="${producto.imagen}">


<h3>
${producto.nombre}
</h3>


<p>
S/ ${producto.precio}
</p>


<button>
Finalizar compra
</button>


</div>


`;



});


}

function verificarSesion(){


let sesion =
localStorage.getItem("sesion");



if(sesion !== "activa"){


alert(
"Debes iniciar sesión para publicar productos 🔒"
);



window.location.href="login.html";


}



}
