const {ListaEnlazada} = require ("../src/estructuras/ListaEnlazada");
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

//pruebas para la funcion eliminar()
console.log("Caso 1: Eliminar en una lista vacia");
const listaVacia= new ListaEnlazada;
const eliminado = listaVacia.eliminar((dato) => dato === "Vacunacion");
console.log("Dato eliminado: ",eliminado);
console.log("Cabeza: ", listaVacia.cabeza);
console.log("Cola: ", listaVacia.cola);
console.log("Tamaño: ", listaVacia.obtenerTamanio());

console.log("Caso 2: Eliminar el unico dia");
const listaUnNodo= new ListaEnlazada;
listaUnNodo.agregarAlFinal("Vacunacion");
const eliminado2 = listaUnNodo.eliminar((dato) => dato === "Vacunacion");
console.log("Dato eliminado: ",eliminado2);
console.log("Cabeza: ", listaUnNodo.cabeza);
console.log("Cola: ", listaUnNodo.cola);
console.log("Tamaño: ", listaUnNodo.obtenerTamanio());

console.log("CASO 3 - Eliminar la cabeza");
const listaCabeza = new ListaEnlazada();
listaCabeza.agregarAlFinal("Vacunación");
listaCabeza.agregarAlFinal("Control de peso");
listaCabeza.agregarAlFinal("Limpieza dental");
const eliminado3 = listaCabeza.eliminar((dato) => dato === "Vacunación");
console.log("Dato eliminado:", eliminado3);
console.log("Cabeza:", listaCabeza.cabeza.dato);
console.log("Cola:", listaCabeza.cola.dato);
console.log("Tamaño:", listaCabeza.obtenerTamanio());
console.log("Lista:", listaCabeza.aArreglo());

console.log("CASO 4 - Eliminar la cola");
const listaCola = new ListaEnlazada();
listaCola.agregarAlFinal("Vacunación");
listaCola.agregarAlFinal("Control de peso");
listaCola.agregarAlFinal("Limpieza dental");
const eliminado4 = listaCola.eliminar((dato) => dato === "Limpieza dental");
console.log("Dato eliminado:", eliminado4);
console.log("Cabeza:", listaCola.cabeza.dato);
console.log("Cola:", listaCola.cola.dato);
console.log("Tamaño:", listaCola.obtenerTamanio());
console.log("Lista:", listaCola.aArreglo());

console.log("CASO 5 - Eliminar un nodo que no existe");
const listaNoExiste = new ListaEnlazada();
listaNoExiste.agregarAlFinal("Vacunación");
listaNoExiste.agregarAlFinal("Control de peso");
const eliminado5 = listaNoExiste.eliminar((dato) => dato === "Limpieza dental");
console.log("Dato eliminado:", eliminado5);
console.log("Cabeza:", listaNoExiste.cabeza.dato);
console.log("Cola:", listaNoExiste.cola.dato);
console.log("Tamaño:", listaNoExiste.obtenerTamanio());
console.log("Lista:", listaNoExiste.aArreglo());

console.log("CASO 6 - Insertar después de la cola");
const listaInsertar = new ListaEnlazada();
listaInsertar.agregarAlFinal("Vacunación");
listaInsertar.agregarAlFinal("Control de peso");
const insertado = listaInsertar.insertarDespuesDe(
    (dato) => dato === "Control de peso",
    "Limpieza dental"
);
console.log("¿Se insertó?", insertado);
console.log("Cabeza:", listaInsertar.cabeza.dato);
console.log("Cola:", listaInsertar.cola.dato);
console.log("Tamaño:", listaInsertar.obtenerTamanio());
console.log("Lista:", listaInsertar.aArreglo());