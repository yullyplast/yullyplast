/* ============================================================
   YULLY PLAST — LÓGICA PRINCIPAL (PRECIOS 100% MANUALES)
============================================================ */

const NUMERO_WHATSAPP = "51985399577";

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let categoriaActual = "TODOS";

/* -------------------------
   Funciones manuales
------------------------- */

// Retorna precio unitario o null
function getPriceUnit(prod) {
  return prod.precioUnidad !== null ? Number(prod.precioUnidad) : null;
}

// Retorna precio docena o unidadesEspeciales o null
function getPriceDocena(prod) {
  return prod.precioDocena !== null ? Number(prod.precioDocena) : null;
}

// Retorna precio paquete o null
function getPricePaquete(prod) {
  return prod.precioPaquete !== null ? Number(prod.precioPaquete) : null;
}

// Formato S/.
function formatSoles(v) {
  return "S/ " + Number(v).toFixed(2);
}

/* ============================================================
   MOSTRAR PRODUCTOS (con etiquetas especiales para baldes/jaba)
============================================================ */
function mostrarProductos(lista = PRODUCTOS) {
  const cont = document.getElementById("productos");
  cont.innerHTML = "";

  lista.forEach(prod => {
    const priceUnit = getPriceUnit(prod);
    const priceDocena = getPriceDocena(prod);
    const pricePaquete = getPricePaquete(prod);

    const coloresHTML = (prod.colores || [])
      .map(c => `<span class="color-dot" style="background:${c}"></span>`)
      .join("");

    // 🔥 ETIQUETA ESPECIAL
    // Antes solo BALDES y JABAS
    // AHORA TAMBIÉN APLICA A:
    // - Jarra Loterana 5L (ID 13)
    // - Jarra Hermosa 4L (ID 14)

    let etiquetaDocena = "Docena";

    if (
      (prod.categoria === "BALDES" || prod.categoria === "JABAS" ||
       prod.id === 13 || prod.id === 14) &&
      prod.unidadesEspeciales
    ) {
      etiquetaDocena = `${prod.unidadesEspeciales} unidades`;
    }

    cont.innerHTML += `
      <div class="product-card">
        <img src="${prod.imagen}" class="product-image" alt="${prod.nombre}">
        <h3 class="product-name">${prod.nombre}</h3>
        <div class="product-code">Código: ${prod.codigo}</div>
        <div class="product-desc">${prod.descripcion || ''}</div>

        <div class="product-features">
          <strong>Colores:</strong>
          <div class="product-colors">${coloresHTML}</div>
        </div>

        <div class="price-row">
          ${priceUnit !== null ? `${formatSoles(priceUnit)} c/u` : ""}
          <div style="font-size:13px;color:#666;">
            ${priceDocena !== null ? `${etiquetaDocena}: ${formatSoles(priceDocena)}` : ""}
            ${pricePaquete !== null ? ` · Paquete (${prod.unidadesPorPaquete || 1}u): ${formatSoles(pricePaquete)}` : ""}
          </div>
        </div>

        <div class="units-row">
          ${priceUnit !== null ? `
            <label><input type="radio" name="tipo_${prod.id}" value="unidad" checked> Unidad</label>
          ` : ""}

          ${priceDocena !== null ? `
            <label><input type="radio" name="tipo_${prod.id}" value="docena"> ${etiquetaDocena}</label>
          ` : ""}

          ${pricePaquete !== null ? `
            <label><input type="radio" name="tipo_${prod.id}" value="paquete"> Paquete</label>
          ` : ""}
        </div>

        <div class="qty-row">
          Cantidad:
          <input type="number" id="qty_${prod.id}" value="1" min="1">
        </div>

        <button class="btn-add" onclick="agregarCarrito(${prod.id})">Añadir al carrito</button>
      </div>
    `;
  });
}

/* ============================================================
   CAMBIAR CATEGORÍA & BUSCAR
============================================================ */
function cambiarCategoria(cat) {
  categoriaActual = cat;
  if (cat === "TODOS") mostrarProductos();
  else mostrarProductos(PRODUCTOS.filter(p => p.categoria === cat));
}

document.getElementById("search").addEventListener("input", e => {
  const texto = e.target.value.toLowerCase();

  const resultados = PRODUCTOS.filter(p =>
    p.nombre.toLowerCase().includes(texto) ||
    (p.codigo || '').includes(texto) ||
    (p.descripcion || '').toLowerCase().includes(texto)
  );

  mostrarProductos(resultados);
});

/* ============================================================
   AGREGAR AL CARRITO
============================================================ */
function agregarCarrito(id) {
  const prod = PRODUCTOS.find(p => p.id === id);
  const qty = Number(document.getElementById(`qty_${id}`).value) || 1;
  const tipo = document.querySelector(`input[name="tipo_${id}"]:checked`).value;

  let precioPorItem = 0;

  if (tipo === "unidad") precioPorItem = getPriceUnit(prod) || 0;
  if (tipo === "docena") precioPorItem = getPriceDocena(prod) || 0;
  if (tipo === "paquete") precioPorItem = getPricePaquete(prod) || 0;

  const subtotal = Number((precioPorItem * qty).toFixed(2));

  carrito.push({
    id: prod.id,
    nombre: prod.nombre,
    tipo,
    cantidad: qty,
    precioUnitario: Number(precioPorItem.toFixed(2)),
    subtotal
  });

  guardarCarrito();
  abrirCarrito();
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

/* ============================================================
   MODAL DEL CARRITO
============================================================ */
function abrirCarrito() {
  document.getElementById("cart-modal").classList.remove("hidden");
  renderCarrito();
}

function cerrarCarrito() {
  document.getElementById("cart-modal").classList.add("hidden");
}

function renderCarrito() {
  const lista = document.getElementById("cart-items");
  lista.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    total += item.subtotal;

    lista.innerHTML += `
      <div class="cart-item">
        <div>
          <strong>${item.nombre}</strong><br>
          Tipo: ${item.tipo}<br>
          Cantidad: ${item.cantidad}<br>
          Precio por unidad/tipo: ${formatSoles(item.precioUnitario)}<br>
          <strong>Subtotal: ${formatSoles(item.subtotal)}</strong>
        </div>
        <button onclick="eliminarItem(${index})">✖</button>
      </div>
    `;
  });

  const resumenEl = document.getElementById("cart-summary");
  resumenEl.innerHTML = `Total: <strong>${formatSoles(total)}</strong>`;
}

/* ============================================================
   ELIMINAR ITEM
============================================================ */
function eliminarItem(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  renderCarrito();
}

/* ============================================================
   ENVIAR PEDIDO A WHATSAPP
============================================================ */
function enviarPedido() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }

  let mensaje = "🛒 *NUEVO PEDIDO — YULLY PLAST*\n\n";

  carrito.forEach(item => {
    mensaje += `• ${item.nombre}\n`;
    mensaje += `  Tipo: ${item.tipo}\n`;
    mensaje += `  Cantidad: ${item.cantidad}\n`;
    mensaje += `  Precio por unidad/tipo: ${formatSoles(item.precioUnitario)}\n`;
    mensaje += `  Subtotal: ${formatSoles(item.subtotal)}\n\n`;
  });

  const total = carrito.reduce((s, i) => s + i.subtotal, 0);
  mensaje += `-------------------------\n`;
  mensaje += `TOTAL A PAGAR: *${formatSoles(total)}*`;

  const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");

  carrito = [];
  guardarCarrito();
  cerrarCarrito();
}

/* ============================================================
   INICIALIZACIÓN
============================================================ */
mostrarProductos();
