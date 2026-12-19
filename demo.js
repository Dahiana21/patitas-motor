const { Recepcion } = require('./src/dominio/Recepcion');
const { Editor } = require('./src/dominio/Editor');
const { catalogo, listarCatalogo, buscarServicio, rutaDeServicio, precioPaquete } = require('./src/dominio/catalogo');

console.log('1. Catálogo de servicios');
listarCatalogo(catalogo);

console.log('\n2. Mañana en recepción');
const recepcion = new Recepcion();
const editor = new Editor();
const llegadas = [
    { mascota: 'Lola', tipo: 'General', motivo: 'Control' },
    { mascota: 'Toby', tipo: 'General', motivo: 'Vacunación' },
    { mascota: 'Mía', tipo: 'Urgencia', motivo: 'Herida' }
];

for (const turno of llegadas) {
    recepcion.registrarLlegada(turno);
    console.log('Llegó', turno.mascota, '-', turno.tipo);
}

let turno = recepcion.llamarSiguiente();
while (turno) {
    console.log('Se atiende a', turno.mascota, '-', turno.motivo);
    editor.agregar(turno.mascota, { motivo: turno.motivo });
    turno = recepcion.llamarSiguiente();
}

console.log('\n3. Corrección de una atención de Toby');
const historiales = editor.registro.historiales;
const mostrarToby = () => historiales.get('Toby').aArreglo().map(a => a.motivo).join(', ');
console.log('Original:', mostrarToby());
editor.eliminar('Toby', a => a.motivo === 'Vacunación');
editor.agregar('Toby', { motivo: 'Vacuna contra la rabia' });
console.log('Corregido:', mostrarToby());
editor.deshacer();
editor.deshacer();
console.log('Deshacer:', mostrarToby());
editor.rehacer();
editor.rehacer();
console.log('Rehacer:', mostrarToby());

console.log('\n4. Historiales finales');
for (const [mascota, historial] of historiales) {
    console.log(mascota);
    historial.recorrer(atencion => console.log('  -', atencion.motivo));
}

console.log('\n5. Búsqueda de servicio y precio de paquete');
const servicio = buscarServicio(catalogo, 'Rabia');
const vacunas = catalogo.subcategorias.find(c => c.nombre === 'Vacunas');
console.log('Ruta:', rutaDeServicio(catalogo, servicio.nombre).join(' > '));
console.log('Precio individual: $' + servicio.precio);
console.log('Paquete de vacunas con 10 % de descuento: $' + precioPaquete(vacunas));
