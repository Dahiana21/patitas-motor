const {Cola} = require("../src/estructuras/Cola");

const fila = new Cola();

//cincu turnos
fila.encolar({
    mascota: "Lola",
    tutor: "Ana",
    horaLlegada: "08:00",
    motivo: "Vacunación"
});

fila.encolar({
    mascota: "Toby",
    tutor: "Carlos",
    horaLlegada: "08:10",
    motivo: "Consulta por cojera"
});

fila.encolar({
    mascota: "Mía",
    tutor: "Laura",
    horaLlegada: "08:20",
    motivo: "Control"
});

fila.encolar({
    mascota: "Max",
    tutor: "Pedro",
    horaLlegada: "08:30",
    motivo: "Desparasitación"
});

fila.encolar({
    mascota: "Luna",
    tutor: "Sofía",
    horaLlegada: "08:40",
    motivo: "Limpieza dental"
});

console.log("Turnos en espera: ", fila.tamanio());
console.log("Siguiente mascota: ", fila.verFrente().mascota);
console.log("Atendido:", fila.desencolar().mascota);
console.log("Atendido:", fila.desencolar().mascota);
console.log("Atendido:", fila.desencolar().mascota);
console.log("Atendido:", fila.desencolar().mascota);
console.log("Atendido:", fila.desencolar().mascota);
console.log("¿La cola esta vacia?", fila.estaVacia());
console.log("Turnos restantes:", fila.tamanio());

//pruebas
const cantidad = 100000;
const colaNodos = new Cola();
console.time("Encolar con nodos");
for (let i=0; i<cantidad; i++){
    colaNodos.encolar(i);
}
console.timeEnd("Encolar con nodos");

console.time("Desencolar con nodos");
for (let i=0; i<cantidad; i++){
    colaNodos.desencolar();
}
console.timeEnd("Desencolar con nodos");

const arreglo = [];
console.time("Encolar con arreglo");
for (let i=0; i < cantidad; i++){
    arreglo.push(i);
}
console.timeEnd("Encolar con arreglo");

console.time("Desencolar con arreglo");
for (let i=0; i<cantidad; i++){
    arreglo.shift();
}
console.timeEnd("Desencolar con arreglo");