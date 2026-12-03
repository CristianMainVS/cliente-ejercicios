//  1. Escribe un objeto llamado persona con las propiedades nombre, edad y profesion. Muestra el nombre en consola.


const persona = {
    nombre: "Cristian",
    edad: 22,
    profesion: "Desarrollador",
    presentacion: function() {
        return `Hola, mi nombre es ${this.nombre}, tengo ${this.edad} años y soy ${this.profesion}.`;
    }
};

console.log(persona.presentacion());

// this hace referencia al objeto persona dentro del método presentacion.
// presentacion es un método que devuelve una cadena de texto con la información de la persona.


// 2.Instrucciones:
// Escribe un código que muestre en consola el ancho de la pantalla usando el objeto screen
console.log("El ancho de la pantalla es: " + screen.width);



// 4.Prompt

const nombreUsuario = prompt("Escribe tu usuario:", "User");
alert("Hola, " + nombreUsuario + "!");


