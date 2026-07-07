function registrarUsuario(){

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let password = document.getElementById("password").value;


    if(nombre === "" || correo === "" || password === ""){

        alert("Completa todos los campos");
        return;

    }


    let usuario = {

        nombre: nombre,
        correo: correo,
        password: password

    };


    localStorage.setItem(
        "usuario",
        JSON.stringify(usuario)
    );


    alert("Cuenta creada correctamente 🎓");


    window.location.href="login.html";

}   


function iniciarSesion(){

    let correo = document.getElementById("correoLogin").value;
    let password = document.getElementById("passwordLogin").value;


    let usuario = JSON.parse(
        localStorage.getItem("usuario")
    );


    if(usuario == null){

        alert("No existe ningún usuario registrado");
        return;

    }


    if(correo == usuario.correo && password == usuario.password){


        localStorage.setItem(
            "sesion",
            "activa"
        );


        localStorage.setItem(
            "nombreUsuario",
            usuario.nombre
        );


        alert("Bienvenido a EduShare-UCV 🎓");


        window.location.href="index.html";


    }else{


        alert("Correo o contraseña incorrectos ❌");


    }


}
function mostrarUsuario(){


let usuario =
localStorage.getItem("usuario");



if(usuario){


usuario =
JSON.parse(usuario);



document.getElementById("nombreUsuario").innerHTML =
"Hola, " + usuario.nombre + " 🎓";



}else{


document.getElementById("nombreUsuario").innerHTML =
"No has iniciado sesión";


}


}




function cerrarSesion(){


localStorage.removeItem("sesion");


alert("Sesión cerrada correctamente");


window.location.href="login.html";


}