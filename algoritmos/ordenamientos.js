// seleccion directa

function selectionSort(v) {
    let n = v.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = i + 1; j < n; j++) {
            if (v[i] > v[j]) {
                [v[i], v[j]] = [v[j], v[i]];
            }
        }
    }

    return v;
}

let arreglo = [5, 3, 8, 1, 2];
console.log(selectionSort(arreglo));//[1, 2, 3, 5, 8]

// validacion

/*
def validate(inf):
n = inf
while n <= inf:
n = int(input('Cantidad de elementos (> a ' + str(inf) + ' por favor): '))
if n <= inf:
print('Error: se pidio mayor a', inf, '... cargue de nuevo...')
return n
 */

function validar(inf){
    while (n <= inf){
        let n = Number(prompt(`ingrese un numero mayor a ${inf}:`))
    }
    return n
}

//busqueda secuencial

function busqueda_secuencial(v,buscado){
    let n = v.length

    for(i = 0;i < n;i++)
        if (buscado == v[i]){
            return v[i]
        }
    return null

}

// busqueda binaria

/*
def binary_search(v, x):
# busqueda binaria... asume arreglo ordenado...
izq, der = 0, len(v) - 1
while izq <= der:
c = (izq + der) // 2
if x == v[c]:
return c
if x < v[c]:
der = c - 1
else:
izq = c + 1
return -1

 */

function busqueda_binaria(v,buscado){
    let n = v.length;
    let izq = 0;//comienzo
    let der = n - 1//final
    while (izq <= der){
        let c = Math.floor((izq+der)/2)
        if (buscado === v[c]){
            return c
        }
        else if(buscado > v[c]){
            izq = c + 1
        }else{
            der = c - 1
        }
    }
    return null

}