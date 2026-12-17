Vacunación (Cabeza) -> controlPeso -> limpiezaDental -> null

Al asignar null a vacunacion.siguiente, se rompe el enlace entre la vacunación y el control de peso. El primer while imprime únicamente la vacunación. Después, al ejecutar actual = actual.siguiente, la variable actual queda en null y el ciclo termina.

El segundo recorrido también visita únicamente la vacunación, por lo que el total es $85.000. Los nodos de control de peso y limpieza dental siguen existiendo y se pueden acceder mediante sus variables, pero quedaron desconectados del recorrido que comienza en cabeza.

1. Lista vacia

cabeza ->  null

2. Lista con un nodo

cabeza -> nodo -> null

3. Lista con varios nodos

cabeza -> nodo -> nodo -> null

4. Agregar al inicio de una lista vacia

cabeza -> nodo -> null
cola ->nodo

5. Agregar al inicio de una lista con varios nodos

cabeza -> nuevo -> nodo -> nodo -> null
cola                    -> nodo

6. Agregar al final de una lista con varios nodos

cabeza -> nodo -> nodo -> nuevo -> null
cola                   -> nuevo

Dibujos de la funcion eliminar(condicion)
1. Eliminar la cabeza
Antes: cabeza -> nodo1 -> nodo2 -> nodo3 -> null
Despues: cabeza -> nodo2 -> nodo3 -> null
2. Eliminar un nodo intermedio
Antes: cabeza -> nodo1 -> nodo2 -> nodo3 -> null
Despues: cabeza -> nodo1 -> nodo3 -> null
3. Eliminar la cola
Antes: cabeza -> nodo1 -> nodo2 -> nodo3 -> null
Despues: cabeza -> nodo1 -> nodo2 -> null

Complejidad de las operaciones

- agregarAlInicio() → O(1): No necesita recorrer la lista porque agrega directamente el nuevo nodo al inicio.
- agregarAlInicio() → O(1): No necesita recorrer la lista porque agrega directamente el nuevo nodo al inicio.
- recorrer() → O(n): Debe visitar todos los nodos de la lista.
- aArreglo() → O(n): Recorre todos los nodos para guardar sus datos en un arreglo.
- estaVacia() → O(1): Solo comprueba si el tamaño es cero.
- obtenerTamanio() → O(1): Devuelve directamente el tamaño almacenado.
- buscar() → O(n): En el peor caso, debe recorrer toda la lista para encontrar un dato.
- insertarDespuesDe() → O(n): Primero debe buscar el nodo que cumple la condición. Cuando lo encuentra, la inserción se realiza en O(1).
- eliminar() → O(n): En el peor caso, debe recorrer toda la lista para encontrar el nodo que queremos eliminar. Si elimina la cabeza, tarda O(1).

Comparacion entre lista enlazada y arreglo 
Operacion                          ListaEnlazada       Arreglo
Agregar al final                   O(1)                O(1)
Agregar al inicio                  O(1)                O(n)
Acceder a la atencion numero k     O(n)                O(1)
Buscar una atencion                O(n)                O(n)
Eliminar la primera atencion       O(1)                O(n)

Explicacion de las complejidades
1. Agregar al final

ListaEnlazada – O(1): Tenemos una referencia a la cola, por lo que podemos agregar directamente un nodo.

Arreglo – O(1) amortizado: Podemos utilizar push() para agregar un elemento al final. Normalmente es una operación rápida.

2. Agregar al inicio

ListaEnlazada – O(1): Solo necesitamos crear un nodo y actualizar la cabeza.

Arreglo – O(n): Con unshift(), los elementos existentes deben desplazarse para dejar espacio al nuevo.

3. Acceder a la atención número k

ListaEnlazada – O(n): Debemos comenzar desde la cabeza y avanzar nodo por nodo hasta encontrar la posición.

Arreglo – O(1): Podemos acceder directamente utilizando un índice, por ejemplo, atenciones[k].

4. Buscar una atención

ListaEnlazada – O(n): En el peor caso, debemos recorrer todos los nodos hasta encontrar la atención.

Arreglo – O(n): En una búsqueda lineal, también debemos revisar los elementos hasta encontrar el que necesitamos.

5. Eliminar la primera atención

ListaEnlazada – O(1): Solo debemos actualizar la cabeza para que apunte al segundo nodo.

Arreglo – O(n): Con shift(), los elementos restantes deben desplazarse una posición.



