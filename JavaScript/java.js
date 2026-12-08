/* ===== MENÚ HAMBURGUESA (solo se usa en celulares) ===== */
const btnMenu = document.getElementById("btn-menu");
const menuNav = document.querySelector(".menu");

function cerrarMenu() {
    menuNav.classList.remove("abierto");
    btnMenu.textContent = "☰";
    btnMenu.setAttribute("aria-expanded", "false");
}

if (btnMenu && menuNav) {
    btnMenu.setAttribute("aria-label", "Abrir menú");
    btnMenu.setAttribute("aria-expanded", "false");

    btnMenu.addEventListener("click", function() {
        let abierto = menuNav.classList.toggle("abierto");
        btnMenu.textContent = abierto ? "✕" : "☰";
        btnMenu.setAttribute("aria-expanded", abierto);
    });

    // Al tocar un enlace del menú, se cierra
    menuNav.querySelectorAll("a").forEach(function(enlace) {
        enlace.addEventListener("click", cerrarMenu);
    });
}

/* ===== CARRITO (tu código original, sin cambios) ===== */
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

document.querySelectorAll("main article button, .producto button").forEach(function(boton) {
    if (boton.textContent.includes("Añadir al carrito")) {
        boton.addEventListener("click", function() {
            let tarjeta = boton.closest("article, .producto");
            let nombre = tarjeta.querySelector("h3").textContent;
            let imagen = tarjeta.querySelector("img").src;
            let textoPrecio = tarjeta.querySelector("span")?.textContent ||
                Array.from(tarjeta.querySelectorAll("p"))
                .find(p => p.textContent.includes("Precio:"))?.textContent;
            let precio = Number(textoPrecio.match(/[\d]+(?:\.\d+)?/)[0]);

            let producto = carrito.find(function(item) {
                return item.nombre === nombre;
            });

            if (producto) {
                producto.cantidad++;
            } else {
                carrito.push({
                    nombre: nombre,
                    imagen: imagen,
                    precio: precio,
                    cantidad: 1
                });

            }
            guardarCarrito();
            alert("Producto agregado al carrito");

        });

    }

});


function mostrarCarrito() {
    let contenedor = document.getElementById("productos-carrito");
    if (!contenedor) {
        return;
    }
    contenedor.innerHTML = "";
    let total = 0;
    carrito.forEach(function(producto, indice) {
        let subtotal = producto.precio * producto.cantidad;
        total += subtotal;
        contenedor.innerHTML += `
            <article>
                <img src="${producto.imagen}" alt="${producto.nombre}">
                <div>
                    <h3>${producto.nombre}</h3>
                    <p>Precio: Bs ${producto.precio.toFixed(2)}</p>
                    <p>Cantidad: ${producto.cantidad}</p>
                    <button type="button" onclick="cambiarCantidad(${indice}, -1)">-</button>
                    <button type="button" onclick="cambiarCantidad(${indice}, 1)">+</button>
                </div>
                <button type="button" onclick="eliminarProducto(${indice})">
                    Eliminar
                </button>
            </article>
        `;
    });

    if (carrito.length === 0) {
        contenedor.innerHTML = "<p>Tu carrito está vacío.</p>";
    }
    document.getElementById("subtotal").textContent =
        "Subtotal: Bs " + total.toFixed(2);
    document.getElementById("total").textContent =
        "Total: Bs " + total.toFixed(2);
}

function cambiarCantidad(indice, cantidad) {
    carrito[indice].cantidad += cantidad;
    if (carrito[indice].cantidad <= 0) {
        carrito.splice(indice, 1);}
    guardarCarrito();
    mostrarCarrito();
}

function eliminarProducto(indice) {
    carrito.splice(indice, 1);
    guardarCarrito();
    mostrarCarrito();
}
mostrarCarrito();
