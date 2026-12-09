

class EmpresaFerroviaria{
    constructor(nombre){
        this.nombre = nombre;
        this.viajes = [];
    }
    addViaje(viaje){
        this.viajes.push(viaje)
    }
    // instanceof para saber de que clase viene
}

class Viaje{
    constructor(destino,origen){
        this.destino = destino;
        this.origen = origen
    }
    calcularTarifaFinal(){
        throw new Error("el metodo calcularTarifaFinal debe ser implementado por las clases hijas")
    }
}

class ViajeRegional extends Viaje{
    constructor(destino,origen,tarifaBase,coeficiente){
        super(destino,origen);
        this.tarifaBase = tarifaBase;
        this.coeficiente = coeficiente;
    }
    calcularTarifaFinal(){
        return this.tarifaBase * this.coeficiente;
    }
}

class ViajeLargaDistancia extends Viaje{
    constructor(destino,origen,tipoServicio){
        super(destino,origen);
        this.tipoServicio = tipoServicio;
    }
    calcularTarifaFinal(){
        switch(this.tipoServicio){
            case 1:
                return 250000;
            case 2:
                return 120000;
            default:
                return 500000;
        }
    }
}