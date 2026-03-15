/*
Este modelo simplemente formaliza en esta Guía los programas que figuran como ejemplos de introducción a la recursividad en la Ficha 14. Se pide desarrollar un programa que permita hacer lo siguiente:

a. Calcular en forma recursiva y en forma iterativa (usando un ciclo) el factorial de un número n tomado como parámetro.

b. Calcular en forma recursiva y en forma iterativa (usando un ciclo) el término enésimo de la sucesión de Fibonacci tomando n como parámetro.

c. Mostrar la secuencia ascendente de números de 1 al n con una función recursiva. Y mostrar la secuencia descendente de número del n al 1. En ambos casos, n se toma como parámetro.
*/

function factorial_recursivo(n){
    if (n === 1){
        return 1
    }else{
        return n * factorial_recursivo(n-1)
    }
}

let resultado = factorial_recursivo(5)

console.log(resultado)

function factorial_for(n){
    let resultado = 1
    for(let i = n;i >= 1; i--){// bucle continua mientras i sea mayor o igual a 1, cuando n es cero 
        
        resultado *= i
    }
    return resultado
}

function fibo(n){
    if (n <= 1){
        return n
    }else{
        console.log(`${n}`)
        return fibo(n-1)+fibo(n-2)
    }
}

function cuenta_atras(n){
    if (n === 0){
        return console.log(`${n}:caso base`)
    }else{
        console.log(`${n}`)
        return cuenta_atras(n-1)
    }
}

cuenta_atras(10)
fibo(10)