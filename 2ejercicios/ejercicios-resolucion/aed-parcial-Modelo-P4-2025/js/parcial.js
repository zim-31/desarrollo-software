
function menu(){
    // ingresar por teclado falta COLOCAR ACA
    console.log("1.cargar arreglo")
    console.log("2.mostrar arreglo")
    console.log("3.contar o busqueda")
    console.log("4.generar archivo binario")
    console.log("5.mostrar archivo binario")
    console.log("6.salir")
    return //forma de ingresar por teclado

}

function principal(){
    let arreglo = []
    let nombreArchivo = "archivo.dat"
    let opcion = -1;
    while (opcion != 6){
        opcion = menu()
        if opcion == 1{
            // carga el arreglo
        }
        else if (opcion == 2){
            // muestra el arreglo
        }
        else if (opcion == 3){
            // busca o cuenta 
        }
        else if (opcion == 4){
            // genera un archivo binario
        }
        else if (opcion == 5){
            // muestra el archivo binario
        }
        else if (opcion == 6){
            console.log("saliendo del programa")
        }
    }
}


function main(){
    return principal()
}

/**
 * 1 cargar arreglo
 * 2 mostrar arreglo
 * 3.1 contar cumple condicion
 * 3.2 buscar en el arreglo
 * 4 generar archivo
 * 5 mostrar archivo
 * 6 salir
 */