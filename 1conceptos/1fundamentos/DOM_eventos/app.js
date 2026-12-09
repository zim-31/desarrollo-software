function evento(){
    console.log("saludo")
}

const boton = document.querySelector(".boton")//punto a una clase

boton.addEventListener("click",hola=>console.log("hola"))