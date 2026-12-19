const {Editor} = require("../src/dominio/Editor");
const editor = new Editor();

const A = {motivo: "A", costo: 10000};
const B = { motivo: "B", costo: 20000 };
const C = { motivo: "C", costo: 30000 };

function mostrarPila(pila) {
    let actual = pila.tope;
    let resultado = "";

    while (actual !== null) {
        resultado += actual.dato.tipo + " " + actual.dato.atencion.motivo + " -> ";
        actual = actual.siguiente;
    }

    return resultado + "null";
}

function mostrarEstado(paso) {
    console.log("\n" + paso);
    console.log("Deshacer:", mostrarPila(editor.pilaDeshacer));
    console.log("Rehacer:", mostrarPila(editor.pilaRehacer));
}

//pruebas
editor.agregar("Lola", A); //agregar a
mostrarEstado("2. Agregar A");

editor.agregar("Lola", B); //agregar b
mostrarEstado("2. Agregar B");

editor.eliminar("Lola", (dato) => dato.motivo === "A"); //eliminar a
mostrarEstado("3. Eliminar A"); //eliminar a

editor.deshacer();
mostrarEstado("4. Deshacer");

editor.deshacer();
mostrarEstado("5. Deshacer");

editor.rehacer();
mostrarEstado("6. Rehacer");

editor.agregar("Lola", C);
mostrarEstado("7. Agregar C");

const resultado = editor.rehacer();
mostrarEstado("8. Rehacer");

console.log("Resultado del último rehacer:", resultado);