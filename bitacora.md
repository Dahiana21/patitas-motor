# Vacunación (Cabeza) -> controlPeso -> limpiezaDental -> null

Al asignar null a vacunacion.siguiente, se rompe el enlace entre la vacunación y el control de peso. El primer while imprime únicamente la vacunación. Después, al ejecutar actual = actual.siguiente, la variable actual queda en null y el ciclo termina.

El segundo recorrido también visita únicamente la vacunación, por lo que el total es $85.000. Los nodos de control de peso y limpieza dental siguen existiendo y se pueden acceder mediante sus variables, pero quedaron desconectados del recorrido que comienza en cabeza.

## 1. Lista vacia

cabeza ->  null

## 2. Lista con un nodo

cabeza -> nodo -> null

## 3. Lista con varios nodos

cabeza -> nodo -> nodo -> null

## 4. Agregar al inicio de una lista vacia

cabeza -> nodo -> null
cola ->nodo

## 5. Agregar al inicio de una lista con varios nodos

cabeza -> nuevo -> nodo -> nodo -> null  
cola                    -> nodo

## 6. Agregar al final de una lista con varios nodos

cabeza -> nodo -> nodo -> nuevo -> null  
cola                   -> nuevo

# Dibujos de la funcion eliminar(condicion)

### 1. Eliminar la cabeza

Antes: cabeza -> nodo1 -> nodo2 -> nodo3 -> null  
Despues: cabeza -> nodo2 -> nodo3 -> null

### 2. Eliminar un nodo intermedio

Antes: cabeza -> nodo1 -> nodo2 -> nodo3 -> null  
Despues: cabeza -> nodo1 -> nodo3 -> null

### 3. Eliminar la cola

Antes: cabeza -> nodo1 -> nodo2 -> nodo3 -> null  
Despues: cabeza -> nodo1 -> nodo2 -> null

## Complejidad de las operaciones

### `agregarAlInicio()` → O(1): No necesita recorrer la lista porque agrega directamente el nuevo nodo al inicio.

### `agregarAlInicio()` → O(1): No necesita recorrer la lista porque agrega directamente el nuevo nodo al inicio.

### `recorrer()` → O(n): Debe visitar todos los nodos de la lista.

### `aArreglo()` → O(n): Recorre todos los nodos para guardar sus datos en un arreglo.

### `estaVacia()` → O(1): Solo comprueba si el tamaño es cero.

### `obtenerTamanio()` → O(1): Devuelve directamente el tamaño almacenado.

### `buscar()` → O(n): En el peor caso, debe recorrer toda la lista para encontrar un dato.

### `insertarDespuesDe()` → O(n): Primero debe buscar el nodo que cumple la condición. Cuando lo encuentra, la inserción se realiza en O(1).

### `eliminar()` → O(n): En el peor caso, debe recorrer toda la lista para encontrar el nodo que queremos eliminar. Si elimina la cabeza, tarda O(1).

## Comparacion entre lista enlazada y arreglo

| Operacion | ListaEnlazada | Arreglo |
| --- | --- | --- |
| Agregar al final | O(1) | O(1) |
| Agregar al inicio | O(1) | O(n) |
| Acceder a la atencion numero k | O(n) | O(1) |
| Buscar una atencion | O(n) | O(n) |
| Eliminar la primera atencion | O(1) | O(n) |

## Explicacion de las complejidades

### 1. Agregar al final

ListaEnlazada – O(1): Tenemos una referencia a la cola, por lo que podemos agregar directamente un nodo.

Arreglo – O(1) amortizado: Podemos utilizar push() para agregar un elemento al final. Normalmente es una operación rápida.

### 2. Agregar al inicio

ListaEnlazada – O(1): Solo necesitamos crear un nodo y actualizar la cabeza.

Arreglo – O(n): Con unshift(), los elementos existentes deben desplazarse para dejar espacio al nuevo.

### 3. Acceder a la atención número k

ListaEnlazada – O(n): Debemos comenzar desde la cabeza y avanzar nodo por nodo hasta encontrar la posición.

Arreglo – O(1): Podemos acceder directamente utilizando un índice, por ejemplo, atenciones[k].

### 4. Buscar una atención

ListaEnlazada – O(n): En el peor caso, debemos recorrer todos los nodos hasta encontrar la atención.

Arreglo – O(n): En una búsqueda lineal, también debemos revisar los elementos hasta encontrar el que necesitamos.

