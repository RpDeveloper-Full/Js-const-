// Ejemplo de uso de const

// Declaramos una constante
const SALUDO = "Hola, soy una constante en JavaScript";

// Obtenemos elementos del DOM
const boton = document.getElementById("btn");
const parrafo = document.getElementById("mensaje");

// Asociamos un evento al botón
boton.addEventListener("click", () => {
  // Usamos la constante en el mensaje
  parrafo.textContent = SALUDO;
});

// Otro ejemplo: const con array
const numeros = [1, 2, 3];
numeros.push(4); // permitido (se modifica el contenido)
console.log("Array con const:", numeros);

// Otro ejemplo: const con objeto
const persona = { nombre: "Luis", edad: 30 };
persona.edad = 31; // permitido (se modifica propiedad)
console.log("Objeto con const:", persona);