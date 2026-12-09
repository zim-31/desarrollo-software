class Pokemon{
    constructor(nombre,numeroPokedex,tipo,puntosCombate,nivelEvolucion,){
        this.nombre = nombre;
        this.numeroPokedex = numeroPokedex;
        this.tipo = tipo;
        this.puntosCombate = puntosCombate;
        this.nivelEvolucion = nivelEvolucion;
    }
    str(){
        `| nombre:${this.nombre} | numeroPokedex:${this.numeroPokedex} | tipo:${this.tipo} | puntosCombate: ${this.puntosCombate} | nivelEvolucion: ${this.nivelEvolucion} |`
    }
}