### 5. Eliminar la primera atención

ListaEnlazada – O(1): Solo debemos actualizar la cabeza para que apunte al segundo nodo.

Arreglo – O(n): Con shift(), los elementos restantes deben desplazarse una posición.

# Cola FIFO

### 1. despues encolar a Lola, Toby y Mia

frente -> lola -> toby -> (final) Mia -> null
Lola fue la primera en llegar, después Toby y finalmente Mía.

### frente apunta a Lola porque es la primera mascota que debe ser atendida.

### final apunta a Mía porque fue la última en llegar.

### 2. despues de desencolar una vez

frente -> Toby -> (final) Mia -> null
Al desencolar, Lola sale de la fila porque fue la primera en llegar.

### frente ahora apunta a Toby.

### final continúa apuntando a Mía.

### Lola ya no pertenece a la cola.

## Comparación de rendimiento de cola.js

Se realizaron pruebas para comparar una cola implementada con nodos y un arreglo de JavaScript, utilizando 100.000 elementos.

| Operacion | Cola con nodos | Arreglo |
| --- | --- | --- |
| Encolar con 100.000 elementos | 27.927 ms | 2.65 ms |
| Desencolar con 100.000 elementos | 5.126 ms | 6.142 s |

| Operacion | Cola con nodos | Arreglo |
| --- | --- | --- |
| Encolar con 100.000 elementos | O(1) | O(1) |
| Desencolar con 100.000 elementos | O(1) | O(n) |

Al agregar los 100.000 elementos, el arreglo fue más rápido que la cola con nodos porque push() es una operación eficiente y no necesita crear un nodo adicional por cada elemento.Sin embargo, al desencolar, la diferencia fue mucho mayor.
La cola con nodos tardó solamente 5.126 ms, mientras que el arreglo tardó 6.142 segundos.
Esto sucede porque nuestra cola solo necesita cambiar la referencia frente para eliminar el primer nodo.
En cambio, shift() debe desplazar los elementos restantes del arreglo.

Conclusión: La cola implementada con nodos es más eficiente para desencolar grandes cantidades de elementos. Aunque el arreglo fue más rápido al agregar elementos en esta prueba, la cola con nodos ofrece una complejidad constante O(1) tanto para encolar como para desencolar.Por esta razón, una cola basada en nodos es una buena opción para administrar los turnos de la clínica Patitas siguiendo el principio FIFO.

## Calculo de la simulacion

Cada consulta dura 20 minutos. Las urgencias tienen prioridad, pero solo se pueden atender las mascotas que ya llegaron.

### Orden

1. Toby  -> 8:00  -> 8:20
2. Luna  -> 8:20  -> 8:40
3. Kira  -> 8:40  -> 9:00
4. Rocky -> 9:00  -> 9:20
5. Max   -> 9:20  -> 9:40
6. Simón -> 9:40  -> 10:00
7. Nala  -> 10:00 -> 10:20

### Toby se atiende primero porque llegó a las 8:00 y no había nadie esperando.

### Cuando Toby termina, Luna ya llegó y tiene prioridad porque es una urgencia.

### Después se atiende Kira, que también es una urgencia.

### A las 9:00 llega Rocky y pasa primero porque es una urgencia.

### Cuando terminan las urgencias, se atienden Max, Simón y Nala respetando su orden de llegada.

Conclusion: Toby -> Luna -> Kira -> Rocky -> Max -> Simón -> Nala
La atención comienza a las 8:00 y termina a las 10:20.
Las urgencias tienen prioridad sobre las consultas generales, pero no interrumpen una atención que ya comenzó.

# Decision del MiniReto 7

Decidí implementar la pila utilizando nodos porque ya tenemos la clase Nodo desarrollada en el proyecto. Cada nodo apunta al siguiente y utilizamos una referencia llamada tope para saber cuál fue el último elemento agregado. Todas las operaciones tienen complejidad temporal O(1), porque no necesitamos recorrer la pila.

Elegí nodos en lugar de un arreglo porque permiten agregar y eliminar elementos del tope actualizando únicamente las referencias, sin desplazar otros elementos. Un arreglo con push() y pop() también sería una opción válida, aunque estas operaciones tienen complejidad O(1).

