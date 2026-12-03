/*
const array = [];
const texto = prompt("Introduce los numeros separados por , : ");

 for (const parte of texto.split(",")) {    //uso split por la separacion de comas
  array.push(Number(parte));
}

console.log("Lista de números:", array);


let suma = 0; //igualamos el numero de suma a 0

for (const r of array) {
    suma += r;  
    //suma = suma + r;
}
console.log("Suma:", suma);

let max = array[0];  // let porque el numero max va cambiando

for (const n of array) {
    if (n > max) {
        max = n;
    }
}
console.log("Maximo:  ", max)

let min = array[0];  

for (const n of array) {
    if (n < min) {
        min = n;
    }
}
console.log("Minimo:  ", min)


const promedio = suma / array.length;
console.log("Promedio:", promedio);




const listaAlumnos = [];

for (let i = 1; i<= 3; i++){
    const nombre = prompt("Nombre del alumno " + i + ":" );
    const edad = Number(prompt("Edad del alumno " + i + ":"));
    const nota = Number(prompt("Nota del alumno " + i + ":"));

    listaAlumnos.push({nombre: nombre, edad: edad, nota: nota});
    }

console.log("Alumnos: ", listaAlumnos);

let maxAlumnos = listaAlumnos [0];

for (const alumnosA of listaAlumnos ){
    if (alumnosA.nota > maxAlumnos.nota){
        maxAlumnos = alumnosA;
    }
}
console.log("Alumno:", maxAlumnos.nombre);
console.log("Nota más alta:", maxAlumnos.nota);

let sumaAlumnos = 0

for (const list of listaAlumnos) {
  sumaAlumnos += list.nota;
}

const promedioAlumnos = sumaAlumnos / listaAlumnos.length;
console.log("Promedio:", promedioAlumnos);



// 
class Figura {
  area() {
    return 0;
  }
}

class Cuadrado extends Figura {
  constructor(lado) {
    super();
    this.lado = lado;
  }

  area() {
    return this.lado * this.lado;
  }
}

class Circulo extends Figura {
  constructor(radio) {
    super();
    this.radio = radio;
  }

  area() {
    return Math.PI * this.radio * this.radio;
  }
}

const figuras = [
  new Cuadrado(4),
  new Circulo(3),
  new Cuadrado(5),
  new Circulo(2)
];

for (const figura of figuras) {
  console.log(figura.constructor.name + ":", figura.area());
} */