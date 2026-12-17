const {ListaEnlazada} = require ("../src/ListaEnlazada");
const historial = new ListaEnlazada();

console.log("Caso 1: Agregar al inicio de una lista vacia")
historial.agregarAlInicio("Vacunacion");
console.log("Cabeza: ",historial.cabeza.dato);
console.log("Cola: ", historial.cola.dato);
console.log("Tamaño: ", historial.obtenerTamanio());

console.log("Caso 2: Agregar al final de una lista vacia")
const historial2 = new ListaEnlazada();
historial2.agregarAlFinal("Control de peso");
console.log("Cabeza: ",historial2.cabeza.dato);
console.log("Cola: ", historial2.cola.dato);
console.log("Tamaño: ", historial2.obtenerTamanio());

console.log("Caso 3: Agregar al inicio de una lista con un nodo")
historial.agregarAlInicio("control de peso");
console.log("Cabeza: ",historial.cabeza.dato);
console.log("Cola: ", historial.cola.dato);
console.log("Tamaño: ", historial.obtenerTamanio());

console.log("Caso 4: Agregar al final de una lista con un nodo")
historial2.agregarAlFinal("Limpieza dental");
console.log("Cabeza: ",historial2.cabeza.dato);
console.log("Cola: ", historial2.cola.dato);
console.log("Tamaño: ", historial2.obtenerTamanio());

console.log("Caso 5: Agregar al inicio de una lista con varios nodos")
historial.agregarAlInicio("Desparasitacion");
console.log("Cabeza: ",historial.cabeza.dato);
console.log("Cola: ", historial.cola.dato);
console.log("Tamaño: ", historial.obtenerTamanio());

console.log("Caso 6: Agregar al final de una liista con varios nodos")
historial2.agregarAlFinal("Vacunacion");
console.log("Cabeza: ",historial2.cabeza.dato);
console.log("Cola: ", historial2.cola.dato);
console.log("Tamaño: ", historial2.obtenerTamanio());

console.log("Recorrido del historial: ");
historial2.recorrer((dato,indice) => {
    console.log(indice,dato);
});

console.log("Historial convertido a un arreglo: ")
console.log(historial2.aArreglo());
console.log("¿El historial está vacío?", historial2.estaVacia());
console.log("Tamaño del historial:", historial2.obtenerTamanio());