const {Nodo} = require("./Nodo");

class Cola{
    constructor(){
        this.frente= null;
        this.final= null;
        this.cantidad= 0;
    }

    encolar(dato){
        const nuevo = new Nodo(dato);
        if(this.frente === null){
            this.frente = nuevo;
        } else {
            this.final.siguiente = nuevo;
        }

        this.final = nuevo;
        this.cantidad++;
    }

    desencolar(){
        if (this.frente === null){
            return null;
        }

        const eliminado = this.frente.dato;
        this.frente = this.frente.siguiente;
        this.cantidad--;

        if (this.frente === null){
            this.final = null;
        }

        return eliminado;
    }

    verFrente(){
        if (this.frente === null){
            return null;
        }

        return this.frente.dato;
    }

    estaVacia(){
        return this.cantidad === 0;
    }

    tamanio(){
        return this.cantidad;
    }
}

module.exports = {Cola};