const {Recepcion} = require("./dominio/Recepcion");
const recepcion = new Recepcion();
const {Editor} = require ("./dominio/Editor");
const editor = new Editor();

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
let atencionActual = null;
const reporte = [];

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

    //Registrar la atencion cuando termina y simulacion de error
    if (atencionActual !== null && minuto >= consultorioLibre) {
        const atencion = {
            fecha: "Sabado",
            motivo: atencionActual.motivo,
            tipo: atencionActual.tipo,
            horaAtencion: convertirHora(consultorioLibre - 20),
            horaFinalizacion: convertirHora(consultorioLibre)
        };

        if (atencionActual.mascota === "Nala") {
            editor.agregar("Toby", atencion);
            console.log("Error la atencion de Nala esta registrada en Toby");
            editor.deshacer();
            console.log("El error ya fue corregido");
            editor.agregar("Nala", atencion);
            console.log("La atencion de Nala fue registrada correctamente");
        } else {
            editor.agregar(atencionActual.mascota, atencion);
        }

        console.log("Atencion registrada: ", atencionActual.mascota);
        atencionActual = null;
    }


    // Atender cuando el consultorio esté libre

    if (minuto >= consultorioLibre) {

        const siguiente = recepcion.llamarSiguiente();

        if (siguiente !== null) {

            const espera = minuto - siguiente.hora;

            reporte.push({
                mascota: siguiente.mascota,
                llegada: convertirHora(siguiente.hora),
                inicio: convertirHora(minuto),
                fin: convertirHora(minuto + 20),
                espera: espera
            });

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

            atencionActual = siguiente;
            consultorioLibre = minuto + 20;
        }
    }

}

const promedioUrgencias = totalUrgencias / cantidadUrgencias;
const promedioGenerales = totalGenerales / cantidadGenerales;

console.log("Promedio de urgencias:", promedioUrgencias.toFixed(2), "minutos");
console.log("Promedio de generales:", promedioGenerales.toFixed(2), "minutos");

console.log("\nREPORTE FINAL DE ATENCIONES");

for (let i = 0; i < reporte.length; i++) {
    const atencion = reporte[i];
    console.log("\nOrden:", i + 1);
    console.log("Mascota:", atencion.mascota);
    console.log("Llegada:", atencion.llegada);
    console.log("Inicio:", atencion.inicio);
    console.log("Fin:", atencion.fin);
    console.log("Espera:", atencion.espera, "minutos");
}

console.log("\nHISTORIALES CLINICOS ACTUALIZADOS");

for (const [mascota, historial] of editor.registro.historiales) {
    console.log("\nMascota:", mascota);
    historial.recorrer((atencion) => {
        console.log("Motivo:", atencion.motivo);
        console.log("Tipo:", atencion.tipo);
        console.log("Inicio:", atencion.horaAtencion);
        console.log("Finalización:", atencion.horaFinalizacion);
    });
}

console.log("\nVALIDACIÓN DE SALA VACÍA");
const siguiente = recepcion.llamarSiguiente();
if (siguiente === null) {
    console.log("No hay mascotas esperando en la sala.");
} else {
    console.log("Siguiente mascota:", siguiente.mascota);
}
