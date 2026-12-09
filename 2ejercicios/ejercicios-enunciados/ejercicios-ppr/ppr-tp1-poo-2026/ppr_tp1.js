let numeroPrueba = 10;

console.log(numeroPrueba);

for(let i = 0; i <= 10; i++){
  if (i % 2 == 0) {
  console.log( `el numero:${i} es par`);
}else if(i % 2 == 1){
  console.log(`el numero:${i} es impar`);
}else{
  console.log("error");
}
}
let i = 0;
while (i <= 10){
  console.log("estoy iterando con el while"+" : "+i)
  i++;
}

class Vehiculo{
  constructor(marca,modelo,anio,precioBase){
    this.marca = marca;
    this.modelo = modelo;
    this.anio = anio;
    this.precioBase = precioBase
  }
}

class AutoEstandar extends Vehiculo{
  constructor(marca,modelo,anio,precioBase,cantPuertas){
    super(marca,modelo,anio,precioBase);
    this.cantPuertas = cantPuertas;
  }
}

class AutoAltaGama extends Vehiculo{
  constructor(marca,modelo,anio,precioBase,equipamiento,costoEquipamiento){
    super(marca,modelo,anio,precioBase);
    this.equipamiento = equipamiento;
    this.costoEquipamiento = costoEquipamiento;
  }
}

class Agencia{
  constructor(modalidad = "Normal"){
    this.modalidad = modalidad;
    this.vehiculos = [];
/* 
modalidad por defecto es normal si no se define
this.vehiculos = vehiculos, yo defino como quiero que sea la coleecion
this.vehiculos = []. si o si va a ser un arreglo
*/
  }
}