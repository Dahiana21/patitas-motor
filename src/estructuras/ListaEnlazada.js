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

    buscar(condicion){
        let actual = this.cabeza;
        while (actual !== null){
            if(condicion(actual.dato)){
                return actual.dato;
            }

            actual = actual.siguiente;
        }

        return null;
    }

    insertarDespuesDe(condicion, dato){
        let actual = this.cabeza;
        while(actual !== null){
            if(condicion(actual.dato)){
                const nuevo = new Nodo(dato);

                nuevo.siguiente= actual.siguiente;
                actual.siguiente= nuevo;

                if(actual === this.cola){
                    this.cola = nuevo;
                }

                this.tamanio++;
                return true;
            }

            actual = actual.siguiente;
        }

        return false;
    }

    eliminar(condicion){
        if (this.cabeza === null){
            return null;
        }

        //eliminar la cabeza
        if (condicion(this.cabeza.dato)){
            const eliminado = this.cabeza.dato;

            this.cabeza = this.cabeza.siguiente;
            this.tamanio--;

            if(this.cabeza === null){
                this.cola = null;
            }

            return eliminado;
        }

        let anterior = this.cabeza;
        let actual = this.cabeza.siguiente;

        while (actual !== null){
            if (condicion(actual.dato)){
                const eliminado = actual.dato;

                anterior.siguiente = actual.siguiente;

                //eliminar la cola
                if(actual === this.cola){
                    this.cola = anterior;
                }

                this.tamanio--;
                return eliminado;
            }

            anterior= actual;
            actual = actual.siguiente;
        }

        return null;
    }

    tamanioRecursivo() {
        function contar(nodo) {
        if (nodo === null) {
            return 0;
        }

        return 1 + contar(nodo.siguiente);
    }
    return contar(this.cabeza);
    }

    costoTotalRecursivo() {
        function sumar(nodo) {
            if (nodo === null) {
                return 0;
            }
            return nodo.dato.costo + sumar(nodo.siguiente);
        }
        return sumar(this.cabeza);
    }

    buscarRecursivo(condicion) {
        function buscar(nodo) {
            if (nodo === null) {
                return null;
            }

            if (condicion(nodo.dato)) {
                return nodo.dato;
            }

            return buscar(nodo.siguiente);
        }
        return buscar(this.cabeza);
    }

    imprimirAlReves() {
        function imprimir(nodo) {
            if (nodo === null) {
                return;
            }
            imprimir(nodo.siguiente);
            console.log(nodo.dato);
        }
        imprimir(this.cabeza);
    }

}

module.exports = { ListaEnlazada };
