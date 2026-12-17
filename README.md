# 🐾 Patitas – Motor Veterinario

## Descripción del proyecto

Patitas es un proyecto desarrollado en JavaScript que permite registrar y consultar los historiales clínicos de diferentes mascotas utilizando listas simplemente enlazadas.

El sistema guarda las atenciones veterinarias de Lola, Toby y Mía, incluyendo la fecha, el motivo de consulta, el veterinario y el costo.

También permite generar reportes con el número de atenciones, el costo total y la última vacunación registrada de cada mascota.

## Tecnologías utilizadas

- JavaScript
- Node.js
- Git y GitHub

## Estructuras de datos utilizadas

**1. Nodo (`Nodo.js`)**

Representa cada elemento de la lista enlazada. Contiene dos propiedades:

- `dato`: almacena la información de una atención veterinaria.
- `siguiente`: guarda la referencia al siguiente nodo.

**2. Lista simplemente enlazada (`ListaEnlazada.js`)**

Permite almacenar y administrar los nodos.

Contiene las referencias `cabeza`, `cola` y `tamanio`.

Entre sus operaciones están agregar nodos al inicio o al final, recorrer, buscar, insertar después de un nodo y eliminar.

**3. Map (`RegistroClinico.js`)**

Se utiliza para organizar los historiales clínicos.

Cada mascota tiene su nombre como clave y una lista enlazada como valor.

Ejemplo:

```text
Lola → ListaEnlazada
Toby → ListaEnlazada
Mía  → ListaEnlazada
```

**4. Objetos JavaScript**

Cada atención veterinaria se representa mediante un objeto que contiene fecha, motivo, veterinario y costo.

## Estructura del proyecto

```text
patitas-motor/
│
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   └── reporte.js
│
├── pruebas/
│   ├── nodos.js
│   └── lista.js
│
├── bitacora.md
└── README.md
```

## Cómo ejecutar el proyecto

**1.** Tener Node.js instalado.

**2.** Abrir una terminal en la carpeta principal del proyecto.

**3.** Ejecutar el reporte:

```bash
node src/reporte.js
```

Este comando muestra los historiales clínicos de las tres mascotas, sus atenciones y costos totales, y la última vacunación registrada.

### Ejecutar las pruebas

Para probar los nodos:

```bash
node pruebas/nodos.js
```

Para probar las operaciones de la lista enlazada:

```bash
node pruebas/lista.js
```

## Resultados del proyecto

| Mascota | Atenciones | Costo total | Última vacunación |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mía | 2 | $280.000 | Sin registro |

## Conclusión

Este proyecto permitió comprender cómo funcionan las listas simplemente enlazadas, cómo se conectan los nodos y cómo utilizar un `Map` para organizar diferentes historiales clínicos.

También permitió comparar la complejidad de las operaciones de una lista enlazada con las de un arreglo.