## TABLA DE FIFO Y LIFO

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
|---|---|---|---|
| **Nodo** | Secuencial | Almacena un dato y una referencia al siguiente nodo. | Crear nodo: O(1). Acceder al dato: O(1). |
| **ListaEnlazada** | Secuencial | Guarda las atenciones del historial clínico de cada mascota. | Agregar al inicio: O(1). Agregar al final: O(1). Buscar: O(n). Eliminar: O(n). Recorrer: O(n). |
| **Cola** | FIFO | Organiza los turnos de las mascotas según su llegada. | Encolar: O(1). Desencolar: O(1). Ver frente: O(1). |
| **Pila** | LIFO | Guarda las acciones realizadas para deshacerlas o rehacerlas. | Apilar: O(1). Desapilar: O(1). Ver tope: O(1). |
| **Map** | Clave-valor | Permite encontrar el historial de una mascota utilizando su nombre. | `set()`: O(1) promedio. `get()`: O(1) promedio. `has()`: O(1) promedio. |

### Explicación

**Lista enlazada:** permite guardar las consultas veterinarias mediante nodos conectados. Podemos agregar al inicio o al final en O(1), pero buscar una atención puede requerir recorrer toda la lista.

**Cola (FIFO):** el primero en llegar es el primero en salir. Se utiliza para administrar los turnos de la clínica. En `Recepcion` tenemos dos colas: urgencias y generales.

**Pila (LIFO):** el último elemento agregado es el primero en salir. En `Editor` utilizamos dos pilas: una para deshacer acciones y otra para rehacerlas.

**Map:** permite organizar los historiales por nombre de mascota. Cada clave contiene una lista enlazada independiente.

### Conclusión

En Patitas utilizamos diferentes estructuras según la necesidad:

### **ListaEnlazada:** almacenar historiales clínicos.

### **Cola:** administrar turnos y respetar prioridades.

### **Pila:** deshacer y rehacer acciones.

### **Map:** encontrar el historial de cada mascota.

Estas estructuras trabajan juntas para registrar las atenciones y administrar correctamente la recepción de la clínica.

# Funciones de catalogo

### . contarServicios(categoria)

**Caso base:** cuando una categoría no tiene subcategorías, devuelve la cantidad de servicios que contiene.

**Reducción:** la función se llama a sí misma con cada subcategoría, trabajando con una parte más pequeña del catálogo.

**Combinación:** suma los servicios de la categoría actual con los resultados de todas sus subcategorías.

## 2. listarCatalogo(categoria, nivel)

**Caso base:** cuando una categoría no tiene subcategorías, muestra su nombre y sus servicios y termina.

**Reducción:** llama nuevamente a la función con cada subcategoría, aumentando el nivel en uno.

**Combinación:** muestra el nombre de la categoría y sus servicios con la sangría correspondiente. Después muestra sus subcategorías, formando la jerarquía completa.

### 3. profundidad(categoria)

**Caso base:** cuando una categoría no tiene subcategorías, devuelve 1 porque representa un nivel.

**Reducción:** llama a la función con cada subcategoría para calcular su profundidad.

**Combinación:** selecciona la mayor profundidad encontrada y le suma 1 para incluir el nivel actual.

## TRAZA DE LA PILA PARA contarServicios

### contarServicios(Cirugías) inicia con 0 servicios.

### Llama a contarServicios(Esterilización), que devuelve 2.

### Regresa a Cirugías y acumula 2 servicios.

### Llama a contarServicios(Limpieza dental), que devuelve 1.

### Regresa a Cirugías y suma 2 + 1 = 3.

**Resultado:** contarServicios(Cirugías) devuelve 3.

**Conclusión:** la función se llama a sí misma para contar los servicios de cada subcategoría y suma los resultados.

## ERROR AL APLICAR DESCUENTOS RECURSIVOS

El error más común es aplicar el 10 % de descuento en cada llamada recursiva, porque algunos servicios terminan recibiendo el descuento varias veces.

**Ejemplo con Cirugías:**

### Esterilización: $630.000 → con descuento: $567.000.

### Limpieza dental: $150.000 → con descuento: $135.000.

### Cirugías: $567.000 + $135.000 = $702.000.

Si aplicamos otro 10 % en Cirugías: $702.000 - $70.200 = $631.800.
**Resultado incorrecto:** $631.800.
**Resultado correcto:**

### $630.000 + $150.000 = $780.000.

### $780.000 - $78.000 (10 %) = $702.000.

**Conclusión:** el descuento debe aplicarse una sola vez al total. Por eso utilizamos sumarPrecios() para sumar recursivamente y precioPaquete() para aplicar el descuento al final.

