const {RegistroClinico} = require("./dominio/RegistroClinico");
const registro = new RegistroClinico;
const {ListaEnlazada} = require("./estructuras/ListaEnlazada");

//Historial de Lola
registro.registrarAtencion("Lola",{
    fecha: "02/02",
    motivo: "Vacunacion anual",
    veterinario: "Dra. Rios",
    costo: 85000
});

registro.registrarAtencion("Lola",{
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gomez",
    costo: 40000
});

registro.registrarAtencion("Lola",{
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Rios",
    costo: 150000
});

//Historial de Toby
registro.registrarAtencion("Toby",{
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gomez",
    costo: 60000
});

registro.registrarAtencion("Toby",{
    fecha: "12/01",
    motivo: "Radiografia de pata",
    veterinario: "Dr. Gomez",
    costo: 120000
});

registro.registrarAtencion("Toby",{
    fecha: "05/04",
    motivo: "Vacunacion anual",
    veterinario: "Dra. Rios",
    costo: 85000
});

//Historial de Mia
registro.registrarAtencion("Mía", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
});

registro.registrarAtencion("Mía", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
});

for (const[mascota, historial] of registro.historiales){
    console.log("\nHistorial de: ", mascota);
    let total= 0;
    historial.recorrer((atencion) => {
        console.log(
            atencion.fecha,
            "-",
            atencion.motivo,
            "-",
            atencion.veterinario,
            "-",
            atencion.costo
        );

        total += atencion.costo;
    });

    console.log("Numero de atenciones: ", historial.obtenerTamanio());
    console.log("Costo total: $", total);

    let ultimaVacunacion = null;
    historial.recorrer((atencion) => {
        if (atencion.motivo === "Vacunacion anual"){
            ultimaVacunacion = historial.buscar(
                (dato) => dato === atencion
            );
        }
    });

    if (ultimaVacunacion !== null){
        console.log("Ultima vacunacion:", ultimaVacunacion.fecha);
    } else {
        console.log("Ultima vacunacion: sin registro");
    }
}

console.log("\nPRUEBAS ITERATIVAS VS RECURSIVAS");
const mascotas = ["Lola", "Toby", "Mía"];
for (const mascota of mascotas) {
    const historial = registro.historiales.get(mascota);
    console.log("\nMascota:", mascota);
    console.log("Tamaño iterativo:", historial.obtenerTamanio());
    console.log("Tamaño recursivo:", historial.tamanioRecursivo());

    let costoIterativo = 0;
    historial.recorrer((atencion) => {
        costoIterativo += atencion.costo;
    });
    console.log("Costo iterativo:", costoIterativo);
    console.log("Costo recursivo:", historial.costoTotalRecursivo());

    
    const condicion = (atencion) => atencion.costo > 100000;
    const busquedaIterativa = historial.buscar(condicion);
    const busquedaRecursiva = historial.buscarRecursivo(condicion);

    console.log("Búsqueda iterativa:", busquedaIterativa);
    console.log("Búsqueda recursiva:", busquedaRecursiva);

   
    console.log("Orden inverso iterativo:");
    const atenciones = historial.aArreglo();
    for (let i = atenciones.length - 1; i >= 0; i--) {
        console.log(atenciones[i]);
    }

    console.log("Orden inverso recursivo:");
    historial.imprimirAlReves();
}

console.log("\nPRUEBA CON 100.000 ATENCIONES");

const listaGrande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
    listaGrande.agregarAlFinal({
        fecha: "18/12",
        motivo: "Consulta " + i,
        costo: 60000
    });
}
console.log("Tamaño iterativo:", listaGrande.obtenerTamanio());
try {
    console.log("Tamaño recursivo:", listaGrande.tamanioRecursivo());
} catch (error) {
    console.log("Error:", error.name);
    console.log("Mensaje:", error.message);
}
