const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: [
                        {
                            nombre: "Oftamologia",
                            servicios:[
                                {nombre: "Examen ocular", precio: 95000}
                            ],

                            subcategorias:[]
                        }
                    ]
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

function contarServicios(categoria) {
    let total = categoria.servicios.length;
    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    let sangria = "";
    for (let i = 0; i < nivel; i++) {
        sangria += "    ";
    }
    console.log(sangria + categoria.nombre);
    for (const servicio of categoria.servicios) {
        console.log(sangria + "    " + servicio.nombre + " - $" + servicio.precio);
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    let maximo = 0;
    for (const subcategoria of categoria.subcategorias) {
        const nivel = profundidad(subcategoria);
        if (nivel > maximo) {
            maximo = nivel;
        }
    }

    return maximo + 1;
}

function buscarServicio(categoria,nombre){
    for (const servicio of categoria.servicios){
        if (servicio.nombre === nombre){
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias){
        const encontrado = buscarServicio(subcategoria,nombre);
        if(encontrado !== null){
            return encontrado;
        }
    }

    return null;
}

function rutaDeServicio(categoria,nombre){
    for (const servicio of categoria.servicios){
        if (servicio.nombre === nombre){
            return [categoria.nombre, servicio.nombre];
        }
    }

    for(const subcategoria of categoria.subcategorias){
        const ruta = rutaDeServicio(subcategoria,nombre);
        if(ruta !== null){
            return [categoria.nombre, ...ruta];
        }
    }

    return null;
}


function sumarPrecios(categoria){
    let total = 0;
    for(const servicio of categoria.servicios){
        total += servicio.precio;
    }

    for(const subcategoria of categoria.subcategorias){
        total += sumarPrecios(subcategoria);
    }

    return total;
}

function precioPaquete(categoria) {
    const total = sumarPrecios(categoria);
    const descuento = total * 0.10;
    return total - descuento;
}


function serviciosEnRango(categoria,min,max){
    let resultados = [];
    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            resultados.push(servicio);
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrados = serviciosEnRango(subcategoria, min, max);
        resultados.push(...encontrados);
    }

    return resultados;
}


if (require.main === module) {
    console.log("\nPRUEBAS");
    console.log("\nBUSCAR SERVICIO");
    console.log("Primer nivel:", buscarServicio(catalogo, "Rabia"));
    console.log("Nivel profundo:", buscarServicio(catalogo, "Examen ocular"));
    console.log("Inexistente:", buscarServicio(catalogo, "Peluquería"));
    
    console.log("\nRUTA DE SERVICIO");
    console.log("Primer nivel:", rutaDeServicio(catalogo, "Rabia"));
    console.log("Nivel profundo:", rutaDeServicio(catalogo, "Examen ocular"));
    console.log("Inexistente:", rutaDeServicio(catalogo, "Peluquería"));
    
    
    console.log("\nPRECIO DE PAQUETES");
    const vacunas = catalogo.subcategorias[2];
    const especializada = catalogo.subcategorias[0].subcategorias[0];
    const categoriaVacia = {
        nombre: "Vacía",
        servicios: [],
        subcategorias: []
    };
    console.log("Vacunas:", precioPaquete(vacunas));
    console.log("Especializada:", precioPaquete(especializada));
    console.log("Categoría vacía:", precioPaquete(categoriaVacia));
    
    console.log("\nSERVICIOS EN RANGO");
    console.log("Primer nivel:", serviciosEnRango(vacunas, 40000, 50000));
    console.log("Nivel profundo:", serviciosEnRango(especializada, 90000, 100000));
    console.log("Sin resultados:", serviciosEnRango(catalogo, 500000, 600000));
}

module.exports = { catalogo, listarCatalogo, contarServicios, profundidad, buscarServicio, rutaDeServicio, sumarPrecios, precioPaquete, serviciosEnRango };
