const { Nodo } = require("./Nodo.js");


class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlInicio(dato){
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.cabeza;
        this.cabeza = nuevo;

        if(this.cola === null){
            this.cola = nuevo;
        }

        this.tamanio++;  
    }

    agregarAlFinal(dato){
        const nuevo = new Nodo(dato);
        if (this.cabeza === null) {
            this.cabeza = nuevo;
        } else {
            this.cola.siguiente= nuevo;
        }
        this.cola = nuevo;
        this.tamanio++;
    }

    recorrer (callback){
        let actual = this.cabeza;
        let indice = 0;
        while (actual !== null){
            callback(actual.dato, indice);
            actual = actual.siguiente;
            indice++;
        }
    }

    aArreglo (){
        const resultado = [];
        this.recorrer((dato) => {
            resultado.push(dato);
        });
        return resultado;
    }

    estaVacia(){
        return this.tamanio === 0;
    }

    obtenerTamanio(){
        return this.tamanio;
    }

    
}

module.exports = { ListaEnlazada };
