const {RegistroClinico} = require ("./RegistroClinico");
const {Pila} = require ("../estructuras/Pila");

class Editor {
    constructor (){
        this.registro = new RegistroClinico();
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion){
        this.registro.registrarAtencion(mascota,atencion);
        this.pilaDeshacer.apilar({
            tipo: "agregar",
            mascota: mascota,
            atencion: atencion
        });

        this.pilaRehacer = new Pila();
    }

    eliminar(mascota,condicion){
        const historial = this.registro.historiales.get(mascota);
        if (!historial){
            return null;
        }

        let anterior = null;
        let encontrado = null;

        historial.recorrer((dato) => {
            if (encontrado === null) {
                if(condicion(dato)) {
                    encontrado = dato;
                } else {
                    anterior = dato;
                }
            }
        });

        if (encontrado === null){
            return null;
        }

        const eliminado = historial.eliminar(
            (dato) => dato === encontrado
        );

        this.pilaDeshacer.apilar({
            tipo:"eliminar",
            mascota: mascota,
            atencion: eliminado,
            anterior: anterior
        });

        this.pilaRehacer = new Pila();
        return eliminado;
    }

    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return null;
        }

        const accion = this.pilaDeshacer.desapilar();

        const historial = this.registro.historiales.get(accion.mascota);

        if (accion.tipo === "agregar") {
            historial.eliminar(
                (dato) => dato === accion.atencion
            );
        }

        if (accion.tipo === "eliminar") {
            if (accion.anterior === null) {
                historial.agregarAlInicio(accion.atencion);
            } else {
                historial.insertarDespuesDe(
                    (dato) => dato === accion.anterior,
                    accion.atencion
                );
            }
        }

        this.pilaRehacer.apilar(accion);

        return accion;
    }

    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return null;
        }

        const accion = this.pilaRehacer.desapilar();

        if (accion.tipo === "agregar") {
            this.registro.registrarAtencion(
                accion.mascota,
                accion.atencion
            );
        }

        if (accion.tipo === "eliminar") {
            const historial = this.registro.historiales.get(accion.mascota);

            historial.eliminar(
                (dato) => dato === accion.atencion
            );
        }

        this.pilaDeshacer.apilar(accion);

        return accion;
    }
}

module.exports = { Editor };