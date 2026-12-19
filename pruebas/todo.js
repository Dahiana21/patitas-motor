const assert = require('node:assert/strict');
const { Nodo } = require('../src/estructuras/Nodo');
const { ListaEnlazada } = require('../src/estructuras/ListaEnlazada');
const { Cola } = require('../src/estructuras/Cola');
const { Pila } = require('../src/estructuras/Pila');
const { RegistroClinico } = require('../src/dominio/RegistroClinico');
const { Recepcion } = require('../src/dominio/Recepcion');
const { Editor } = require('../src/dominio/Editor');
const { catalogo, buscarServicio, rutaDeServicio, precioPaquete } = require('../src/dominio/catalogo');

function prueba(nombre, verificar) {
    try {
        verificar();
        console.log('OK', nombre);
    } catch (error) {
        console.error('FALLA', nombre, error.message);
        process.exitCode = 1;
    }
}

prueba('Nodo enlaza dos datos', () => {
    const nodo = new Nodo('A');
    nodo.siguiente = new Nodo('B');
    assert.equal(nodo.siguiente.dato, 'B');
});

prueba('Nodo sin sucesor conserva el cero', () => {
    const nodo = new Nodo(0);
    assert.equal(nodo.dato, 0);
    assert.equal(nodo.siguiente, null);
});

prueba('Lista conserva el orden de inserción', () => {
    const lista = new ListaEnlazada();
    lista.agregarAlFinal(3);
    lista.agregarAlInicio(1);
    lista.insertarDespuesDe(n => n === 1, 2);
    assert.deepEqual(lista.aArreglo(), [1, 2, 3]);
});

prueba('Lista al eliminar el único nodo', () => {
    const lista = new ListaEnlazada();
    lista.agregarAlFinal(1);
    lista.eliminar(n => n === 1);
    assert.equal(lista.cabeza, null);
    assert.equal(lista.cola, null);
    assert.equal(lista.obtenerTamanio(), 0);
});

prueba('Cola atiende en orden de llegada', () => {
    const cola = new Cola();
    cola.encolar('A');
    cola.encolar('B');
    assert.equal(cola.desencolar(), 'A');
    assert.equal(cola.verFrente(), 'B');
});

prueba('Cola vacía', () => {
    assert.equal(new Cola().desencolar(), null);
});

prueba('Pila devuelve primero el último dato', () => {
    const pila = new Pila();
    pila.apilar(1);
    pila.apilar(2);
    assert.equal(pila.desapilar(), 2);
    assert.equal(pila.verTope(), 1);
});

prueba('Pila vacía', () => {
    assert.equal(new Pila().desapilar(), null);
});

prueba('Registro separa los historiales', () => {
    const registro = new RegistroClinico();
    registro.registrarAtencion('Lola', { motivo: 'Control' });
    registro.registrarAtencion('Mía', { motivo: 'Herida' });
    assert.deepEqual(registro.historiales.get('Lola').aArreglo(), [{ motivo: 'Control' }]);
});

prueba('Registro sin mascota', () => {
    assert.equal(new RegistroClinico().historiales.has('Lola'), false);
});

prueba('Recepción prioriza urgencias y respeta su orden', () => {
    const sala = new Recepcion();
    sala.registrarLlegada({ mascota: 'A', tipo: 'General' });
    sala.registrarLlegada({ mascota: 'B', tipo: 'Urgencia' });
    sala.registrarLlegada({ mascota: 'C', tipo: 'Urgencia' });
    assert.deepEqual([1, 2, 3].map(() => sala.llamarSiguiente().mascota), ['B', 'C', 'A']);
});

prueba('Recepción sin pacientes', () => {
    assert.equal(new Recepcion().llamarSiguiente(), null);
});

prueba('Editor deshace y rehace una eliminación', () => {
    const editor = new Editor();
    editor.agregar('Toby', { motivo: 'Control' });
    const lista = editor.registro.historiales.get('Toby');
    editor.eliminar('Toby', a => a.motivo === 'Control');
    editor.deshacer();
    assert.deepEqual(lista.aArreglo(), [{ motivo: 'Control' }]);
    editor.rehacer();
    assert.deepEqual(lista.aArreglo(), []);
});

prueba('Editor sin acciones', () => {
    const editor = new Editor();
    assert.equal(editor.deshacer(), null);
    assert.equal(editor.rehacer(), null);
});

prueba('Catálogo encuentra la ruta y calcula el paquete', () => {
    assert.equal(buscarServicio(catalogo, 'Rabia').precio, 45000);
    assert.deepEqual(rutaDeServicio(catalogo, 'Rabia'), ['Patitas', 'Vacunas', 'Rabia']);
    assert.equal(precioPaquete(catalogo.subcategorias.find(c => c.nombre === 'Vacunas')), 117000);
});

prueba('Catálogo sin coincidencias y paquete vacío', () => {
    assert.equal(buscarServicio(catalogo, 'Peluquería'), null);
    assert.equal(rutaDeServicio(catalogo, 'Peluquería'), null);
    assert.equal(precioPaquete({ servicios: [], subcategorias: [] }), 0);
});
