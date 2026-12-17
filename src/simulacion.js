const {Recepcion} = require("./Recepcion");
const recepcion = new Recepcion();

const llegadas = [
    { hora: 480, mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
    { hora: 485, mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
    { hora: 490, mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
    { hora: 500, mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
    { hora: 505, mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
    { hora: 520, mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
    { hora: 540, mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" }
];

// Convertir minutos a horas
function convertirHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const mins = minutos % 60;

    return `${horas}:${String(mins).padStart(2, "0")}`;
}

let indice = 0;
let consultorioLibre = 480;
let totalUrgencias = 0;
let cantidadUrgencias = 0;
let totalGenerales = 0;
let cantidadGenerales = 0;

//recorrer el tiempo en la mañana
for (let minuto = 480; minuto <= 620; minuto++) {

    // Registrar las mascotas que llegan
    while (indice < llegadas.length && llegadas[indice].hora === minuto) {
        recepcion.registrarLlegada(llegadas[indice]);

        console.log(
            convertirHora(minuto),
            "Llegó:",
            llegadas[indice].mascota
        );

        indice++;
    }

    // Atender cuando el consultorio esté libre

    if (minuto >= consultorioLibre) {

        const siguiente = recepcion.llamarSiguiente();

        if (siguiente !== null) {

            const espera = minuto - siguiente.hora;

            if(siguiente.tipo === "Urgencia"){
                totalUrgencias += espera;
                cantidadUrgencias++;
            } else {
                totalGenerales += espera;
                cantidadGenerales++;
            }

            console.log("Mascota:", siguiente.mascota);
            console.log("Hora de llegada:", convertirHora(siguiente.hora));
            console.log("Hora de atención:", convertirHora(minuto));
            console.log("Minutos de espera:", espera);
            console.log("------------------------");

            consultorioLibre = minuto + 20;
        }
    }

}

const promedioUrgencias = totalUrgencias / cantidadUrgencias;
const promedioGenerales = totalGenerales / cantidadGenerales;

console.log("Promedio de urgencias:", promedioUrgencias.toFixed(2), "minutos");
console.log("Promedio de generales:", promedioGenerales.toFixed(2), "minutos");