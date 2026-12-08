
/*

- Fundamentos

  - Variables

  - Tipos de datos
  
  - Operadores

  - Condicionales

  - Bucles

  - Funciones

*/

let numero1 = false;
const NUMERO_CONSTANTE = 31

let frase = "soy una frase"
let verdadero = true
let falso = false

function comprobar(numero1,numero2){
  if (numero1 === numero2){
  console.log("son iguales")
}else if(numero1 != numero2){
  console.log("no son iguales")
}

}
for(let i = 0;i < 10;i++){
  console.log(`${i} es menor a 10`)
  if ((i % 2 == 0) && (i != 0)){
    console.log(`es par`)
  }else if(i % 2 == 1){
    console.log(`es impar`)
  }else{
    console.log("es cero")
  }
}


comprobar(1,true)

