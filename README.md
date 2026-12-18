# 🐾 Patitas – Motor Veterinario

**Versión:v0.1, v0.2, v0.3**

## Descripción del proyecto

Patitas es un proyecto desarrollado en JavaScript que permite registrar y consultar los historiales clínicos de diferentes mascotas utilizando listas simplemente enlazadas.

El sistema guarda las atenciones veterinarias de Lola, Toby y Mía, incluyendo la fecha, el motivo de consulta, el veterinario y el costo.

También permite generar reportes con el número de atenciones, el costo total y la última vacunación registrada de cada mascota.

En la versión **v0.2**, el sistema incorpora nuevas funcionalidades para administrar los turnos de la clínica, dar prioridad a las urgencias y corregir errores en los registros mediante acciones de deshacer y rehacer.

## Tecnologías utilizadas

- JavaScript
- Node.js
- Git y GitHub

## Estructuras de datos utilizadas

### 1. Nodo (`Nodo.js`)

Representa cada elemento de las estructuras enlazadas.

Contiene dos propiedades:

- `dato`: almacena la información.
- `siguiente`: guarda la referencia al siguiente nodo.

### 2. Lista simplemente enlazada (`ListaEnlazada.js`)

Permite almacenar y administrar los nodos.

Contiene las referencias `cabeza`, `cola` y `tamanio`.

Entre sus operaciones están agregar nodos al inicio o al final, recorrer, buscar, insertar después de un nodo y eliminar.

Se utiliza para almacenar los historiales clínicos de las mascotas.

### 3. Map (`RegistroClinico.js`)

Se utiliza para organizar los historiales clínicos.

Cada mascota tiene su nombre como clave y una lista enlazada como valor.

Ejemplo:

```text
Lola → ListaEnlazada
Toby → ListaEnlazada
Mía  → ListaEnlazada
```

### 4. Objetos JavaScript

Cada atención veterinaria se representa mediante un objeto.

En el registro clínico inicial contiene fecha, motivo, veterinario y costo.

En la simulación también se almacenan datos como el tipo de atención y las horas de inicio y finalización.

### 5. Cola FIFO (`Cola.js`)

La cola funciona con el principio **FIFO (First In, First Out)**: el primero en entrar es el primero en salir.

Se implementó utilizando nodos y contiene los métodos:

- `encolar()`
- `desencolar()`
- `verFrente()`
- `estaVacia()`
- `tamanio()`

Las operaciones principales tienen complejidad temporal **O(1)**.

Se utiliza para administrar los turnos de las mascotas.

### 6. Recepción con prioridades (`Recepcion.js`)

La recepción utiliza dos colas:

- `urgencias`: almacena los pacientes que requieren atención urgente.
- `generales`: almacena los pacientes de consulta general.

Las urgencias tienen prioridad sobre las consultas generales, pero dentro de cada cola se respeta el orden de llegada.

El sistema permite registrar las llegadas y llamar al siguiente paciente.

### 7. Pila LIFO (`Pila.js`)

La pila funciona con el principio **LIFO (Last In, First Out)**: el último elemento en entrar es el primero en salir.

Se implementó utilizando nodos.

Contiene los métodos:

- `apilar()`
- `desapilar()`
- `verTope()`
- `estaVacia()`
- `tamanio()`

Todas estas operaciones tienen complejidad temporal **O(1)**.

### 8. Editor clínico (`Editor.js`)

Permite administrar las atenciones veterinarias y corregir errores.

Contiene cuatro métodos principales:

- `agregar()`: registra una nueva atención.
- `eliminar()`: elimina una atención del historial.
- `deshacer()`: revierte la última acción.
- `rehacer()`: vuelve a ejecutar una acción deshecha.

Utiliza dos pilas:

```text
Pila de deshacer → Acciones realizadas

Pila de rehacer → Acciones deshechas
```

Cuando se realiza una acción nueva, la pila de rehacer se vacía.

## Estructura del proyecto

```text
patitas-motor/
│
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   ├── Cola.js
│   ├── Recepcion.js
│   ├── Pila.js
│   ├── Editor.js
│   ├── reporte.js
│   └── simulacion.js
│
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── cola.js
│   └── editor.js
│
├── bitacora.md
└── README.md
```

## Cómo ejecutar el proyecto

### Requisitos

Tener Node.js instalado.

Abrir una terminal en la carpeta principal del proyecto `patitas-motor`.

### 1. Ejecutar el reporte clínico

```bash
node src/reporte.js
```

Este comando muestra los historiales clínicos de Lola, Toby y Mía, incluyendo el número de atenciones, el costo total y la última vacunación registrada.

### 2. Ejecutar la simulación completa

```bash
node src/simulacion.js
```

Este comando ejecuta la simulación de una mañana en la clínica veterinaria.

Durante la simulación:

1. Las mascotas llegan a diferentes horas.
2. La recepción organiza los turnos según su prioridad.
3. Cada atención dura 20 minutos.
4. Se calculan los tiempos de espera.
5. Las atenciones terminadas se registran mediante `Editor`.
6. Se simula un error de registro y se corrige utilizando `deshacer()`.
7. Se muestran los reportes y los historiales actualizados.
8. Se comprueba que llamar al siguiente con la sala vacía no produce errores.

### 3. Ejecutar las pruebas

**Pruebas de nodos:**

```bash
node pruebas/nodos.js
```

**Pruebas de listas enlazadas:**

```bash
node pruebas/lista.js
```

**Pruebas de colas FIFO:**

```bash
node pruebas/cola.js
```

**Pruebas del editor y las pilas:**

```bash
node pruebas/editor.js
```

## Resultados del proyecto

### Historiales clínicos iniciales

| Mascota | Atenciones | Costo total | Última vacunación |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mía | 2 | $280.000 | Sin registro |

### Simulación de atención con prioridades

Durante la mañana se atendieron siete mascotas.

El orden de atención fue:

```text
Toby → Luna → Kira → Rocky → Max → Simón → Nala
```

**Promedio de espera de urgencias:** 8.33 minutos.

**Promedio de espera de consultas generales:** 58.75 minutos.

La simulación comienza a las 8:00 y termina a las 10:20.

### Corrección de errores

Durante la simulación se registró por error una atención de Nala en el historial de Toby.

Se utilizó `deshacer()` para eliminar el registro equivocado y posteriormente se agregó la atención al historial correcto.

Al finalizar, las siete mascotas tenían registrada su atención correspondiente.

## Complejidad de las estructuras

| Estructura | Operación | Complejidad temporal |
|---|---|---|
| ListaEnlazada | Agregar al inicio | O(1) |
| ListaEnlazada | Agregar al final | O(1) |
| ListaEnlazada | Buscar | O(n) |
| ListaEnlazada | Eliminar | O(n) |
| Cola | Encolar | O(1) |
| Cola | Desencolar | O(1) |
| Pila | Apilar | O(1) |
| Pila | Desapilar | O(1) |
| Map | Buscar por clave | O(1) promedio |

## Conclusión

El proyecto Patitas permitió comprender cómo funcionan las listas simplemente enlazadas, las colas FIFO, las pilas LIFO y los mapas.

En la versión v0.2 se integraron estas estructuras para administrar historiales clínicos, organizar pacientes según su prioridad y corregir errores mediante deshacer y rehacer.

También se comprobó el funcionamiento del sistema mediante una simulación completa de siete atenciones veterinarias, respetando los tiempos de llegada, las prioridades y los tiempos de espera.