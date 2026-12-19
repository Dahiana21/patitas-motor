# Patitas v1.0

Patitas es un motor de consola para una clínica veterinaria. Organiza los turnos, guarda las atenciones de cada mascota y permite corregirlas. El catálogo agrupa los servicios por especialidad y calcula el precio de cada paquete. Los datos se mantienen en memoria durante la ejecución.

## Cómo ejecutar Patitas

Abre una terminal en la carpeta que contiene `demo.js`. Solo necesitas Node.js (probado con la versión 22.23.3). El proyecto usa CommonJS y módulos incluidos en Node.js.

### Demostración

```sh
node demo.js
```

1. El catálogo muestra las categorías, sus servicios y precios. La sangría indica el nivel de cada elemento.
2. Lola y Toby llegan antes que Mía. Como Mía llega por una urgencia, pasa primero. Lola y Toby conservan su orden.
3. El editor cambia la atención de Toby de «Vacunación» a «Vacuna contra la rabia». La corrección consta de una eliminación y una adición. Para revertirla o repetirla se ejecutan dos acciones.
4. Los historiales muestran la atención final de cada mascota.
5. La búsqueda devuelve **Patitas > Vacunas > Rabia**. El servicio cuesta $45.000. El paquete incluye también la triple felina y cuesta $117.000 tras aplicar el 10 % de descuento.

### Pruebas

```sh
node pruebas/todo.js
```

Cada caso imprime **OK** o **FALLA** y su nombre. Si falla una comprobación, el programa muestra el error, continúa con las demás y termina con código 1. Una ejecución correcta muestra 16 resultados OK y termina con código 0.

## Cómo está organizado el motor

### Estructuras en `src/estructuras/`

- **Nodo.js** guarda un dato y una referencia al siguiente nodo. El último apunta a `null`.
- **ListaEnlazada.js** mantiene cabeza, cola y tamaño. Cada historial tiene una lista propia. La cola permite añadir una consulta al final sin recorrer las anteriores.
- **Cola.js** conserva el frente y el final de la fila. Sale primero quien llegó primero (FIFO).
- **Pila.js** añade y retira acciones por el tope. Sale primero la última acción guardada (LIFO).

### Módulos en `src/dominio/`

- **RegistroClinico.js** usa un `Map` cuya clave es el nombre de la mascota y cuyo valor es una lista de atenciones. La primera atención crea la lista. Dos mascotas con el mismo nombre compartirían historial.
- **Recepcion.js** separa los turnos de tipo `Urgencia` de los generales en dos colas. Al llamar al siguiente paciente consulta primero las urgencias.
- **Editor.js** administra un registro clínico y dos pilas. Al deshacer, la acción pasa a la pila de rehacer. Una edición nueva vacía esa pila. Para poder deshacer un cambio, usa el editor sobre su propio registro.
- **catalogo.js** representa un árbol de categorías con objetos y arreglos de servicios y subcategorías. La búsqueda compara nombres exactos y devuelve `null` si el servicio no existe. El paquete suma todos los servicios de la rama y descuenta el 10 %.

Desde la raíz, `demo.js` importa los módulos con rutas como `require('./src/dominio/Editor')`. Desde `pruebas/todo.js` la ruta equivalente es `require('../src/dominio/Editor')`. Los ejemplos anteriores se ejecutan con `node src/reporte.js` y `node src/simulacion.js`.

## Complejidad de las operaciones

Se indica el peor caso, salvo los promedios de Map. Se supone que comparar un dato y ejecutar una función de visita cuestan O(1). El espacio adicional incluye el resultado y la pila de llamadas. **n** es la cantidad de atenciones del historial, **N** suma categorías y servicios de la rama, **h** es su altura en niveles y **k** cuenta los servicios que cumplen el filtro. Para la impresión, **L** es la longitud total del texto generado, incluida la sangría.

| Estructura | Operaciones | Tiempo | Espacio adicional |
| --- | --- | --- | --- |
| Nodo y objeto de atención | Crear, leer o modificar un campo | O(1) | O(1) |
| Lista enlazada | agregarAlInicio, agregarAlFinal, estaVacia, obtenerTamanio | O(1) | O(1) |
| Lista enlazada | recorrer, buscar, insertarDespuesDe, eliminar | O(n) | O(1) |
| Lista enlazada | aArreglo | O(n) | O(n) |
| Lista enlazada | tamanioRecursivo, costoTotalRecursivo, buscarRecursivo, imprimirAlReves | O(n) | O(n) |
| Cola | encolar, desencolar, verFrente, estaVacia, tamanio | O(1) | O(1) |
| Pila | apilar, desapilar, verTope, estaVacia, tamanio | O(1) | O(1) |
| Map de historiales | has, get, set, registrarAtencion | O(1) promedio amortizado | O(1) amortizado |
| Recepción con dos colas | registrarLlegada, llamarSiguiente | O(1) | O(1) |
| Editor con dos pilas | agregar, rehacer una adición | O(1) promedio amortizado | O(1) amortizado |
| Editor con dos pilas | eliminar, deshacer, rehacer una eliminación | O(n) | O(1) |
| Árbol del catálogo | contarServicios, profundidad, buscarServicio, sumarPrecios, precioPaquete | O(N) | O(h) |
| Árbol del catálogo | listarCatalogo | O(N + L) | O(h²) con las sangrías activas |
| Árbol del catálogo | rutaDeServicio, que copia la ruta al subir cada nivel | O(N + h²) | O(h) |
| Árbol del catálogo | serviciosEnRango, que combina los resultados de cada rama | O(N + k·h) amortizado | O(h + k) |
