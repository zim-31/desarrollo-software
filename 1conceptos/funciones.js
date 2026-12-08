function contar(numero) {
    if (numero === 0) {
        console.log("¡Terminó!");
        return;
    }else{
        console.log(numero);
        contar(numero - 1);
    }
}

contar(5);