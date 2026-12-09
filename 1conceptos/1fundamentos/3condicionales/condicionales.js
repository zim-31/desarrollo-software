

function paridad(){

    for(let i = 0; i < 10; i++){
        if (i % 2 == 0){
        console.log(i + ":numero par");
        }else if(i % 2 == 1){
        console.log(i + ":numero impar")
        }else{
        console.log("no soy un numero");
        }
}}

let valor = 3;

switch(valor){
    case 1:
        console.log('valor1');
        break;
    case 2:
        console.log('valor2');
        break;
    default:
        console.log('valor por defecto');
        break;
}
// se pueden agrupar casos
// case 1:
// case 2:
//      ...
//      break;