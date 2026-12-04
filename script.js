const catalogoFlores = [
    {
        nombre: "Ramo Dulce Amanecer",
        descripcion: "12 rosas frescas en tono rosa-coral suave con follaje y lazo.",
        precio: 85,
        imagen: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=600&q=80"
    },
    {
        nombre: "Caja Primavera Suave",
        descripcion: "Flores mixtas de estación en caja decorativa rosada.",
        precio: 120,
        imagen: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=600&q=80"
    },
    {
        nombre: "Bouquet Brisa Coral",
        descripcion: "Flores delicadas ideales para cumpleaños o aniversarios.",
        precio: 95,
        imagen: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&w=600&q=80"
    }
];

const fotoRespaldo = "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80";

let totalPedido = 0;
let contadorFilas = 1;

function mostrarCatalogo() {
    const contenedor = document.getElementById("contenedor-catalogo");
    if (!contenedor) return;
    contenedor.innerHTML = "";

    for (const flor of catalogoFlores) {
        contenedor.innerHTML += `
            <div class="col-12 col-md-4">
                <div class="card h-100 shadow-sm border-0">
                    <img src="${flor.imagen}" onerror="this.src='${fotoRespaldo}'" class="card-img-top" alt="${flor.nombre}">
                    <div class="card-body d-flex flex-column justify-content-between">
                        <div>
                            <h5 class="card-title fw-bold">${flor.nombre}</h5>
                            <p class="card-text text-muted small">${flor.descripcion}</p>
                        </div>
                        <div class="mt-3">
                            <p class="fw-bold texto-suave fs-5 mb-2">S/ ${flor.precio}</p>
                            <button class="btn btn-outline-suave w-100" onclick="agregarATabla('${flor.nombre}', ${flor.precio})">
                                <i class="bi bi-cart-plus me-1"></i>Agregar al pedido
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

function agregarATabla(nombreFlor, precioFlor) {
    const cuerpoTabla = document.getElementById("cuerpo-tabla");
    const idFila = "fila-" + contadorFilas;

    cuerpoTabla.innerHTML += `
        <tr id="${idFila}">
            <td>${contadorFilas}</td>
            <td>${nombreFlor}</td>
            <td>${precioFlor}</td>
            <td>
                <button type="button" class="btn btn-warning btn-sm" onclick="confirmarEliminarFila('${idFila}', ${precioFlor})">
                    Eliminar
                </button>
            </td>
        </tr>
    `;

    contadorFilas += 1;
    totalPedido += precioFlor;
    document.getElementById("total-pedido").textContent = totalPedido;

    Swal.fire({
        title: "¡Agregado!",
        text: "Se añadió '" + nombreFlor + "' al pedido.",
        icon: "success",
        timer: 1300,
        showConfirmButton: false
    });
}

function confirmarEliminarFila(idFila, precioFlor) {
    Swal.fire({
        title: "¿Estás seguro?",
        text: "¡No podrás revertir esto!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sí, eliminarlo"
    }).then((result) => {
        if (result.isConfirmed) {
            const fila = document.getElementById(idFila);
            if (fila) {
                fila.remove();
            }

            totalPedido -= precioFlor;
            if (totalPedido < 0) {
                totalPedido = 0;
            }
            document.getElementById("total-pedido").textContent = totalPedido;

            Swal.fire({
                title: "¡Eliminado!",
                text: "El arreglo fue eliminado del pedido.",
                icon: "success"
            });
        }
    });
}

function guardarNuevoArreglo() {
    const nombre = document.getElementById("nuevo-nombre").value.trim();
    const precio = Number(document.getElementById("nuevo-precio").value);

    if (nombre === "" || precio <= 0) {
        Swal.fire({
            title: "Datos incompletos",
            text: "Escribe un nombre y un precio mayor a 0.",
            icon: "error"
        });
    } else {
        catalogoFlores.push({
            nombre: nombre,
            descripcion: "Arreglo floral personalizado agregado en tienda.",
            precio: precio,
            imagen: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80"
        });

        mostrarCatalogo();

        document.getElementById("nuevo-nombre").value = "";
        document.getElementById("nuevo-precio").value = "";

        const modalElemento = document.getElementById("ModalRegistrarProducto");
        const modalInstancia = bootstrap.Modal.getInstance(modalElemento);
        modalInstancia.hide();

        Swal.fire({
            title: "¡Producto agregado!",
            text: "El producto se ha guardado correctamente.",
            icon: "success",
            confirmButtonText: "Aceptar"
        });
    }
}

function finalizarPedido() {
    const cliente = document.getElementById("input-cliente").value.trim();
    const dedicatoria = document.getElementById("input-dedicatoria").value.trim();

    if (totalPedido === 0) {
        Swal.fire({
            title: "Sin arreglos",
            text: "Primero agrega al menos un arreglo floral al pedido.",
            icon: "warning"
        });
    } else {
        const saludoCliente = cliente !== "" ? cliente : "estimado/a cliente";
        const textoTarjeta = dedicatoria !== "" ? " | Tarjeta: '" + dedicatoria + "'" : "";

        Swal.fire({
            title: "¡Pedido confirmado!",
            text: "Gracias " + saludoCliente + ". Total a pagar: S/ " + totalPedido + textoTarjeta,
            icon: "success",
            confirmButtonText: "Aceptar"
        });
    }
}

mostrarCatalogo();