## imprimirAlReves()

Este método muestra las atenciones desde la más reciente hasta la más antigua.
La función recorre los nodos hasta llegar a null. Después, las llamadas regresan y muestran los datos en orden contrario.

Ejemplo:

A → B → C → null

Resultado: C → B → A

La pila de llamadas permite invertir el orden sin usar arreglos ni pilas adicionales.

**Tiempo:** O(n).

**Espacio:** O(n) por las llamadas recursivas.

# MiniReto 11 – Comparación de métodos

### Prueba con 100.000 nodos

Se creó una lista enlazada con 100.000 atenciones.

### Versión iterativa: devuelve 100.000.

### Versión recursiva: produce `RangeError: Maximum call stack size exceeded`.

Esto ocurre porque cada llamada recursiva ocupa memoria en la pila de llamadas. Con muchos nodos, la pila supera su límite.

La memoria adicional de la recursión es O(n), mientras que la versión iterativa utiliza O(1).

### Comparación de complejidad

| Operación | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva |
|---|---|---|---|---|
| Contar nodos | O(n) | O(1) | O(n) | O(n) |
| Sumar costos | O(n) | O(1) | O(n) | O(n) |
| Buscar atención | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) | O(n) usando arreglo | O(n) | O(n) |

### Decisiones para el motor

### **Contar nodos:** mantener `obtenerTamanio()` porque utiliza O(1) en tiempo y memoria al consultar el contador almacenado.

### **Sumar costos:** mantener la versión iterativa porque evita el desbordamiento de pila.

### **Buscar atención:** mantener `buscar()` porque utiliza memoria O(1) y funciona con listas grandes.

### **Imprimir al revés:** mantener `imprimirAlReves()` para historiales pequeños porque no necesita arreglos adicionales, aunque puede fallar con listas muy grandes.

**Conclusión:** la recursividad facilita algunas operaciones, pero consume más memoria por la pila de llamadas. Para listas grandes es preferible utilizar ciclos.

# Cierre de Patitas v1.0

| MiniReto | Qué construí | Estructura elegida y motivo |
| --- | --- | --- |
| 1 | Representé una atención y la enlacé con la siguiente. | Usé un nodo para guardar el dato y la referencia a la próxima atención. |
| 2 | Armé el historial y agregué atenciones al inicio y al final. | Elegí una lista simplemente enlazada con cabeza y cola para insertar en ambos extremos en tiempo constante. |
| 3 | Incorporé la búsqueda, la inserción después de una atención y la eliminación. | Recorrí la lista hasta encontrar el dato y ajusté los enlaces para conservar el orden. |
| 4 | Separé los historiales por mascota y preparé el reporte clínico. | Asocié cada nombre con una lista en un Map para consultar un historial sin recorrer los demás. |
| 5 | Construí la fila de espera y comparé su rendimiento con el de un arreglo. | Elegí una cola con frente y final para atender por orden de llegada sin desplazar elementos. |
| 6 | Simulé una mañana con consultas generales y urgencias. | Usé dos colas para dar prioridad a las urgencias y respetar el orden de llegada dentro de cada grupo. |
| 7 | Implementé una pila de acciones. | Usé nodos enlazados por el tope para guardar y retirar la última acción en tiempo constante. |
| 8 | Integré deshacer y rehacer en el editor clínico. | Usé una pila para los cambios realizados y otra para los revertidos. Guardé la posición anterior para restaurar atenciones eliminadas. |
| 9 | Organicé los servicios por categorías y calculé la profundidad del catálogo. | Elegí un árbol porque cada categoría puede contener servicios y otras categorías. La recursión permite recorrer todos los niveles. |
| 10 | Busqué servicios, reconstruí sus rutas, filtré precios y calculé paquetes. | Recorrí las ramas del árbol para reunir coincidencias y sumar los precios de una categoría antes de aplicar el descuento. |
| 11 | Comparé métodos iterativos y recursivos con historiales grandes. | Conservé el contador de la lista para consultar el tamaño y preferí los ciclos para buscar y sumar sin acumular llamadas. |
| 12 | Integré el catálogo, la recepción, el editor y los historiales en la demostración. Organicé los módulos, las pruebas y el README. | Combiné el árbol para los servicios, las colas para los turnos, las pilas para las correcciones y el Map de listas para consultar el resultado por mascota. |
